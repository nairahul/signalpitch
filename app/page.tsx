import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { loginWithGoogle } from "@/app/actions/auth";

export default async function HomePage() {
  const session = await auth();
  if (session?.user) redirect("/dashboard");

  return (
    <section className="landing">
      <div className="landing-hero">
        <div className="brand">
          <span className="brand-mark">S</span>
          SignalPitch
        </div>
        <div>
          <p className="eyebrow">Permissioned professional outreach</p>
          <h1>Send fewer messages. Get read by the right people.</h1>
          <p>
            Real profiles, saved message history, recipient rules, and relevance scoring keep
            professional outreach useful instead of noisy.
          </p>
        </div>
      </div>
      <div className="landing-panel">
        <h2>Start with your Google account</h2>
        <p className="muted">
          Your profile, rules, recommendations, and past messages are restored whenever you log in.
        </p>
        <form action={loginWithGoogle}>
          <button className="primary" type="submit">
            Continue with Google
          </button>
        </form>
      </div>
    </section>
  );
}
