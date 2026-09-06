export interface BookingRequest {
  apartmentId: string;
  apartmentSlug?: string;
  apartmentName?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  fullName: string;
  phone: string;
  email: string;
  specialRequests?: string;
}

export interface BookingSearchParams {
  checkIn: string;
  checkOut: string;
  guests: number;
  apartmentType: string;
}

export type BookingFormStatus =
  | "idle"
  | "validating"
  | "submitting"
  | "success"
  | "error";
