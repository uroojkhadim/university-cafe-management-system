import { amenities } from "@/data/amenities";
import { getAmenityIcon } from "@/lib/icons";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Amenities() {
  return (
    <section className="section-space">
      <div className="container-page">
        <SectionHeading
          eyebrow="Interiors"
          title="Amenities you can see"
          description="Listed only from what is visible in the property photography. Additional facilities can be confirmed when you enquire."
          className="mb-12"
        />

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity) => {
            const Icon = getAmenityIcon(amenity.icon);
            return (
              <div key={amenity.id} className="border-t border-border pt-6">
                <Icon className="mb-4 size-5 text-gold" aria-hidden />
                <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy">
                  {amenity.name}
                </h3>
                {amenity.description ? (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {amenity.description}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
