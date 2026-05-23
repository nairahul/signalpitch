import type { Profile, User, MessageRule } from "@prisma/client";

export type SearchPerson = Profile & {
  user: Pick<User, "id" | "name" | "email" | "image">;
  rule: MessageRule | null;
  recommendationScore: number;
};

function overlap(a: string[], b: string[]) {
  const left = new Set(a.map((item) => item.toLowerCase()));
  return b.filter((item) => left.has(item.toLowerCase())).length;
}

export function recommendationScore(sender: Profile, recipient: Profile, rule: MessageRule | null) {
  const skillOverlap = overlap(sender.skills, recipient.interests) * 20;
  const interestOverlap = overlap(sender.interests, recipient.interests) * 18;
  const audienceOverlap = overlap(sender.targetAudience, [recipient.title, recipient.company].filter(Boolean) as string[]) * 15;
  const acceptsLikelyPitch = rule?.acceptedTypes.some((type) => ["resume", "github", "portfolio", "collaboration"].includes(type)) ? 17 : 0;
  const recipientCompleteness = [recipient.linkedinUrl, recipient.headline, recipient.title, recipient.company].filter(Boolean).length * 5;
  const reputation = Math.min(sender.reputation, 100) * 0.1;

  return Math.min(100, Math.round(skillOverlap + interestOverlap + audienceOverlap + acceptsLikelyPitch + recipientCompleteness + reputation));
}
