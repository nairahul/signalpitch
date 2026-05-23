"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { splitList } from "@/lib/profile";

export async function saveProfile(formData: FormData) {
  const user = await requireUser();

  await prisma.profile.upsert({
    where: { userId: user.id },
    update: {
      title: String(formData.get("title") ?? ""),
      company: String(formData.get("company") ?? ""),
      location: String(formData.get("location") ?? ""),
      headline: String(formData.get("headline") ?? ""),
      resumeUrl: String(formData.get("resumeUrl") ?? ""),
      githubUrl: String(formData.get("githubUrl") ?? ""),
      portfolioUrl: String(formData.get("portfolioUrl") ?? ""),
      linkedinUrl: String(formData.get("linkedinUrl") ?? ""),
      skills: splitList(formData.get("skills")),
      interests: splitList(formData.get("interests")),
      targetAudience: splitList(formData.get("targetAudience")),
      accepting: formData.get("accepting") === "on",
    },
    create: {
      userId: user.id,
      title: String(formData.get("title") ?? ""),
      company: String(formData.get("company") ?? ""),
      location: String(formData.get("location") ?? ""),
      headline: String(formData.get("headline") ?? ""),
      resumeUrl: String(formData.get("resumeUrl") ?? ""),
      githubUrl: String(formData.get("githubUrl") ?? ""),
      portfolioUrl: String(formData.get("portfolioUrl") ?? ""),
      linkedinUrl: String(formData.get("linkedinUrl") ?? ""),
      skills: splitList(formData.get("skills")),
      interests: splitList(formData.get("interests")),
      targetAudience: splitList(formData.get("targetAudience")),
      accepting: formData.get("accepting") === "on",
    },
  });

  await prisma.messageRule.upsert({
    where: { userId: user.id },
    update: {
      acceptedTypes: splitList(formData.get("acceptedTypes")),
      requiredLinks: splitList(formData.get("requiredLinks")),
      requiredTopics: splitList(formData.get("requiredTopics")),
      blockedPhrases: splitList(formData.get("blockedPhrases")),
      minWords: Number(formData.get("minWords") || 60),
    },
    create: {
      userId: user.id,
      acceptedTypes: splitList(formData.get("acceptedTypes")),
      requiredLinks: splitList(formData.get("requiredLinks")),
      requiredTopics: splitList(formData.get("requiredTopics")),
      blockedPhrases: splitList(formData.get("blockedPhrases")),
      minWords: Number(formData.get("minWords") || 60),
    },
  });

  revalidatePath("/dashboard");
  revalidatePath("/profile");
  revalidatePath("/search");
  redirect("/dashboard");
}
