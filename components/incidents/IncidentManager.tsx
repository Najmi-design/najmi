"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Plus } from "lucide-react";

interface IncidentRecord {
  _id: string;
  incidentReference: string;
  incidentType: "planned" | "unplanned";
  title: string;
  affectedSystem: string;
  occurredAt: string;
  initialReportDueAt: string;
  fullReportDueAt: string;
  initialReportSubmittedAt: string | null;
  fullReportSubmittedAt: string | null;
  status: string;
  ownerName: string;
  summary: string;
}

export function IncidentManager() {
  const [incidents, setIncidents] = useState<IncidentRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [incidentType, setIncidentType] = useState<"planned" | "unplanned">(
    "unplanned"
  );
  const [title, setTitle] = useState("");
  const [affectedSystem, setAffectedSystem] = useState("HIS@KKM");
  const [occurredAt, setOccurredAt] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    fetch("/api/incidents")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.incidents)) setIncidents(data.incidents);
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/incidents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          incidentType,
          title,
          affectedSystem,
          occurredAt,
          ownerName,
          summary,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal mendaftar insiden");
        return;
      }
      setIncidents((prev) => [data.incident, ...prev]);
      setTitle("");
      setOwnerName("");
      setSummary("");
      setShowForm(false);
    } catch {
      setError("Ralat sambungan pelayan");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAction = async (
    id: string,
    action: "submit_initial" | "submit_full" | "close"
  ) => {
    setError(null);
    const res = await fetch(`/api/incidents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Gagal mengemas kini insiden");
      return;
    }
    setIncidents((prev) =>
      prev.map((inc) => (inc._id === id ? data.incident : inc))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Jumlah rekod: <span className="font-semibold text-text">{incidents.length}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            if (!showForm && !occurredAt) {
              setOccurredAt(new Date().toISOString().slice(0, 16));
            }
            setShowForm((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Daftar Insiden Baharu</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-danger">
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-xl border border-border bg-surface p-5 shadow-xs"
        >
          <h3 className="text-sm font-bold text-primary-900">
            Borang Pendaftaran Insiden (5.1 &amp; 5.2)
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-text">Jenis</label>
              <select
                value={incidentType}
                onChange={(e) =>
                  setIncidentType(e.target.value as "planned" | "unplanned")
                }
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              >
                <option value="unplanned">Unplanned Downtime</option>
                <option value="planned">Planned Downtime</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-text">
                Sistem Terjejas
              </label>
              <input
                type="text"
                required
                value={affectedSystem}
                onChange={(e) => setAffectedSystem(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text">
                Tarikh &amp; Masa Berlaku
              </label>
              <input
                type="datetime-local"
                required
                value={occurredAt}
                onChange={(e) => setOccurredAt(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text">
                Incident Owner
              </label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Nama pegawai / PIC"
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-text">
              Tajuk Ringkas Insiden
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Gangguan sambungan pelayan PACS"
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-text">
              Ringkasan &amp; Tindakan Awal
            </label>
            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-primary-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary-900 disabled:opacity-60"
            >
              {submitting ? "Mendaftar..." : "Simpan Insiden"}
            </button>
          </div>
        </form>
      )}

      {incidents.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
          <AlertTriangle className="h-8 w-8 text-primary-700" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-text">
            Tiada rekod insiden didaftarkan
          </p>
          <p className="mt-1 text-xs text-muted">
            Klik &quot;Daftar Insiden Baharu&quot; apabila berlaku Planned atau Unplanned Downtime.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {incidents.map((inc) => (
            <div
              key={inc._id}
              className="rounded-xl border border-border bg-surface p-5 shadow-xs"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-primary-700">
                      {inc.incidentReference}
                    </span>
                    <span className="rounded bg-primary-100 px-2 py-0.5 text-[11px] font-medium text-primary-900">
                      {inc.incidentType === "planned"
                        ? "Planned Downtime"
                        : "Unplanned Downtime"}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-text">
                      {inc.status}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-text">{inc.title}</h4>
                  <p className="mt-1 text-xs text-muted">{inc.summary}</p>
                  <p className="mt-2 text-xs text-muted">
                    Sistem: <span className="text-text">{inc.affectedSystem}</span> ·
                    Owner: <span className="text-text">{inc.ownerName}</span> ·
                    Berlaku:{" "}
                    <span className="text-text">
                      {new Date(inc.occurredAt).toLocaleString("ms-MY")}
                    </span>
                  </p>
                </div>

                <div className="shrink-0 space-y-1.5 text-xs">
                  <p className="text-muted">
                    Tarikh Akhir Laporan Awal (+2 HK):{" "}
                    <span className="font-semibold text-text">
                      {inc.initialReportDueAt.slice(0, 10)}
                    </span>
                  </p>
                  <p className="text-muted">
                    Tarikh Akhir Laporan Lengkap (+5 HK):{" "}
                    <span className="font-semibold text-text">
                      {inc.fullReportDueAt.slice(0, 10)}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {!inc.initialReportSubmittedAt && inc.status !== "Ditutup" && (
                      <button
                        type="button"
                        onClick={() => handleAction(inc._id, "submit_initial")}
                        className="rounded-md bg-primary-700 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-primary-900"
                      >
                        Hantar Laporan Awal
                      </button>
                    )}
                    {!inc.fullReportSubmittedAt && inc.status !== "Ditutup" && (
                      <button
                        type="button"
                        onClick={() => handleAction(inc._id, "submit_full")}
                        className="rounded-md border border-primary-700 px-2.5 py-1 text-[11px] font-semibold text-primary-700 hover:bg-primary-100/40"
                      >
                        Hantar Laporan Lengkap
                      </button>
                    )}
                    {inc.status !== "Ditutup" && (
                      <button
                        type="button"
                        onClick={() => handleAction(inc._id, "close")}
                        className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-[11px] font-medium text-text hover:bg-background"
                      >
                        <CheckCircle2 className="h-3 w-3 text-success" />
                        Tutup
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
