import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-card" aria-hidden="true">
        ?
      </div>
      <h1>Not found</h1>
      <p>We couldn&apos;t find that page or deck.</p>
      <p>
        <Link href="/" className="button button-primary">
          Back to all decks
        </Link>
      </p>
    </section>
  );
}
