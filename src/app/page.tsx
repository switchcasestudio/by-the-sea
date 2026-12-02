import Image from "next/image";
import Link from "next/link";
import { BookButton, QuietLink } from "@/components/Buttons";
import { Tideline } from "@/components/Tideline";
import { formatPrice, packages, site, treatmentGroups } from "@/content/site";

export default function Home() {
  const lowest = packages[0].price;
  const highest = packages[packages.length - 1].price;

  return (
    <>
      {/* Hero: the headline sits above the waterline; the photo runs down into it. */}
      <section className="relative bg-mist">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-14">
          <div className="pb-6 lg:pb-24">
            <h1 className="text-[2.9rem] sm:text-6xl lg:text-[4.6rem]">
              Non-invasive facials and skin tightening on Main Street, Annapolis.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-tide">
              Unhurried appointments, careful hands, and a treatment plan
              built around your skin. No surgery, no injectables.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <BookButton />
              <QuietLink href="/treatments">See treatments</QuietLink>
            </div>
          </div>

          <div className="relative -mb-14 aspect-[4/5] max-h-[38rem] overflow-hidden sm:-mb-16 lg:aspect-[3/4]">
            <Image
              src="/images/hero-waves.webp"
              alt="Sea-glass water folding onto pale sand, seen from above"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <Tideline className="relative z-10" />
      </section>

      {/* Treatments by skin need */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl">Start with what your skin needs</h2>
          <p className="mt-5 text-tide">
            Thirteen treatments in four groups. Not sure which one fits? Book a
            consultation and we&rsquo;ll plan it with you.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-harbor/12 border-y border-harbor/12">
          {treatmentGroups.map((group) => (
            <li key={group.id}>
              <Link
                href={`/treatments#${group.id}`}
                className="group grid gap-2 py-7 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-3xl transition-colors group-hover:text-glass-deep">
                  {group.name}
                </span>
                <span className="text-tide">
                  {group.forWhom}{" "}
                  <span className="text-harbor/80">
                    {group.treatments.map((t) => t.name).join(", ")}.
                  </span>
                </span>
                <span className="text-sm text-glass-deep underline-offset-4 group-hover:underline">
                  View
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Packages + Affirm */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center md:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/images/serum-drop.webp"
              alt="A drop of facial oil falling from a glass dropper into an open palm"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl sm:text-5xl">Plan a series, pay over time</h2>
            <p className="mt-5 text-harbor/80">
              Our packages bundle a course of treatments at one price, from{" "}
              {formatPrice(lowest)} to {formatPrice(highest)}. Check out with
              Affirm to split the cost into monthly payments.
            </p>
            <QuietLink href="/packages" className="mt-8">
              See packages
            </QuietLink>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl">A short walk from the harbor</h2>
          <address className="mt-6 text-lg not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.region} {site.address.postalCode}
          </address>
          <dl className="mt-6 space-y-1 text-tide">
            {site.hours.map((h) => (
              <div key={h.days} className="flex max-w-xs justify-between gap-6">
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton />
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-harbor/25 px-6 py-3 text-[0.95rem] font-medium hover:border-harbor"
            >
              Get directions
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
          <Image
            src="/images/shoreline.webp"
            alt="Calm water meeting the shore at sunrise"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
