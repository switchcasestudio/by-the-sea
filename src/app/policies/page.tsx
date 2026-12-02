import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Prose } from "@/components/Prose";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Appointment policies",
  description: "Cancellation, no-show, and late arrival policies.",
};

export default function PoliciesPage() {
  return (
    <>
      <PageIntro title="Appointment policies" />
      <Prose>
        <h2 id="cancellation">Cancellations and no-shows</h2>
        <p>
          Please give us 24 hours&rsquo; notice to change or cancel an
          appointment. Your room, equipment, and specialist are reserved just
          for you. If you cancel with less than 24 hours&rsquo; notice, or
          don&rsquo;t arrive, the cost of the treatment will be charged.
        </p>

        <h2 id="late-arrivals">Late arrivals</h2>
        <p>
          Please arrive 15 minutes before your appointment so we can get you
          settled. If you are more than 15 minutes late, we will need to cancel
          the treatment and reschedule you.
        </p>

        <h2>Changes to these policies</h2>
        <p>
          We may update these policies from time to time. The current version
          is always on this page.
        </p>

        <h2>Questions</h2>
        <p>
          Call <a href={site.phoneHref}>{site.phone}</a> or email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p className="text-sm text-tide">Last updated December 1, 2026.</p>
      </Prose>
    </>
  );
}
