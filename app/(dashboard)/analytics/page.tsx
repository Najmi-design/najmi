import { BarChart3, FileSpreadsheet, FileText } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  ACTIVITY_GROUPS,
  JADUAL_7_ACTIVITIES,
  RECURRENCE_LABELS,
  type RecurrenceType,
} from "@/lib/data/jadual7";

const PLANNED_REPORTS = [
  "Contract progress summary",
  "Activity status report",
  "Gantt baseline vs current",
  "Upcoming and overdue activities",
  "Monthly compliance report",
  "Six-monthly activity report",
  "PM completion report",
  "Incident report register",
  "Backup and restore register",
  "Document submission status",
  "Audit/change report",
];

export default function AnalyticsPage() {
  const byRecurrence = (Object.keys(RECURRENCE_LABELS) as RecurrenceType[]).map(
    (type) => ({
      type,
      label: RECURRENCE_LABELS[type],
      count: JADUAL_7_ACTIVITIES.filter((a) => a.recurrenceType === type).length,
    })
  );

  const byGroup = ACTIVITY_GROUPS.map((group) => ({
    ...group,
    count: JADUAL_7_ACTIVITIES.filter((a) => a.groupCode === group.code).length,
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.15 · Analitik & Eksport"
        title="Analitik & Laporan Kontrak"
        description="Pecahan komposisi aktiviti baseline Jadual 7 dan senarai laporan rasmi (PDF, XLSX, CSV)."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <BarChart3 className="h-4 w-4 text-primary-700" aria-hidden="true" />
            <h3 className="text-base font-semibold text-primary-900">
              Taburan Aktiviti Mengikut Kumpulan (A–H)
            </h3>
          </div>
          <div className="mt-4 space-y-3">
            {byGroup.map((g) => (
              <div key={g.code} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-text">
                    {g.code}. {g.title}
                  </span>
                  <span className="font-semibold text-primary-900">{g.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-primary-600"
                    style={{
                      width: `${Math.round((g.count / JADUAL_7_ACTIVITIES.length) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <h3 className="border-b border-border pb-3 text-base font-semibold text-primary-900">
            Taburan Mengikut Jenis Recurrence
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {byRecurrence.map((entry) => (
              <div
                key={entry.type}
                className="rounded-lg border border-border bg-background p-3"
              >
                <p className="text-xs text-muted">{entry.label}</p>
                <p className="mt-1 text-xl font-bold text-primary-900">
                  {entry.count}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-border bg-surface p-5 shadow-xs">
        <h3 className="text-base font-semibold text-primary-900">
          Katalog Laporan Rasmi (Fasa 8)
        </h3>
        <p className="mt-1 text-xs text-muted">
          Setiap laporan eksport akan memaparkan rujukan kontrak, tempoh
          pelaporan, masa janaan, penjanaan oleh pengguna dan data cut-off.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLANNED_REPORTS.map((report) => (
            <div
              key={report}
              className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs"
            >
              <span className="font-medium text-text">{report}</span>
              <span className="flex items-center gap-1 text-muted">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
