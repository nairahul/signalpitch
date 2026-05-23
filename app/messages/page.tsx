import { AppShell } from "@/components/AppShell";
import { Topbar } from "@/components/Topbar";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export default async function MessagesPage() {
  const user = await requireUser();
  const [sent, inbox] = await Promise.all([
    prisma.message.findMany({
      where: { senderId: user.id },
      include: { recipient: { select: { name: true, email: true, image: true, profile: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.message.findMany({
      where: { recipientId: user.id },
      include: { sender: { select: { name: true, email: true, image: true, profile: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <AppShell>
      <Topbar
        eyebrow="Message history"
        title="Saved sent messages and inbox"
        subtitle="Messages are stored in the database, so users see their history whenever they log back in."
      />
      <div className="grid">
        <section className="span-6">
          <h2>Sent</h2>
          <div className="message-list">
            {sent.length ? (
              sent.map((message) => (
                <article className="message-item" key={message.id}>
                  <div className="person-head">
                    <div>
                      <strong>{message.recipient.name || message.recipient.email}</strong>
                      <p className="muted">
                        {message.subject} - {message.pitchType}
                      </p>
                    </div>
                    <span className="status">{message.status}</span>
                  </div>
                  <div className="score">
                    <span style={{ width: `${message.qualityScore}%` }} />
                  </div>
                  <p>{message.body}</p>
                </article>
              ))
            ) : (
              <div className="empty">No sent messages yet.</div>
            )}
          </div>
        </section>
        <section className="span-6">
          <h2>Inbox</h2>
          <div className="message-list">
            {inbox.length ? (
              inbox.map((message) => (
                <article className="message-item" key={message.id}>
                  <div className="person-head">
                    <div>
                      <strong>{message.sender.name || message.sender.email}</strong>
                      <p className="muted">
                        {message.subject} - {message.pitchType}
                      </p>
                    </div>
                    <span className="status">{message.qualityScore}% quality</span>
                  </div>
                  <p>{message.body}</p>
                </article>
              ))
            ) : (
              <div className="empty">No received messages yet.</div>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
