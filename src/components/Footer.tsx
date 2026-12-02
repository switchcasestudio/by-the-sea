import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  const { address } = site;
  return (
    <footer className="bg-harbor text-foam/80">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-foam [&_svg]:text-glass" />
          <p className="mt-4 max-w-xs text-[0.95rem]">
            Non-invasive facials and skin tightening in downtown Annapolis.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-medium text-foam">Visit</h2>
          <address className="mt-3 text-[0.95rem] not-italic leading-relaxed">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foam">
              {address.street}
              <br />
              {address.city}, {address.region} {address.postalCode}
            </a>
          </address>
          <p className="mt-3 text-[0.95rem]">
            <a href={site.phoneHref} className="hover:text-foam">{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`} className="hover:text-foam">{site.email}</a>
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-medium text-foam">Hours</h2>
          <dl className="mt-3 space-y-1 text-[0.95rem]">
            {site.hours.map((h) => (
              <div key={h.days}>
                <dt className="inline">{h.days}: </dt>
                <dd className="inline">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-sans text-sm font-medium text-foam">Site</h2>
          <ul className="mt-3 space-y-1 text-[0.95rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-foam">{item.label}</Link>
              </li>
            ))}
            <li><Link href="/policies" className="hover:text-foam">Appointment policies</Link></li>
            <li><Link href="/privacy" className="hover:text-foam">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-foam/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm text-foam/60 sm:px-8">
          By the Sea, formerly Ora Sempre Annapolis.
        </p>
      </div>
    </footer>
  );
}
