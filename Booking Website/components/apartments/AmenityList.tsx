import { amenityMap } from "@/data/amenities";
import { getAmenityIcon } from "@/lib/icons";

interface AmenityListProps {
  amenityIds: string[];
}

export function AmenityList({ amenityIds }: AmenityListProps) {
  const items = amenityIds
    .map((id) => amenityMap[id])
    .filter(Boolean);

  if (items.length === 0) {
    return (
      <p className="text-sm text-muted">
        Amenity details will be confirmed with your booking.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((amenity) => {
        const Icon = getAmenityIcon(amenity.icon);
        return (
          <li
            key={amenity.id}
            className="flex items-start gap-3 border-t border-border pt-4"
          >
            <Icon className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
            <div>
              <p className="text-sm font-medium text-navy">{amenity.name}</p>
              {amenity.description ? (
                <p className="mt-1 text-sm text-muted">{amenity.description}</p>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
