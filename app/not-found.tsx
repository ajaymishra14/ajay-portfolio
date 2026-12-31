import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found shell">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page isn&apos;t here<span>.</span></h1>
      <p>The link may be outdated, or the page may have moved.</p>
      <Link className="button button-dark" href="/">Return to portfolio ↗</Link>
    </main>
  );
}
