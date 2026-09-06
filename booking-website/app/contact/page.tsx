import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Centaurus Residences for furnished apartment enquiries at The Centaurus, Islamabad.",
};

export default function ContactPage() {
  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />
        <SectionHeading
          eyebrow="Get in touch"
          title="Contact Centaurus Residences"
          description="Send a message about your stay. Contact details below are structured for easy replacement when business information is confirmed."
          className="mb-12"
        />
        <ContactForm />
      </div>
    </div>
  );
}
