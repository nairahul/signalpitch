import Link from "next/link";
import { logout } from "@/app/actions/auth";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <section className="shell">
      <aside className="sidebar">
        <Link className="brand" href="/dashboard">
          <span className="brand-mark">S</span>
          SignalPitch
        </Link>
        <nav className="nav">
          <Link href="/dashboard">Home</Link>
          <Link href="/profile">Portfolio</Link>
          <Link href="/search">Search people</Link>
          <Link href="/messages">Messages</Link>
        </nav>
        <form action={logout}>
          <button className="logout" type="submit">
            Log out
          </button>
        </form>
      </aside>
      <main className="content">{children}</main>
    </section>
  );
}
