import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/shared/Button";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-border-strong bg-cream/50 px-6 py-16 text-center",
        className,
      )}
    >
      <Inbox className="mb-4 size-8 text-gold" aria-hidden />
      <h3 className="font-[family-name:var(--font-serif)] text-2xl text-navy">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
      {actionLabel && actionHref ? (
        <Button href={actionHref} className="mt-6" variant="outline" size="sm">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
