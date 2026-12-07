import { IncidentManager } from "@/components/incidents/IncidentManager";
import { PageHeader } from "@/components/shared/PageHeader";
import { JADUAL_7_ACTIVITIES } from "@/lib/data/jadual7";

export default function IncidentsPage() {
  const incidentActivities = JADUAL_7_ACTIVITIES.filter(
    (a) => a.itemNumber === "5.1" || a.itemNumber === "5.2"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.10 · Incident Management"
        title="Pengurusan Insiden (Planned / Unplanned Downtime)"
        description="Daftar insiden dan pantau tarikh akhir laporan awal (2 hari bekerja) serta laporan lengkap (5 hari bekerja)."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {incidentActivities.map((item) => (
          <div
            key={item.itemNumber}
            className="rounded-xl border border-border bg-surface p-4 shadow-xs"
          >
            <span className="font-mono text-xs font-semibold text-primary-700">
              Aktiviti {item.itemNumber}
            </span>
            <h3 className="mt-1 text-sm font-semibold text-text">
              {item.titleOriginal}
            </h3>
            <p className="mt-1 text-xs text-primary-900">
              {item.durationOriginal}
            </p>
          </div>
        ))}
      </div>

      <IncidentManager />
    </div>
  );
}
