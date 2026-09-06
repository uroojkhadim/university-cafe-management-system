"use client";

import { useMemo, useState } from "react";
import type { Apartment } from "@/types/apartment";
import { apartmentTypes } from "@/data/apartments";
import { ApartmentCard } from "@/components/apartments/ApartmentCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { LoadingState } from "@/components/shared/LoadingState";

interface ApartmentFiltersProps {
  apartments: Apartment[];
}

export function ApartmentFilters({ apartments }: ApartmentFiltersProps) {
  const [type, setType] = useState("");
  const [guests, setGuests] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [price, setPrice] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);

  const filtered = useMemo(() => {
    return apartments.filter((apartment) => {
      if (type && apartment.type !== type) return false;
      if (guests) {
        const needed = Number(guests);
        if (apartment.guests != null && apartment.guests < needed) return false;
        if (apartment.guests == null && needed > 4) return false;
      }
      if (bedrooms) {
        const needed = Number(bedrooms);
        if (apartment.bedrooms != null && apartment.bedrooms < needed)
          return false;
        if (apartment.bedrooms == null) return false;
      }
      if (price === "has-price" && apartment.pricePerNight == null) return false;
      if (price === "enquire" && apartment.pricePerNight != null) return false;
      return true;
    });
  }, [apartments, type, guests, bedrooms, price]);

  function applyFilters(
    updater: () => void,
  ) {
    setIsFiltering(true);
    updater();
    window.setTimeout(() => setIsFiltering(false), 250);
  }

  return (
    <div>
      <div className="mb-10 border border-border bg-ivory p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-serif)] text-xl text-navy">
            Filter apartments
          </h2>
          <button
            type="button"
            className="text-xs uppercase tracking-[0.14em] text-muted hover:text-navy"
            onClick={() =>
              applyFilters(() => {
                setType("");
                setGuests("");
                setBedrooms("");
                setPrice("");
              })
            }
          >
            Reset
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="filter-type" className="label-field">
              Apartment type
            </label>
            <select
              id="filter-type"
              className="input-field"
              value={type}
              onChange={(event) =>
                applyFilters(() => setType(event.target.value))
              }
            >
              <option value="">All types</option>
              {apartmentTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-guests" className="label-field">
              Guests
            </label>
            <select
              id="filter-guests"
              className="input-field"
              value={guests}
              onChange={(event) =>
                applyFilters(() => setGuests(event.target.value))
              }
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="4">4+</option>
              <option value="6">6+</option>
            </select>
          </div>
          <div>
            <label htmlFor="filter-bedrooms" className="label-field">
              Bedrooms
            </label>
            <select
              id="filter-bedrooms"
              className="input-field"
              value={bedrooms}
              onChange={(event) =>
                applyFilters(() => setBedrooms(event.target.value))
              }
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
            </select>
          </div>
          <div>
            <label htmlFor="filter-price" className="label-field">
              Price
            </label>
            <select
              id="filter-price"
              className="input-field"
              value={price}
              onChange={(event) =>
                applyFilters(() => setPrice(event.target.value))
              }
            >
              <option value="">All</option>
              <option value="enquire">Rate on enquiry</option>
              <option value="has-price">Listed nightly rate</option>
            </select>
          </div>
        </div>
      </div>

      {isFiltering ? (
        <LoadingState label="Updating results…" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No apartments match"
          description="Try adjusting filters, or enquire directly for availability."
          actionLabel="Reset filters"
          actionHref="/apartments"
        />
      ) : (
        <div className="grid gap-10 md:grid-cols-2">
          {filtered.map((apartment) => (
            <ApartmentCard key={apartment.id} apartment={apartment} />
          ))}
        </div>
      )}
    </div>
  );
}
