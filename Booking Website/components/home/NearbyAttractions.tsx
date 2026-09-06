import { attractions } from "@/data/attractions";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function NearbyAttractions() {
  return (
    <section className="section-space">
      <div className="container-page">
        <SectionHeading
          eyebrow="Around you"
          title="Nearby attractions"
          description="Landmarks and conveniences associated with a Centaurus address. Exact travel times can be added once verified."
          className="mb-12"
        />

        <div className="divide-y divide-border border-y border-border">
          {attractions.map((attraction) => (
            <div
              key={attraction.id}
              className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-gold md:col-span-2">
                {attraction.category}
              </p>
              <div className="md:col-span-6">
                <h3 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
                  {attraction.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {attraction.description}
                </p>
              </div>
              <p className="text-sm text-soft-gray md:col-span-4 md:text-right">
                {attraction.distance ?? "Distance to be confirmed"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
