import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "THC Cajun Seasoning | Grown",
  description:
    "A savory Cajun-style seasoning in single-serve sachets. 10mg THC per sachet, sold in 5-packs. No measuring, no guesswork.",
};

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4 text-[#7A1F2B]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

export default function CajunSeasoningPage() {
  return (
    <div className="py-12 md:py-20">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-[#0D0D0D]/60">
        <Link href="/products" className="hover:text-[#0D0D0D]">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#0D0D0D]">Cajun Seasoning</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-[32px] bg-[#F6E3E1]">
          <Image
            src="/brand/box-cajun.webp"
            alt="Grown THC Cajun Seasoning 5-pack box"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Product Info */}
        <div className="lg:py-8">
          <h1 className="serif text-4xl text-[#0D0D0D] md:text-5xl">
            Cajun Seasoning
          </h1>
          <p className="mt-4 text-lg text-[#0D0D0D]/70">
            A working name for a savory Cajun-style seasoning, made for
            chicken, potatoes, vegetables, burgers and shrimp. Planned as a single-serve 10mg sachet,
            so the math is done for you. Formulation is still in development.
          </p>

          {/* Specs */}
          <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-white/50 p-6">
            <div className="text-center">
              <div className="serif text-2xl font-semibold text-[#0D0D0D]">
                10mg
              </div>
              <div className="mt-1 text-xs text-[#0D0D0D]/60">
                THC per sachet (target)
              </div>
            </div>
            <div className="text-center border-x border-[#0D0D0D]/10">
              <div className="serif text-2xl font-semibold text-[#0D0D0D]">
                5
              </div>
              <div className="mt-1 text-xs text-[#0D0D0D]/60">
                Sachets per box
              </div>
            </div>
            <div className="text-center">
              <div className="serif text-2xl font-semibold text-[#0D0D0D]">
                1
              </div>
              <div className="mt-1 text-xs text-[#0D0D0D]/60">
                Serving per sachet
              </div>
            </div>
          </div>

          {/* Features */}
          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <CheckIcon />
              <div>
                <span className="font-medium text-[#0D0D0D]">
                  Single-serve sachets
                </span>
                <p className="mt-1 text-sm text-[#0D0D0D]/60">
                  Tear, sprinkle, done. No measuring spoons, no guesswork
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon />
              <div>
                <span className="font-medium text-[#0D0D0D]">
                  10mg THC target per sachet
                </span>
                <p className="mt-1 text-sm text-[#0D0D0D]/60">
                  Designed as one planned 10mg serving. Final formulation and fill are still in development
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon />
              <div>
                <span className="font-medium text-[#0D0D0D]">
                  Made for finishing
                </span>
                <p className="mt-1 text-sm text-[#0D0D0D]/60">
                  Sprinkle on at the table so every guest controls their own
                  serving
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckIcon />
              <div>
                <span className="font-medium text-[#0D0D0D]">
                  Lab testing planned
                </span>
                <p className="mt-1 text-sm text-[#0D0D0D]/60">
                  Independent potency and purity testing is planned for every batch before launch
                </p>
              </div>
            </li>
          </ul>

          {/* CTA */}
          <div className="mt-10">
            <Link
              href="/#waitlist"
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#0D0D0D] px-8 py-4 text-base font-semibold text-[#F7F3E8] shadow-lg shadow-[#0D0D0D]/20 transition-all hover:scale-[1.01] hover:bg-[#1f261c] active:scale-[0.99] sm:w-auto"
            >
              Join the Waitlist
            </Link>
            <p className="mt-4 text-xs text-[#0D0D0D]/40">
              Currently accepting signups for Illinois launch.
            </p>
          </div>
        </div>
      </div>

      {/* Related Learn Content */}
      <section className="mt-24">
        <h2 className="serif text-2xl text-[#0D0D0D]">Learn More</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/learn/using-thc-cajun-seasoning"
            className="rounded-2xl border border-[#0D0D0D]/10 bg-white/50 p-6 transition-all hover:border-[#0D0D0D]/20 hover:shadow-md"
          >
            <h3 className="font-semibold text-[#0D0D0D]">
              Using THC Cajun Seasoning
            </h3>
            <p className="mt-2 text-sm text-[#0D0D0D]/60">
              How to finish chicken, potatoes and vegetables at the table.
            </p>
          </Link>
          <Link
            href="/learn/flavor-pairing-for-thc"
            className="rounded-2xl border border-[#0D0D0D]/10 bg-white/50 p-6 transition-all hover:border-[#0D0D0D]/20 hover:shadow-md"
          >
            <h3 className="font-semibold text-[#0D0D0D]">Flavor Pairing</h3>
            <p className="mt-2 text-sm text-[#0D0D0D]/60">
              Which dishes pair best with each blend.
            </p>
          </Link>
          <Link
            href="/learn/storage-and-shelf-life"
            className="rounded-2xl border border-[#0D0D0D]/10 bg-white/50 p-6 transition-all hover:border-[#0D0D0D]/20 hover:shadow-md"
          >
            <h3 className="font-semibold text-[#0D0D0D]">
              Storage & Shelf Life
            </h3>
            <p className="mt-2 text-sm text-[#0D0D0D]/60">
              How to store your sachets for maximum freshness.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
