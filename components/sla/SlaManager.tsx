"use client";

import { useEffect, useState } from "react";
import { Gauge, Settings2, X } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";

interface SlaDef {
  _id: string;
  metricName: string;
  unit: string;
  targetValue: string;
  measurementPeriod: string;
  status: "unconfigured" | "configured";
}

export function SlaManager() {
  const [definitions, setDefinitions] = useState<SlaDef[]>([]);
  const [editing, setEditing] = useState<SlaDef | null>(null);
  const [unit, setUnit] = useState("%");
  const [targetValue, setTargetValue] = useState("");
  const [measurementPeriod, setMeasurementPeriod] = useState("Bulanan");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/sla")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.definitions)) setDefinitions(data.definitions);
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError(null);
    const res = await fetch("/api/sla", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing._id,
        unit,
        targetValue,
        measurementPeriod,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Gagal mengemas kini SLA");
      return;
    }
    setDefinitions((prev) =>
      prev.map((d) => (d._id === editing._id ? data.definition : d))
    );
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {definitions.map((item) => (
          <div
            key={item._id}
            className="flex flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Gauge className="h-4 w-4 text-primary-700" aria-hidden="true" />
                <StatusBadge
                  variant={
                    item.status === "configured" ? "completed" : "unconfigured"
                  }
                  customLabel={
                    item.status === "configured"
                      ? "Dikonfigurasi"
                      : "Belum Dikonfigurasi"
                  }
                />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-text">
                {item.metricName}
              </h3>
              <p className="mt-1 text-xs text-muted">
                Sasaran:{" "}
                <span className="font-semibold text-text">
                  {item.status === "configured"
                    ? `${item.targetValue} ${item.unit} (${item.measurementPeriod})`
                    : "Belum dikonfigurasi"}
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditing(item);
                setUnit(item.unit || "%");
                setTargetValue(item.targetValue || "");
                setMeasurementPeriod(item.measurementPeriod || "Bulanan");
                setError(null);
              }}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary-900 hover:border-primary-600"
            >
              <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Konfigurasi Sasaran</span>
            </button>
          </div>
        ))}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-primary-900">
                Konfigurasi SLA: {editing.metricName}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Tutup modal"
                className="rounded p-1 text-muted hover:bg-background"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-text">
                  Nilai Sasaran Rasmi
                </label>
                <input
                  type="text"
                  required
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                  placeholder="Contoh: 99.5"
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                />
              </div>
              <div>
                <label className="block font-semibold text-text">Unit</label>
                <input
                  type="text"
                  required
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                />
              </div>
              <div>
                <label className="block font-semibold text-text">
                  Tempoh Pengukuran
                </label>
                <input
                  type="text"
                  required
                  value={measurementPeriod}
                  onChange={(e) => setMeasurementPeriod(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-danger">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-border px-3 py-1.5"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary-700 px-4 py-1.5 font-semibold text-white"
                >
                  Simpan Sasaran
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
