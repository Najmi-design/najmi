import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  note?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  note,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center shadow-xs">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-700">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-text">{title}</h3>
      <p className="mt-1.5 max-w-lg text-sm text-muted">{description}</p>
      {note && (
        <p className="mt-3 rounded-lg bg-background px-3 py-1.5 text-xs text-muted border border-border">
          {note}
        </p>
      )}
    </div>
  );
}
