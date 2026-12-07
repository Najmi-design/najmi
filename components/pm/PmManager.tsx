"use client";

import { useEffect, useState } from "react";
import { Plus, Wrench } from "lucide-react";

interface PmRecord {
  _id: string;
  activityItemNumber: "18.1" | "18.2";
  scopeTitle: string;
  cycleLabel: string;
  plannedStart: string;
  plannedEnd: string;
  status: "Dijadualkan" | "Sedang Berjalan" | "Dalam Semakan" | "Selesai";
  technicianName: string;
  findings: string;
  recommendations: string;
}

export function PmManager() {
  const [plans, setPlans] = useState<PmRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [activityItemNumber, setActivityItemNumber] = useState<"18.1" | "18.2">("18.1");
  const [cycleLabel, setCycleLabel] = useState("Kitaran 1 (Bulan 6)");
  const [plannedStart, setPlannedStart] = useState("");
  const [plannedEnd, setPlannedEnd] = useState("");
  const [technicianName, setTechnicianName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/pm")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.pmPlans)) setPlans(data.pmPlans);
      })
      .catch(() => {});
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/pm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activityItemNumber,
          cycleLabel,
          plannedStart,
          plannedEnd,
          technicianName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal mencipta pelan PM");
        return;
      }
      setPlans((prev) => [data.pmPlan, ...prev]);
      setShowForm(false);
      setTechnicianName("");
    } catch {
      setError("Ralat sambungan pelayan");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    status: PmRecord["status"]
  ) => {
    setError(null);
    const res = await fetch(`/api/pm/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Gagal mengemas kini status PM");
      return;
    }
    setPlans((prev) => prev.map((p) => (p._id === id ? data.pmPlan : p)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Jumlah pelan PM: <span className="font-semibold text-text">{plans.length}</span>
        </p>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Pelan PM</span>
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="grid gap-3 rounded-xl border border-border bg-surface p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-5"
        >
          <div>
            <label className="block text-xs font-semibold text-text">Skop PM</label>
            <select
              value={activityItemNumber}
              onChange={(e) =>
                setActivityItemNumber(e.target.value as "18.1" | "18.2")
              }
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            >
              <option value="18.1">18.1 Rangkaian</option>
              <option value="18.2">18.2 Pusat Data</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Kitaran</label>
            <input
              type="text"
              required
              value={cycleLabel}
              onChange={(e) => setCycleLabel(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Tarikh Mula</label>
            <input
              type="date"
              required
              value={plannedStart}
              onChange={(e) => setPlannedStart(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Tarikh Tamat</label>
            <input
              type="date"
              required
              value={plannedEnd}
              onChange={(e) => setPlannedEnd(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Juruteknik / PIC</label>
            <input
              type="text"
              required
              value={technicianName}
              onChange={(e) => setTechnicianName(e.target.value)}
              placeholder="Nama PIC"
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 sm:col-span-2 lg:col-span-5">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-primary-700 px-4 py-1.5 text-xs font-semibold text-white"
            >
              {saving ? "Menyimpan..." : "Simpan Pelan PM"}
            </button>
          </div>
        </form>
      )}

      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
          <Wrench className="h-8 w-8 text-primary-700" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-text">
            Belum ada pelan PM direkodkan
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
          <table className="min-w-full divide-y divide-border text-left text-xs">
            <thead className="bg-background font-semibold uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Kitaran &amp; Skop</th>
                <th className="px-4 py-3">Tarikh Rancang</th>
                <th className="px-4 py-3">PIC</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {plans.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3 font-mono font-semibold text-primary-900">
                    {p.activityItemNumber}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-text">{p.cycleLabel}</p>
                    <p className="text-muted">{p.scopeTitle}</p>
                  </td>
                  <td className="px-4 py-3 text-text">
                    {p.plannedStart} → {p.plannedEnd}
                  </td>
                  <td className="px-4 py-3 text-text">{p.technicianName}</td>
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) =>
                        handleStatusChange(
                          p._id,
                          e.target.value as PmRecord["status"]
                        )
                      }
                      aria-label={`Status PM ${p.cycleLabel}`}
                      className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-text"
                    >
                      <option value="Dijadualkan">Dijadualkan</option>
                      <option value="Sedang Berjalan">Sedang Berjalan</option>
                      <option value="Dalam Semakan">Dalam Semakan</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
