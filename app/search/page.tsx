import { AppShell } from "@/components/AppShell";
import { SearchClient, type SearchPersonView } from "@/components/SearchClient";
import { Topbar } from "@/components/Topbar";
import { prisma } from "@/lib/prisma";
import { ensureProfile } from "@/lib/profile";
import { recommendationScore } from "@/lib/recommendations";
import { requireUser } from "@/lib/session";

export default async function SearchPage() {
  const user = await requireUser();
  const senderProfile = await ensureProfile(user.id);

  const profiles = await prisma.profile.findMany({
    where: { userId: { not: user.id } },
    include: {
      user: { select: { id: true, name: true, email: true, image: true } },
    },
    orderBy: { updatedAt: "desc" },
    take: 100,
  });

  const rules = await prisma.messageRule.findMany({
    where: { userId: { in: profiles.map((profile) => profile.userId) } },
  });
  const ruleByUser = new Map(rules.map((rule) => [rule.userId, rule]));

  const people: SearchPersonView[] = profiles
    .map((profile) => {
      const rule = ruleByUser.get(profile.userId) ?? null;
      return {
        id: profile.id,
        userId: profile.userId,
        name: profile.user.name || profile.user.email || "SignalPitch user",
        image: profile.user.image,
        title: profile.title,
        company: profile.company,
        location: profile.location,
        headline: profile.headline,
        linkedinUrl: profile.linkedinUrl,
        skills: profile.skills,
        interests: profile.interests,
        accepting: profile.accepting,
        recommendationScore: recommendationScore(senderProfile, profile, rule),
        rule: rule
          ? {
              acceptedTypes: rule.acceptedTypes,
              requiredLinks: rule.requiredLinks,
              requiredTopics: rule.requiredTopics,
              blockedPhrases: rule.blockedPhrases,
              minWords: rule.minWords,
            }
          : null,
      };
    })
    .sort((a, b) => b.recommendationScore - a.recommendationScore);

  return (
    <AppShell>
      <Topbar
        eyebrow="Discovery"
        title="Search real SignalPitch users"
        subtitle="Search works across saved profiles, skills, interests, companies, locations, and LinkedIn URLs added by users."
      />
      <SearchClient people={people} />
    </AppShell>
  );
}
