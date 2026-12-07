import { PmManager } from "@/components/pm/PmManager";
import { PageHeader } from "@/components/shared/PageHeader";
import { JADUAL_7_ACTIVITIES } from "@/lib/data/jadual7";

export default function PreventiveMaintenancePage() {
  const pmActivities = JADUAL_7_ACTIVITIES.filter((a) =>
    ["18.1", "18.2", "18.3"].includes(a.itemNumber)
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.12 · Preventive Maintenance"
        title="Penjadualan Penyelenggaraan Pencegahan (PM)"
        description="Urus jadual PM Peralatan Rangkaian (18.1) dan Pusat Data (18.2) setiap 6 bulan."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {pmActivities.map((item) => (
          <div
            key={item.itemNumber}
            className="rounded-xl border border-border bg-surface p-4 shadow-xs"
          >
            <span className="font-mono text-xs font-semibold text-primary-700">
              Bil. {item.itemNumber}
            </span>
            <h3 className="mt-1 text-xs font-semibold text-text">
              {item.titleOriginal}
            </h3>
            <p className="mt-2 text-[11px] text-muted">
              {item.frequencyOriginal} · {item.durationOriginal}
            </p>
          </div>
        ))}
      </div>

      <PmManager />
    </div>
  );
}
