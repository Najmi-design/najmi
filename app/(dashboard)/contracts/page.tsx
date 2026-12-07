import { ContractManager } from "@/components/contracts/ContractManager";
import { PageHeader } from "@/components/shared/PageHeader";

export default function ContractsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.2 · Profil Kontrak"
        title="Profil Kontrak & Tarikh SST"
        description="Maklumat induk kontrak berdasarkan Jadual 7 serta pengurusan tarikh SST dan tempoh 36 bulan."
      />
      <ContractManager />
    </div>
  );
}
