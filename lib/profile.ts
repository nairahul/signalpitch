import { prisma } from "@/lib/prisma";

export async function ensureProfile(userId: string) {
  const existing = await prisma.profile.findUnique({
    where: { userId },
    include: { user: true },
  });

  if (existing) return existing;

  const profile = await prisma.profile.create({
    data: {
      userId,
      headline: "Open to relevant professional conversations.",
      skills: [],
      interests: [],
      targetAudience: [],
    },
    include: { user: true },
  });

  await prisma.messageRule.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
      acceptedTypes: ["resume", "github", "portfolio", "collaboration"],
      requiredLinks: [],
      requiredTopics: [],
      blockedPhrases: ["mass mail", "copy paste", "please hire me"],
      minWords: 60,
    },
  });

  return profile;
}

export function splitList(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function profileStrength(profile: {
  headline: string | null;
  resumeUrl: string | null;
  githubUrl: string | null;
  portfolioUrl: string | null;
  linkedinUrl: string | null;
  skills: string[];
}) {
  const checks = [
    Boolean(profile.headline && profile.headline.length >= 40),
    Boolean(profile.resumeUrl),
    Boolean(profile.githubUrl),
    Boolean(profile.portfolioUrl),
    Boolean(profile.linkedinUrl),
    profile.skills.length >= 3,
  ];

  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
