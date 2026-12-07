"use client";

import { useEffect, useState } from "react";
import { History } from "lucide-react";

interface AuditRecord {
  _id: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  createdAt: string;
}

export function AuditViewer() {
  const [logs, setLogs] = useState<AuditRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/audit")
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Log masuk diperlukan untuk melihat Audit Trail");
          return;
        }
        if (Array.isArray(data.logs)) setLogs(data.logs);
      })
      .catch(() => setError("Gagal memuatkan log audit"));
  }, []);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
        <History className="h-8 w-8 text-primary-700" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-text">{error}</p>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
        <History className="h-8 w-8 text-primary-700" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-text">
          Tiada rekod audit lagi
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
      <table className="min-w-full divide-y divide-border text-left text-xs">
        <thead className="bg-background font-semibold uppercase text-muted">
          <tr>
            <th className="px-4 py-3">Masa</th>
            <th className="px-4 py-3">Pengguna</th>
            <th className="px-4 py-3">Tindakan</th>
            <th className="px-4 py-3">Entiti</th>
            <th className="px-4 py-3">Ringkasan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {logs.map((log) => (
            <tr key={log._id}>
              <td className="whitespace-nowrap px-4 py-3 text-muted">
                {new Date(log.createdAt).toLocaleString("ms-MY")}
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-text">{log.actorEmail}</p>
                <p className="text-[11px] text-muted">{log.actorRole}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-primary-900">
                {log.action}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-text">
                {log.entityType} ({log.entityId})
              </td>
              <td className="px-4 py-3 text-text">{log.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
