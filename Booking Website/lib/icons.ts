import {
  Bath,
  Building2,
  Lamp,
  Mountain,
  Sofa,
  Tv,
  UtensilsCrossed,
  Wind,
  Wifi,
  Car,
  Shield,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sofa,
  Tv,
  UtensilsCrossed,
  Mountain,
  Bath,
  Wind,
  Lamp,
  Building2,
  Wifi,
  Car,
  Shield,
};

export function getAmenityIcon(name: string): LucideIcon {
  return iconMap[name] ?? Building2;
}
