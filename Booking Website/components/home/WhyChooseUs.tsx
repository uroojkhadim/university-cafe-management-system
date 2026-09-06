import Image from "next/image";
import { propertyImages } from "@/data/images";
import { SectionHeading } from "@/components/shared/SectionHeading";

const points = [
  "Private furnished living in The Centaurus complex",
  "Elevated Islamabad views from high-rise windows",
  "Open-plan living and dining spaces ready for longer stays",
  "A calm residential alternative to standard hotel rooms",
  "Central access to shopping, landmarks, and city routes",
];

export function WhyChooseUs() {
  return (
    <section className="section-space bg-cream">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-6">
            <Image
              src={propertyImages.livingDiningAngle.src}
              alt={propertyImages.livingDiningAngle.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why stay with us"
              title="A furnished home above the city"
              description="Centaurus Residences offers private apartment living in one of Islamabad’s most recognized addresses — designed for guests who value space, privacy, and a refined everyday setting."
            />

            <ul className="mt-10 space-y-5">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex gap-4 border-b border-border pb-5 text-base text-charcoal last:border-0"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                    aria-hidden
                  />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
