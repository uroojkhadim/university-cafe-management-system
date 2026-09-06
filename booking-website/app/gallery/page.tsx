import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse living rooms, bedrooms, bathrooms, and city views from furnished apartments at Centaurus Islamabad.",
};

export default function GalleryPage() {
  return (
    <div className="section-space">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery" },
          ]}
        />
        <SectionHeading
          eyebrow="Photography"
          title="Property gallery"
          description="Every image is from the Centaurus property collection — interiors, bedrooms, and elevated Islamabad views."
          className="mb-12"
        />
        <GalleryGrid />
      </div>
    </div>
  );
}
