import { GanttChart36 } from "@/components/gantt/GanttChart36";
import { PageHeader } from "@/components/shared/PageHeader";

export default function GanttPage() {
  return (
    <div className="mx-auto max-w-full space-y-6">
      <PageHeader
        badge="Seksyen 5.5 · Jadual 36 Bulan"
        title="Gantt Chart 36 Bulan"
        description="Paparan garis masa baseline Bulan 1 hingga Bulan 36 bagi semua aktiviti Jadual 7. Klik mana-mana baris untuk melihat perincian."
      />
      <GanttChart36 />
    </div>
  );
}
