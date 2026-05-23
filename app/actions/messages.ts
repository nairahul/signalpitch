"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { ensureProfile } from "@/lib/profile";
import { scorePitch } from "@/lib/guardrails";

export async function sendMessage(formData: FormData) {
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

  if (!recipient?.profile || !recipient.messageRule) {
    throw new Error("Recipient is not available.");
  }

  const result = scorePitch({
    sender: senderProfile,
    recipient: {
      name: recipient.name,
      company: recipient.profile.company,
      accepting: recipient.profile.accepting,
      interests: recipient.profile.interests,
    },
    rule: recipient.messageRule,
    pitchType,
    subject,
    body,
  });

  if (!result.passed) {
    const failed = result.checks.filter((check) => !check.ok).map((check) => check.text).join(" ");
    throw new Error(`Message blocked by guardrails. ${failed}`);
  }

  await prisma.$transaction([
    prisma.message.create({
      data: {
        senderId: user.id,
        recipientId,
        pitchType,
        subject,
        body,
        qualityScore: result.score,
      },
    }),
    prisma.profile.update({
      where: { userId: user.id },
      data: { outreachCredits: { decrement: 1 } },
    }),
    prisma.outreachEvent.create({
      data: {
        userId: user.id,
        eventType: "message_delivered",
        points: 1,
      },
    }),
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/messages");
  redirect("/messages");
}
