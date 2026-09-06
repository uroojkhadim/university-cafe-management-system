import type { Metadata } from "next";
import { FAQCategorySection } from "@/components/faq/FAQCategory";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about booking, apartments, amenities, and stays at Centaurus Residences Islamabad.",
};

export default function FAQPage() {
  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "FAQ" },
          ]}
        />
        <SectionHeading
          eyebrow="Help"
          title="Frequently asked questions"
          description="Answers are provided only where information is available. Remaining details will be confirmed when you enquire."
          className="mb-14"
        />
        <FAQCategorySection />
        <div className="mt-16 border border-border bg-cream p-8 text-center">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
            Still have questions?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Reach out through the contact form or WhatsApp and the property team
            can help with your dates.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="outline">
              Contact us
            </Button>
            <Button href="/booking">Check Availability</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
