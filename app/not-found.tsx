import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">Page not found.</h1>
      <p className="mt-4 text-lg text-text-soft">That page doesn’t exist, but the apps do.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-text px-6 py-3 font-medium text-bg">
        See all apps
      </Link>
    </section>
  );
}
