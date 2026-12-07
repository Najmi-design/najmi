import { CheckCircle2, Clock, Database, Mail, HardDrive } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { getServerEnv } from "@/lib/env";

export default function SettingsPage() {
  const env = getServerEnv();
  const hasMongoPlaceholder =
    !env.DATABASE_URL || env.DATABASE_URL.includes("USER:PASSWORD@CLUSTER");
  const hasStorage = Boolean(env.STORAGE_ENDPOINT && env.STORAGE_BUCKET);
  const hasSmtp = Boolean(env.SMTP_HOST && env.SMTP_PORT);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 5.9 & 17 · Tetapan"
        title="Tetapan Sistem & Integrasi"
        description="Ringkasan status konfigurasi persekitaran (tanpa mendedahkan sebarang secret atau kelayakan)."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-primary-900">
              <Database className="h-4 w-4 text-primary-700" aria-hidden="true" />
              MongoDB Atlas
            </span>
            {hasMongoPlaceholder ? (
              <Clock className="h-4 w-4 text-warning" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
            )}
          </div>
          <p className="mt-2 text-xs text-muted">
            {hasMongoPlaceholder
              ? "Fail .env wujud dengan templat MongoDB Atlas. Gantikan USER:PASSWORD@CLUSTER dengan URI kluster sebenar anda."
              : "DATABASE_URL MongoDB Atlas telah ditetapkan."}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-primary-900">
              <HardDrive className="h-4 w-4 text-primary-700" aria-hidden="true" />
              Storan Dokumen Peribadi
            </span>
            {hasStorage ? (
              <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
            ) : (
              <Clock className="h-4 w-4 text-warning" aria-hidden="true" />
            )}
          </div>
          <p className="mt-2 text-xs text-muted">
            {hasStorage
              ? "Endpoint dan bucket storan peribadi telah dikonfigurasi."
              : "Belum dikonfigurasi (diperlukan untuk Fasa 5)."}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-primary-900">
              <Mail className="h-4 w-4 text-primary-700" aria-hidden="true" />
              E-mel &amp; Reminder (SMTP)
            </span>
            {hasSmtp ? (
              <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
            ) : (
              <Clock className="h-4 w-4 text-warning" aria-hidden="true" />
            )}
          </div>
          <p className="mt-2 text-xs text-muted">
            {hasSmtp
              ? "Pelayan SMTP telah dikonfigurasi."
              : "Belum dikonfigurasi (cadangan reminder: 14, 7 dan 1 hari sebelum tarikh akhir, boleh diubah admin)."}
          </p>
        </div>
      </div>
    </div>
  );
}
