import { CalendarDays } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";

export default function CalendarPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.6 & 6.3 · Kalendar"
        title="Kalendar Aktiviti & Hari Bekerja"
        description="Penjadualan tarikh sasaran aktiviti dan kalendar cuti umum organisasi (Asia/Kuala_Lumpur)."
        actions={<StatusBadge variant="unconfigured" customLabel="Tarikh SST: Belum ditetapkan" />}
      />

      <EmptyState
        icon={CalendarDays}
        title="Kalendar pelaksanaan menunggu pengesahan Tarikh SST"
        description="Tarikh sasaran kalendar tidak boleh dijana secara automatik sebelum Tarikh Surat Setuju Terima (SST) dan kalendar cuti umum hospital/negeri Perak disahkan oleh pentadbir kontrak."
        note="Peraturan Blueprint 5.6: Pengiraan 'hari bekerja' (contohnya laporan insiden 2 & 5 hari bekerja) memerlukan kalendar kerja yang diluluskan."
      />
    </div>
  );
}
