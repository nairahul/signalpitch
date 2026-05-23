"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="handoff">
      <section className="handoff-panel">
        <div className="brand">
          <span className="brand-mark">S</span>
          SignalPitch
        </div>
        <p className="eyebrow">Something went wrong</p>
        <h1>SignalPitch hit a page error.</h1>
        <p className="muted">
          Your saved data may still be fine. Try reloading the page; if this keeps happening,
          check the deployment logs for the error digest below.
        </p>
        <div className="code-card">
          <code>{error.digest ? `Error digest: ${error.digest}` : error.message}</code>
        </div>
        <button className="primary" type="button" onClick={reset}>
          Try again
        </button>
      </section>
    </main>
  );
}
