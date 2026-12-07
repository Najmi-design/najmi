import { ActivitiesTable } from "@/components/activities/ActivitiesTable";
import { PageHeader } from "@/components/shared/PageHeader";

export default function ActivitiesPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        badge="Seksyen 5.3 · Katalog Jadual 7"
        title="Senarai Aktiviti & Deliverable"
        description="Katalog aktiviti minimum daripada PDF Jadual 7 (Bil. 1 hingga 20.2) dengan kekerapan dan tempoh asal."
      />
      <ActivitiesTable />
    </div>
  );
}
