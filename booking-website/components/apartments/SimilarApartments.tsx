import { getSimilarApartments } from "@/data/apartments";
import { ApartmentCard } from "@/components/apartments/ApartmentCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface SimilarApartmentsProps {
  currentSlug: string;
}

export function SimilarApartments({ currentSlug }: SimilarApartmentsProps) {
  const similar = getSimilarApartments(currentSlug);

  if (similar.length === 0) return null;

  return (
    <section className="section-space border-t border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="Continue exploring"
          title="Similar apartments"
          className="mb-10"
        />
        <div className="grid gap-10 md:grid-cols-2">
          {similar.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      </div>
    </section>
  );
}
