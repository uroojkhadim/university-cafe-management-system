import Link from "next/link";
import { getFaqPreview } from "@/data/faq";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function FAQPreview() {
  const items = getFaqPreview(4);

  return (
    <section className="section-space">
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions before you enquire"
            description="Clear answers where information is available — other details will be confirmed with your booking."
          />
          <Link
            href="/faq"
            className="text-xs uppercase tracking-[0.16em] text-navy underline-offset-4 hover:underline"
          >
            View all FAQs
          </Link>
        </div>
        <FAQAccordion items={items} />
      </div>
    </section>
  );
}
