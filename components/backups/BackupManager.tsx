"use client";

import { useEffect, useState } from "react";
import { HardDrive, Plus } from "lucide-react";

interface BackupRecord {
  _id: string;
  activityItemNumber: "15.1" | "15.2" | "16.1";
  backupType: "onsite" | "offsite" | "restore_test";
  periodLabel: string;
  backupDate: string;
  result: "success" | "partial" | "failed";
  verificationResult: string;
  recordedBy: string;
}

export function BackupManager() {
  const [logs, setLogs] = useState<BackupRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [activityItemNumber, setActivityItemNumber] = useState<
    "15.1" | "15.2" | "16.1"
  >("15.1");
  const [backupType, setBackupType] = useState<
    "onsite" | "offsite" | "restore_test"
  >("onsite");
  const [periodLabel, setPeriodLabel] = useState("Disember 2026");
  const [backupDate, setBackupDate] = useState("");
  const [result, setResult] = useState<"success" | "partial" | "failed">(
    "success"
  );
  const [verificationResult, setVerificationResult] = useState("Disahkan");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/backups")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.backupLogs)) setLogs(data.backupLogs);
      })
      .catch(() => {});
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/backups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        activityItemNumber,
        backupType,
        periodLabel,
        backupDate,
        result,
        verificationResult,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Gagal merekodkan log backup");
      return;
    }
    setLogs((prev) => [data.backupLog, ...prev]);
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Jumlah log direkodkan: <span className="font-semibold text-text">{logs.length}</span>
        </p>
        <button
          type="button"
          onClick={() => {
            if (!showForm && !backupDate) {
              setBackupDate(new Date().toISOString().slice(0, 10));
            }
            setShowForm((v) => !v);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Rekod Log Backup / Restore</span>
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
          className="grid gap-3 rounded-xl border border-border bg-surface p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3"
        >
          <div>
            <label className="block text-xs font-semibold text-text">Aktiviti</label>
            <select
              value={activityItemNumber}
              onChange={(e) => {
                const v = e.target.value as "15.1" | "15.2" | "16.1";
                setActivityItemNumber(v);
                setBackupType(
                  v === "15.1"
                    ? "onsite"
                    : v === "15.2"
                      ? "restore_test"
                      : "offsite"
                );
              }}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            >
              <option value="15.1">15.1 Backup Onsite</option>
              <option value="15.2">15.2 Ujian Restoration</option>
              <option value="16.1">16.1 Backup Bulanan Offsite</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Tempoh / Label</label>
            <input
              type="text"
              required
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Tarikh</label>
            <input
              type="date"
              required
              value={backupDate}
              onChange={(e) => setBackupDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Keputusan</label>
            <select
              value={result}
              onChange={(e) =>
                setResult(e.target.value as "success" | "partial" | "failed")
              }
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            >
              <option value="success">Berjaya (Success)</option>
              <option value="partial">Separa (Partial)</option>
              <option value="failed">Gagal (Failed)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Pengesahan</label>
            <input
              type="text"
              required
              value={verificationResult}
              onChange={(e) => setVerificationResult(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div className="flex items-end justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-border px-3 py-2 text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Simpan Log
            </button>
          </div>
        </form>
      )}

      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
          <HardDrive className="h-8 w-8 text-primary-700" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-text">
            Belum ada log backup atau ujian restore direkodkan
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
          <table className="min-w-full divide-y divide-border text-left text-xs">
            <thead className="bg-background font-semibold uppercase text-muted">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Tempoh</th>
                <th className="px-4 py-3">Tarikh</th>
                <th className="px-4 py-3">Keputusan</th>
                <th className="px-4 py-3">Direkod Oleh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {logs.map((l) => (
                <tr key={l._id}>
                  <td className="px-4 py-3 font-mono font-semibold text-primary-900">
                    {l.activityItemNumber}
                  </td>
                  <td className="px-4 py-3 uppercase text-text">{l.backupType}</td>
                  <td className="px-4 py-3 text-text">{l.periodLabel}</td>
                  <td className="px-4 py-3 text-text">{l.backupDate}</td>
                  <td className="px-4 py-3 font-semibold text-text">{l.result}</td>
                  <td className="px-4 py-3 text-muted">{l.recordedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
