import { Closing } from "@/components/home/Closing";
import { Hero } from "@/components/home/Hero";
import { PackagesRail } from "@/components/home/PackagesRail";
import { Questions } from "@/components/home/Questions";
import { TreatmentList } from "@/components/home/TreatmentList";
import { VisitSteps } from "@/components/home/VisitSteps";
import { faqs } from "@/content/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TreatmentList />
      <VisitSteps />
      <PackagesRail />
      <Questions />
      <Closing />
    </>
  );
}
