import { PageHeader } from "@/components/shared/PageHeader";
import { SlaManager } from "@/components/sla/SlaManager";

export default function SlaPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.11 · SLA & KPI"
        title="Pemantauan SLA & KPI"
        description="Rangka kerja SLA boleh dikonfigurasi. Nilai sasaran hanya boleh dimasukkan daripada dokumen kontrak/SLA rasmi yang disahkan."
      />

      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-900">
        <p className="font-semibold">Pematuhan Sumber Kontrak</p>
        <p className="mt-1 text-xs leading-relaxed">
          Jadual 7 tidak membekalkan threshold SLA/KPI atau formula penalti.
          Hanya Pentadbir Kontrak / SysAdmin boleh menetapkan nilai sasaran
          rasmi selepas dokumen SLA diluluskan.
        </p>
      </div>

      <SlaManager />
    </div>
  );
}
