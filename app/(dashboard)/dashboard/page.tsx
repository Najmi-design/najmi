import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  GanttChartSquare,
  ListChecks,
  Wrench,
} from "lucide-react";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import {
  CONTRACT_PROFILE,
  JADUAL_7_ACTIVITIES,
} from "@/lib/data/jadual7";

async function DashboardContent() {
  await connection();

  let dbError: string | null = null;
  let contract: {
    durationMonths?: number;
    sstDate?: string | null;
    endDate?: string | null;
  } | null = null;
  let activities: Array<Record<string, unknown>> = [];
  let openIncidents = 0;
  let pmCount = 0;

  try {
    await ensureSeeded();
    const db = await getDb();

    [contract, activities, openIncidents, pmCount] = await Promise.all([
      db
        .collection<{
          durationMonths?: number;
          sstDate?: string | null;
          endDate?: string | null;
        }>("contracts")
        .findOne({ contractNumber: CONTRACT_PROFILE.contractNumber }),
      db
        .collection("activities")
        .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
        .toArray(),
      db.collection("incidents").countDocuments({
        contractNumber: CONTRACT_PROFILE.contractNumber,
        status: { $ne: "Ditutup" },
      }),
      db
        .collection("pmPlans")
        .countDocuments({ contractNumber: CONTRACT_PROFILE.contractNumber }),
    ]);
  } catch (err) {
    console.error("Dashboard MongoDB connection error:", err);
    dbError =
      "Sambungan ke MongoDB Atlas gagal. Sila pastikan DATABASE_URL dan AUTH_SECRET telah ditetapkan dalam Environment Variables Vercel serta IP Access List MongoDB Atlas membenarkan sambungan.";
  }

  const totalActivities =
    activities.length > 0 ? activities.length : JADUAL_7_ACTIVITIES.length;
  const completedCount = activities.filter(
    (a) => a.status === "completed"
  ).length;
  const inProgressCount = activities.filter(
    (a) => a.status === "in_progress"
  ).length;
  const reviewCount = activities.filter(
    (a) => a.status === "under_review"
  ).length;
  const overdueCount = activities.filter((a) => a.status === "overdue").length;

  const overallProgress =
    totalActivities > 0
      ? Math.round(
          activities.reduce(
            (sum, a) => sum + Number(a.progressPercent ?? 0),
            0
          ) / totalActivities
        )
      : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {dbError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-danger"
        >
          <p className="font-semibold">Ralat Sambungan Pangkalan Data</p>
          <p className="mt-1">{dbError}</p>
        </div>
      )}

      <section className="rounded-xl border border-border bg-surface p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-900">
              {CONTRACT_PROFILE.contractNumber} ·{" "}
              {contract?.durationMonths ?? 36} Bulan
            </span>
            <h2 className="mt-2 text-xl font-bold text-primary-900">
              Contract Implementation Monitoring System (CIMS)
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-muted">
              {CONTRACT_PROFILE.title}
            </p>
          </div>
          <div className="shrink-0 rounded-lg border border-border bg-background px-4 py-2.5 text-xs">
            <p className="text-muted">Tarikh SST</p>
            <p
              className={`mt-0.5 font-semibold ${
                contract?.sstDate ? "text-primary-900" : "text-warning"
              }`}
            >
              {contract?.sstDate ? String(contract.sstDate) : "Belum ditetapkan"}
            </p>
            {contract?.endDate && (
              <p className="mt-0.5 text-[11px] text-muted">
                Tamat: {String(contract.endDate)}
              </p>
            )}
          </div>
        </div>
      </section>

      <section
        aria-label="KPI Kontrak Langsung"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Kemajuan Keseluruhan</p>
            <CheckCircle2 className="h-5 w-5 text-primary-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-primary-900">
            {overallProgress}%
          </p>
          <p className="mt-1 text-xs text-muted">
            Purata sama rata ({completedCount}/{totalActivities} selesai)
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Status Aktiviti</p>
            <ListChecks className="h-5 w-5 text-primary-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-text">
            {inProgressCount} berjalan
          </p>
          <p className="mt-1 text-xs text-muted">
            {reviewCount} semakan · {overdueCount} lewat
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Insiden Terbuka</p>
            <AlertTriangle
              className={`h-5 w-5 ${
                openIncidents > 0 ? "text-danger" : "text-success"
              }`}
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-2xl font-bold text-text">{openIncidents}</p>
          <p className="mt-1 text-xs text-muted">
            Planned / Unplanned Downtime aktif
          </p>
        </div>

        <div className="rounded-xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">Pelan PM Direkod</p>
            <Wrench className="h-5 w-5 text-primary-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-text">{pmCount}</p>
          <p className="mt-1 text-xs text-muted">
            Rangkaian (18.1) &amp; Pusat Data (18.2)
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/gantt"
          className="group rounded-xl border border-border bg-surface p-5 shadow-xs transition-colors hover:border-primary-600"
        >
          <div className="flex items-center justify-between">
            <GanttChartSquare className="h-5 w-5 text-primary-700" aria-hidden="true" />
            <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-700" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-primary-900">
            Gantt Chart 36 Bulan
          </h3>
          <p className="mt-1 text-xs text-muted">
            Lihat garis masa baseline dan status terkini semua aktiviti.
          </p>
        </Link>

        <Link
          href="/activities"
          className="group rounded-xl border border-border bg-surface p-5 shadow-xs transition-colors hover:border-primary-600"
        >
          <div className="flex items-center justify-between">
            <ListChecks className="h-5 w-5 text-primary-700" aria-hidden="true" />
            <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-700" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-primary-900">
            Kemas Kini Aktiviti
          </h3>
          <p className="mt-1 text-xs text-muted">
            Tapis, tugaskan PIC dan kemas kini kemajuan aktiviti Jadual 7.
          </p>
        </Link>

        <Link
          href="/contracts"
          className="group rounded-xl border border-border bg-surface p-5 shadow-xs transition-colors hover:border-primary-600"
        >
          <div className="flex items-center justify-between">
            <Calendar className="h-5 w-5 text-primary-700" aria-hidden="true" />
            <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-700" />
          </div>
          <h3 className="mt-3 text-sm font-semibold text-primary-900">
            Tetapkan Tarikh SST
          </h3>
          <p className="mt-1 text-xs text-muted">
            Urus tarikh SST dan pengiraan tempoh 36 bulan kontrak.
          </p>
        </Link>
      </section>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="h-32 animate-pulse rounded-xl border border-border bg-surface" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="h-28 animate-pulse rounded-xl border border-border bg-surface" />
            <div className="h-28 animate-pulse rounded-xl border border-border bg-surface" />
            <div className="h-28 animate-pulse rounded-xl border border-border bg-surface" />
            <div className="h-28 animate-pulse rounded-xl border border-border bg-surface" />
          </div>
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
