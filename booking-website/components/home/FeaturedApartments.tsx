import { getFeaturedApartments } from "@/data/apartments";
import { ApartmentCard } from "@/components/apartments/ApartmentCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";

export function FeaturedApartments() {
  const featured = getFeaturedApartments();

  return (
    <section className="section-space">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Residences"
            title="Featured apartments"
            description="Furnished interiors photographed at The Centaurus — browse the available residences and request your dates."
          />
          <Button href="/apartments" variant="outline" className="shrink-0 self-start md:self-auto">
            View all apartments
          </Button>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {featured.map((apartment, index) => (
            <ApartmentCard
              key={apartment.id}
              apartment={apartment}
              priority={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
