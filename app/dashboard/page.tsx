import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { Topbar } from "@/components/Topbar";
import { prisma } from "@/lib/prisma";
import { ensureProfile, profileStrength } from "@/lib/profile";
import { requireUser } from "@/lib/session";
import { recommendationScore } from "@/lib/recommendations";

export default async function DashboardPage() {
  const user = await requireUser();
  const profile = await ensureProfile(user.id);

  const [sentCount, inboxCount, candidates] = await Promise.all([
    prisma.message.count({ where: { senderId: user.id } }),
    prisma.message.count({ where: { recipientId: user.id } }),
    prisma.profile.findMany({
      where: { userId: { not: user.id }, accepting: true },
      include: { user: { select: { id: true, name: true, email: true, image: true } } },
      take: 20,
    }),
  ]);

  const rules = await prisma.messageRule.findMany({
    where: { userId: { in: candidates.map((item) => item.userId) } },
  });
  const ruleByUser = new Map(rules.map((rule) => [rule.userId, rule]));

  const recommended = candidates
    .map((candidate) => ({
      ...candidate,
      score: recommendationScore(profile, candidate, ruleByUser.get(candidate.userId) ?? null),
      displayName: candidate.user.name || candidate.user.email || "SignalPitch user",
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  return (
    <AppShell>
      <Topbar
        eyebrow="Sender dashboard"
        title="Your professional pitch hub"
        subtitle="Saved profile, message history, credits, and recommended people are loaded from your account."
        action={
          <div className="btn-row">
            <Link className="secondary" href="/profile">
              Edit portfolio
            </Link>
            <Link className="primary" href="/search">
              Find people
            </Link>
          </div>
        }
      />
      <div className="grid">
        <article className="card metric span-3">
          <p className="muted">Outreach credits</p>
          <strong>{profile.outreachCredits}</strong>
          <p className="muted">Spent only when a pitch passes guardrails.</p>
        </article>
        <article className="card metric span-3">
          <p className="muted">Sent messages</p>
          <strong>{sentCount}</strong>
          <p className="muted">Saved from your real account history.</p>
        </article>
        <article className="card metric span-3">
          <p className="muted">Profile strength</p>
          <strong>{profileStrength(profile)}%</strong>
          <p className="muted">Proof links improve delivery quality.</p>
        </article>
        <article className="card metric span-3">
          <p className="muted">Inbox messages</p>
          <strong>{inboxCount}</strong>
          <p className="muted">Received from real SignalPitch users.</p>
        </article>
        <section className="span-12">
          <h2>Recommended people</h2>
          {recommended.length ? (
            <div className="people">
              {recommended.map((person) => (
                <article className="card person" key={person.id}>
                  <div className="person-head">
                    <div className="person-title">
                      {person.user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="avatar" src={person.user.image} alt="" />
                      ) : (
                        <div className="avatar">{person.displayName.slice(0, 2).toUpperCase()}</div>
                      )}
                      <div>
                        <h3>{person.displayName}</h3>
                        <p className="muted">
                          {person.title || "Professional"} {person.company ? `at ${person.company}` : ""}
                        </p>
                      </div>
                    </div>
                    <span className="status">{person.score}% fit</span>
                  </div>
                  <p>{person.headline}</p>
                  <ul className="pill-list">
                    {person.interests.slice(0, 4).map((interest) => (
                      <li className="pill" key={interest}>
                        {interest}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">Recommendations will appear once more real users complete profiles.</div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
