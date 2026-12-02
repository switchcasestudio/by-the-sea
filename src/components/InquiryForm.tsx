import Script from "next/script";
import { site } from "@/content/site";

/**
 * GoHighLevel form embed. Set NEXT_PUBLIC_GHL_FORM_ID to the form's ID
 * (the last part of its embed URL). Until then, visitors see phone and email.
 */
export function InquiryForm() {
  const formId = process.env.NEXT_PUBLIC_GHL_FORM_ID;

  if (!formId) {
    return (
      <div className="bg-mist p-8">
        <h2 className="text-3xl">Send us a question</h2>
        <p className="mt-4 text-harbor/80">
          Call or email us and we&rsquo;ll get back to you.
        </p>
        <p className="mt-6 space-y-1">
          <a href={site.phoneHref} className="block font-display text-2xl hover:text-glass-deep">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="block text-tide underline underline-offset-4">
            {site.email}
          </a>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl">Send us a question</h2>
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${formId}`}
        id={`inline-${formId}`}
        title="Inquiry form"
        className="mt-6 h-[640px] w-full border-0"
        data-layout="{'id':'INLINE'}"
        data-form-id={formId}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
