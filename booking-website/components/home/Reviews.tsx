import Image from "next/image";
import { propertyImages } from "@/data/images";
import { SectionHeading } from "@/components/shared/SectionHeading";

const highlights = [
  {
    title: "Space to settle in",
    text: "Living, dining, and bedroom areas designed for real stays — not just overnight stops.",
  },
  {
    title: "Views that define the stay",
    text: "High-rise windows frame Islamabad’s hills, skyline, and landmark night lights.",
  },
  {
    title: "A landmark address",
    text: "The Centaurus places you in a recognized Islamabad destination with mall and city access.",
  },
];

/** Trust / stay-experience section used when real reviews are unavailable. */
export function StayExperience() {
  return (
    <section className="section-space bg-cream">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The stay"
              title="What guests can expect"
              description="Until verified guest reviews are published, here is what the property photography and location make clear."
            />
            <div className="relative mt-10 hidden aspect-[3/4] overflow-hidden lg:block">
              <Image
                src={propertyImages.bedroomMaster.src}
                alt={propertyImages.bedroomMaster.alt}
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7 lg:pt-16">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="border-l-2 border-gold/60 pl-6"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-soft-gray">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
