import type { Review } from "@/types/review";

interface ReviewCardProps {
  review: Review;
}

/** Renders a single guest review when real review data is available. */
export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="border-t border-border pt-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy">
          {review.title ?? review.author}
        </h3>
        <p className="text-sm text-soft-gray" aria-label={`Rating ${review.rating} out of 5`}>
          {review.rating}/5
        </p>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">
        {review.author} · {review.date}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted">{review.content}</p>
    </article>
  );
}
