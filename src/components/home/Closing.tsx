import Image from "next/image";
import { site } from "@/content/site";
import { BookButton, ButtonLink } from "../Buttons";

/** The closing panel: a framed photograph with the visit details on it. */
export function Closing() {
  const { address } = site;
  return (
    <section aria-labelledby="closing-title" className="pr-[var(--frame-right)] pb-20 pl-[var(--frame-left)] sm:pb-28">
      <div className="relative isolate mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-end overflow-hidden rounded-[26px] bg-tide px-5 pt-16 pb-9 text-foam sm:min-h-[660px] sm:px-10 sm:pb-12">
        <Image
          src="/images/hero-waves.webp"
          alt="Sea-glass water folding onto pale sand, seen from above"
          fill
          sizes="100vw"
          className="-z-10 object-cover object-[50%_70%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(30_51_70/0.8)_0%,rgb(30_51_70/0.35)_45%,rgb(30_51_70/0)_82%)]" />
        <h2 id="closing-title" className="max-w-[16ch] text-h1">
          A short walk from the harbor
        </h2>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:gap-16">
          <address className="not-italic text-foam/90">
            {address.street}
            <br />
            {address.city}, {address.region} {address.postalCode}
            <br />
            <a href={site.phoneHref} className="underline underline-offset-3 hover:text-foam">
              {site.phone}
            </a>
          </address>
          <dl className="text-foam/90">
            {site.hours.map((h) => (
              <div key={h.days} className="flex gap-4">
                <dt className="min-w-[9.5rem]">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <BookButton variant="light" />
          <ButtonLink href={site.mapsUrl} external variant="photo">
            Get directions
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
