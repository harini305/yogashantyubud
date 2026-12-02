import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/images/logo-black.png" alt="Yoga Shanty" width="266" height="47" />
      <h1>This page stepped off the mat.</h1>
      <Link className="button button-dark" href="/" prefetch={false}>Back to the collection</Link>
    </main>
  );
}
