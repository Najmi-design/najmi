import { AuditViewer } from "@/components/audit/AuditViewer";
import { PageHeader } from "@/components/shared/PageHeader";

export default function AuditPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.16 · Audit Trail"
        title="Rekod Audit Sistem"
        description="Log audit append-only daripada MongoDB Atlas untuk semua perubahan status, tarikh SST, insiden, PM dan pengguna."
      />
      <AuditViewer />
    </div>
  );
}
