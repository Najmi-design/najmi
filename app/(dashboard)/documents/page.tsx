import { FolderOpen, ShieldCheck } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";

const DOCUMENT_TYPES = [
  "Laporan aktiviti",
  "Laporan bulanan",
  "Bukti PM",
  "Bukti backup/restore",
  "BCP / simulasi",
  "SOP",
  "Inventori/tagging",
  "FAQ",
  "Dokumen mesyuarat",
  "Dokumen lain",
];

export default function DocumentsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.7 · Dokumen & Bukti"
        title="Pengurusan Dokumen & Bukti Pelaksanaan"
        description="Repositori berpusat dengan kawalan versi, aliran semakan, checksum dan storan peribadi."
      />

      <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-primary-900">
              Polisi Keselamatan Dokumen Hospital
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Fail disimpan dalam storan peribadi (bukan public bucket) dengan
              kebenaran muat turun di peringkat server. Jangan muat naik
              maklumat pesakit atau data klinikal ke CIMS.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {DOCUMENT_TYPES.map((type) => (
            <span
              key={type}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-text"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      <EmptyState
        icon={FolderOpen}
        title="Belum ada dokumen dimuat naik"
        description="Muat naik bukti pelaksanaan, laporan PDF dan semakan dokumen akan tersedia setelah storan peribadi dan MongoDB Atlas dikonfigurasi dalam Fasa 1 & Fasa 5."
      />
    </div>
  );
}
