export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title?: string;
  content: string;
  apartmentId?: string;
}
