import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Not found</h1>
      <p>We couldn&apos;t find that page or deck.</p>
      <p>
        <Link href="/">Back to all decks</Link>
      </p>
    </>
  );
}
