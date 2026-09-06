import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { BookingSearch } from "@/components/home/BookingSearch";
import { FeaturedApartments } from "@/components/home/FeaturedApartments";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Amenities } from "@/components/home/Amenities";
import { LocationSection } from "@/components/home/LocationSection";
import { NearbyAttractions } from "@/components/home/NearbyAttractions";
import { StayExperience } from "@/components/home/Reviews";
import { FAQPreview } from "@/components/home/FAQPreview";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Luxury Furnished Apartments at Centaurus Islamabad",
  description:
    "Furnished apartment stays in The Centaurus, Islamabad — elevated city views, private living spaces, and a central address.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BookingSearch />
      <FeaturedApartments />
      <WhyChooseUs />
      <Amenities />
      <LocationSection />
      <NearbyAttractions />
      <StayExperience />
      <FAQPreview />
      <CTASection />
    </>
  );
}
