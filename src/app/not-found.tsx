import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-600">404</p>
      <h1 className="heading-glow mt-3 font-display text-5xl text-green-900">This page is not available</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted">
        The link may have moved. Return home or speak with our team about Hajj and Umrah packages.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-gold">
          Back to home
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact us
        </Link>
      </div>
    </section>
  );
}
