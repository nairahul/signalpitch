"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="handoff">
          <section className="handoff-panel">
            <div className="brand">
              <span className="brand-mark">S</span>
              SignalPitch
            </div>
            <p className="eyebrow">Application error</p>
            <h1>The app could not render this page.</h1>
            <p className="muted">
              This is now captured by SignalPitch instead of showing the browser's generic
              client-side exception screen.
            </p>
            <div className="code-card">
              <code>{error.digest ? `Error digest: ${error.digest}` : error.message}</code>
            </div>
            <button className="primary" type="button" onClick={reset}>
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
