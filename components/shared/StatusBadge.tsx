import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  MinusCircle,
  PlayCircle,
} from "lucide-react";

export type StatusVariant =
  | "not_started"
  | "in_progress"
  | "under_review"
  | "completed"
  | "overdue"
  | "unconfigured";

const STATUS_CONFIG: Record<
  StatusVariant,
  {
    label: string;
    classes: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  not_started: {
    label: "Belum Mula",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
    Icon: MinusCircle,
  },
  in_progress: {
    label: "Sedang Berjalan",
    classes: "bg-primary-100 text-primary-900 border-primary-200",
    Icon: PlayCircle,
  },
  under_review: {
    label: "Dalam Semakan",
    classes: "bg-indigo-50 text-indigo-800 border-indigo-200",
    Icon: Eye,
  },
  completed: {
    label: "Selesai",
    classes: "bg-emerald-50 text-success border-emerald-200",
    Icon: CheckCircle2,
  },
  overdue: {
    label: "Lewat",
    classes: "bg-red-50 text-danger border-red-200",
    Icon: AlertCircle,
  },
  unconfigured: {
    label: "Belum Dikonfigurasi",
    classes: "bg-amber-50 text-warning border-amber-200",
    Icon: Clock,
  },
};

export function StatusBadge({
  variant,
  customLabel,
}: {
  variant: StatusVariant;
  customLabel?: string;
}) {
  const cfg = STATUS_CONFIG[variant];
  const Icon = cfg.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.classes}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{customLabel ?? cfg.label}</span>
    </span>
  );
}
