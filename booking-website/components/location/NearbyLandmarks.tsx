import { attractions } from "@/data/attractions";

export function NearbyLandmarks() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {attractions.map((item) => (
        <article key={item.id} className="grid gap-2 py-6 md:grid-cols-3">
          <h3 className="font-[family-name:var(--font-serif)] text-xl text-navy">
            {item.name}
          </h3>
          <p className="text-sm leading-relaxed text-muted md:col-span-1">
            {item.description}
          </p>
          <p className="text-sm text-soft-gray md:text-right">
            {item.distance ?? "Travel time / distance to be confirmed"}
          </p>
        </article>
      ))}
    </div>
  );
}
