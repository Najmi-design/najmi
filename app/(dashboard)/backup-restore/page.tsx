import { BackupManager } from "@/components/backups/BackupManager";
import { PageHeader } from "@/components/shared/PageHeader";
import { JADUAL_7_ACTIVITIES } from "@/lib/data/jadual7";

export default function BackupRestorePage() {
  const storageActivities = JADUAL_7_ACTIVITIES.filter(
    (a) => a.groupCode === "F"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.13 · Storan Data"
        title="Pemantauan Backup & Restore"
        description="Rekod log backup onsite (15.1), ujian restoration (15.2) dan backup bulanan offsite (16.1)."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {storageActivities.map((item) => (
          <div
            key={item.itemNumber}
            className="rounded-xl border border-border bg-surface p-4 shadow-xs"
          >
            <span className="font-mono text-xs font-semibold text-primary-700">
              {item.itemNumber}
            </span>
            <p className="mt-1 text-xs font-semibold text-text">
              {item.titleOriginal}
            </p>
            <p className="mt-1 text-[11px] text-muted">
              {item.frequencyOriginal} · {item.durationOriginal}
            </p>
          </div>
        ))}
      </div>

      <BackupManager />
    </div>
  );
}
