import Link from "next/link";
export default function Missing() {
  return (
    <div className="block wrap">
      <h1>Page not found</h1>
      <p className="my-6">The address may have changed.</p>
      <Link href="/" className="btn primary">
        Return home
      </Link>
    </div>
  );
}
