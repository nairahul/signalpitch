"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { ensureProfile } from "@/lib/profile";
import { scorePitch } from "@/lib/guardrails";

export type SendMessageState = {
  error?: string;
  success?: boolean;
};

const defaultRecipientRule = {
  acceptedTypes: ["resume", "github", "portfolio", "collaboration"],
  requiredLinks: [] as string[],
  requiredTopics: [] as string[],
  blockedPhrases: ["mass mail", "copy paste", "please hire me"],
  minWords: 60,
};

export async function sendMessage(_previousState: SendMessageState, formData: FormData): Promise<SendMessageState> {
  const user = await requireUser();
  const senderProfile = await ensureProfile(user.id);
  const recipientId = String(formData.get("recipientId") ?? "");
  const pitchType = String(formData.get("pitchType") ?? "");
  const subject = String(formData.get("subject") ?? "");
  const body = String(formData.get("body") ?? "");

  const recipient = await prisma.user.findUnique({
    where: { id: recipientId },
    include: { profile: true, messageRule: true },
  });

  if (!recipient?.profile) {
    return { error: "This recipient is not available for messages yet." };
  }

  const recipientRule = recipient.messageRule ?? defaultRecipientRule;

  const result = scorePitch({
    sender: senderProfile,
    recipient: {
      name: recipient.name,
      company: recipient.profile.company,
      accepting: recipient.profile.accepting,
      interests: recipient.profile.interests,
    },
    rule: recipientRule,
    pitchType,
    subject,
    body,
  });

  if (!result.passed) {
    const failed = result.checks.filter((check) => !check.ok).map((check) => check.text).join(" ");
    return { error: `Message blocked by guardrails. ${failed}` };
  }

  const delivered = await prisma
    .$transaction(async (tx) => {
      const updatedProfile = await tx.profile.updateMany({
        where: {
          userId: user.id,
          outreachCredits: { gt: 0 },
        },
        data: { outreachCredits: { decrement: 1 } },
      });

      if (updatedProfile.count === 0) return false;

      await tx.message.create({
        data: {
          senderId: user.id,
          recipientId,
          pitchType,
          subject,
          body,
          qualityScore: result.score,
        },
      });

      await tx.outreachEvent.create({
        data: {
          userId: user.id,
          eventType: "message_delivered",
          points: 1,
        },
      });

      return true;
    })
    .catch(() => false);

  if (!delivered) {
    return { error: "The message could not be delivered. Check your credits and try again." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/messages");
  return { success: true };
}
