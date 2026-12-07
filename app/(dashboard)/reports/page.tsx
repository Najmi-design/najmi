import { ClipboardCheck } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { JADUAL_7_ACTIVITIES } from "@/lib/data/jadual7";

export default function ReportsPage() {
  const monthlyReportItems = JADUAL_7_ACTIVITIES.filter(
    (item) => item.groupCode === "G"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.14 · Laporan Bulanan"
        title="Pengurusan Laporan Bulanan"
        description="Senarai semak 9 komponen laporan bulanan berdasarkan Aktiviti 17.1–17.9 Jadual 7 (Kekerapan: Setiap bulan · Tempoh: 2 minggu)."
      />

      <section className="rounded-xl border border-border bg-surface p-5 shadow-xs">
        <h3 className="text-base font-semibold text-primary-900">
          Komponen Wajib Laporan Bulanan (Jadual 7: 17.1–17.9)
        </h3>
        <div className="mt-4 divide-y divide-border">
          {monthlyReportItems.map((item) => (
            <div
              key={item.itemNumber}
              className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-text">
                  <span className="mr-2 font-mono text-xs font-semibold text-primary-700">
                    {item.itemNumber}
                  </span>
                  {item.titleOriginal}
                </p>
                <p className="text-xs text-muted">
                  Kekerapan: {item.frequencyOriginal} · Tempoh: {item.durationOriginal}
                </p>
              </div>
              <StatusBadge variant="not_started" />
            </div>
          ))}
        </div>
      </section>

      <EmptyState
        icon={ClipboardCheck}
        title="Tiada tempoh pelaporan aktif dijana"
        description="Tempoh pelaporan bulanan dan penghantaran laporan akan dijana selepas Tarikh SST ditetapkan dan sambungan MongoDB Atlas diaktifkan."
      />
    </div>
  );
}
