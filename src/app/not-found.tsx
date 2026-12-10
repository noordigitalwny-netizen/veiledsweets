import Link from "next/link";

export default function NotFound() {
  return (
    <section className="px-5 py-24 text-center sm:px-8">
      <p className="text-xs font-semibold tracking-[0.22em] text-rose-deep uppercase">Page not found</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold text-cocoa">This one&apos;s not on the menu</h1>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-cocoa px-6 font-medium text-ivory">
        Back to home
      </Link>
    </section>
  );
}
