import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Tideline } from "./Tideline";

const LINK = "text-foam/75 transition-colors duration-200 hover:text-foam";

export function Footer() {
  const { address } = site;
  return (
    <footer>
      <Tideline to="text-harbor" back="text-glass/45" />
      <div className="bg-harbor pb-[calc(var(--frame-bottom)+1rem)] text-foam">
        <Container>
          <div className="grid gap-12 pt-14 sm:pt-20 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Logo tone="dark" height={26} className="h-[26px] w-auto" />
              <p className="mt-6 max-w-[26ch] font-display text-lead text-foam/90">
                Unhurried appointments, careful hands, and a treatment plan built around
                your skin.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 text-small sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className="font-sans text-small font-medium">Visit</h2>
                <address className="mt-4 flex flex-col gap-2.5 not-italic">
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                    {address.street}
                    <br />
                    {address.city}, {address.region} {address.postalCode}
                  </a>
                  <a href={site.phoneHref} className={LINK}>
                    {site.phone}
                  </a>
                  <a href={`mailto:${site.email}`} className={`${LINK} break-all`}>
                    {site.email}
                  </a>
                </address>
              </div>
              <div>
                <h2 className="font-sans text-small font-medium">Hours</h2>
                <dl className="mt-4 flex flex-col gap-2.5 text-foam/75">
                  {site.hours.map((h) => (
                    <div key={h.days}>
                      <dt>{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className="font-sans text-small font-medium">Pages</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={LINK}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/policies" className={LINK}>
                      Appointment policies
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className={LINK}>
                      Privacy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <p className="mt-14 text-small text-foam/60">
            By the Sea, formerly Ora Sempre Annapolis.
          </p>

          <div aria-hidden="true" className="mt-10 [container-type:inline-size]">
            <span className="block overflow-hidden font-display text-[22.5cqw] leading-[0.8] font-light tracking-[-0.03em] whitespace-nowrap text-foam/[0.07] select-none">
              By the Sea
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
