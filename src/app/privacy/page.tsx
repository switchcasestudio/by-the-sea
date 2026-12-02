import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Prose } from "@/components/Prose";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How By the Sea collects, uses, and protects your information.",
};

// Adapted from the Ora Sempre privacy policy (March 25, 2025). Have the owner review before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageIntro title="Privacy policy" />
      <Prose>
        <p>
          This policy explains how By the Sea (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) collects, uses, and protects the personal
          information you share through this website and our services. It does
          not cover companies we don&rsquo;t own or control, such as our
          booking and payment providers.
        </p>

        <h2>Information you give us</h2>
        <p>
          We keep the information you choose to send through our forms, booking
          tools, phone, or email, such as your name, contact details, and
          appointment notes. You can choose not to share some information, but
          we may then be unable to book or answer you.
        </p>

        <h2>Information collected automatically</h2>
        <p>
          When you visit, our servers record standard browser information such
          as IP address, browser and device type, language, the page that
          referred you, pages viewed, and visit times. We use it only to run
          and improve the site and to spot misuse.
        </p>

        <h2>How we use your information</h2>
        <p>
          To book and provide your treatments, answer your questions, improve
          our website and service, and keep the site secure. We don&rsquo;t
          sell your personal information.
        </p>

        <h2>Booking, forms, and payments</h2>
        <p>
          Online booking and inquiry forms are provided by LeadConnector
          (GoHighLevel). Financing is provided by Affirm. Each handles your
          information under its own privacy policy.
        </p>

        <h2>Cookies</h2>
        <p>
          The site and the services above may use cookies to keep things
          working and to understand how the site is used. You can block or
          delete cookies in your browser settings.
        </p>

        <h2>Children</h2>
        <p>
          We don&rsquo;t knowingly collect personal information from children
          under 13. If you believe a child has sent us information, contact us
          and we will delete it.
        </p>

        <h2>Security</h2>
        <p>
          We use reasonable administrative, technical, and physical safeguards
          to protect your information. No method of sending data over the
          internet is completely secure, so we can&rsquo;t guarantee it.
        </p>

        <h2>Legal disclosure</h2>
        <p>
          We will disclose information when the law requires it, or when we
          believe in good faith it is needed to protect our rights or someone&rsquo;s
          safety. If we notice a data breach that puts you at risk, we will
          notify you as the law requires.
        </p>

        <h2>Changes and contact</h2>
        <p>
          We may update this policy and will post the new version here. Using
          the site after an update means you accept it. Questions? Email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p className="text-sm text-tide">Last updated December 1, 2026.</p>
      </Prose>
    </>
  );
}
