"use client";

import { useEffect, useState } from "react";
import { Building2, Calendar, FileCheck2, Lock, MapPin, Save } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  ACTIVITY_GROUPS,
  CONTRACT_PROFILE,
  JADUAL_7_ACTIVITIES,
} from "@/lib/data/jadual7";

interface ContractData {
  contractNumber: string;
  title: string;
  client: string;
  contractor: string;
  location: string;
  durationMonths: number;
  sstDate: string | null;
  startDate: string | null;
  endDate: string | null;
  endDateRule: "inclusive" | "exclusive";
  status: "Belum Mula" | "Aktif" | "Ditangguhkan" | "Tamat";
  timezone: string;
  notes: string;
}

export function ContractManager() {
  const [contract, setContract] = useState<ContractData | null>(null);
  const [sstDate, setSstDate] = useState("");
  const [endDateRule, setEndDateRule] = useState<"inclusive" | "exclusive">(
    "exclusive"
  );
  const [status, setStatus] = useState<ContractData["status"]>("Belum Mula");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/contracts")
      .then((res) => res.json())
      .then((data) => {
        if (data.contract) {
          setContract(data.contract);
          setSstDate(data.contract.sstDate ?? "");
          setEndDateRule(data.contract.endDateRule ?? "exclusive");
          setStatus(data.contract.status ?? "Belum Mula");
          setNotes(data.contract.notes ?? "");
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/contracts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sstDate: sstDate.trim() ? sstDate.trim() : null,
          endDateRule,
          status,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({
          type: "err",
          text: data.error ?? "Gagal menyimpan profil kontrak",
        });
        return;
      }
      setContract(data.contract);
      setMessage({
        type: "ok",
        text: "Profil kontrak & tarikh SST berjaya disimpan ke MongoDB Atlas.",
      });
    } catch {
      setMessage({ type: "err", text: "Ralat rangkaian pelayan" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="space-y-5 rounded-xl border border-border bg-surface p-6 shadow-xs lg:col-span-2">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-base font-semibold text-primary-900">
            Butiran Perjanjian
          </h3>
          <span className="rounded-md bg-primary-100 px-2.5 py-1 text-xs font-semibold text-primary-900">
            {CONTRACT_PROFILE.contractNumber}
          </span>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium text-muted">Tajuk Kontrak</dt>
            <dd className="mt-1 text-sm font-medium leading-relaxed text-text">
              {CONTRACT_PROFILE.title}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Klien / Agensi</dt>
            <dd className="mt-1 flex items-start gap-2 text-sm text-text">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
              <span>{CONTRACT_PROFILE.client}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Syarikat Kontraktor</dt>
            <dd className="mt-1 flex items-start gap-2 text-sm text-text">
              <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
              <span>{CONTRACT_PROFILE.contractor}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Lokasi Pelaksanaan</dt>
            <dd className="mt-1 flex items-start gap-2 text-sm text-text">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-700" />
              <span>{CONTRACT_PROFILE.location}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted">Tempoh Kontrak</dt>
            <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-text">
              <Calendar className="h-4 w-4 text-primary-700" />
              <span>{CONTRACT_PROFILE.durationMonths} bulan</span>
            </dd>
          </div>
        </dl>

        <div className="border-t border-border pt-4">
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-muted">Tarikh SST</p>
              <p className="mt-1 text-sm font-semibold text-primary-900">
                {contract?.sstDate ?? "Belum ditetapkan"}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-muted">Tarikh Mula</p>
              <p className="mt-1 text-sm font-semibold text-text">
                {contract?.startDate ?? "Menunggu SST"}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-muted">Tarikh Tamat (36 Bulan)</p>
              <p className="mt-1 text-sm font-semibold text-text">
                {contract?.endDate ?? "Menunggu SST"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border border-border bg-surface p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-base font-semibold text-primary-900">
            Kemas Kini Tarikh SST
          </h3>
          <StatusBadge
            variant={contract?.sstDate ? "in_progress" : "unconfigured"}
            customLabel={contract?.status ?? "Belum Mula"}
          />
        </div>

        <form onSubmit={handleSave} className="space-y-3 text-sm">
          <div>
            <label htmlFor="sst-date" className="block text-xs font-semibold text-text">
              Tarikh Surat Setuju Terima (SST)
            </label>
            <input
              id="sst-date"
              type="date"
              value={sstDate}
              onChange={(e) => setSstDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text focus:border-primary-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="end-rule" className="block text-xs font-semibold text-text">
              Kaedah Kiraan Tarikh Tamat
            </label>
            <select
              id="end-rule"
              value={endDateRule}
              onChange={(e) =>
                setEndDateRule(e.target.value as "inclusive" | "exclusive")
              }
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text"
            >
              <option value="exclusive">SST + 36 Bulan (Eksklusif)</option>
              <option value="inclusive">SST + 36 Bulan - 1 Hari (Inklusif)</option>
            </select>
          </div>

          <div>
            <label htmlFor="contract-status" className="block text-xs font-semibold text-text">
              Status Kontrak
            </label>
            <select
              id="contract-status"
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as ContractData["status"])
              }
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text"
            >
              <option value="Belum Mula">Belum Mula</option>
              <option value="Aktif">Aktif</option>
              <option value="Ditangguhkan">Ditangguhkan</option>
              <option value="Tamat">Tamat</option>
            </select>
          </div>

          <div>
            <label htmlFor="contract-notes" className="block text-xs font-semibold text-text">
              Catatan
            </label>
            <textarea
              id="contract-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Rujukan mesyuarat atau pindaan kontrak..."
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-text"
            />
          </div>

          {message && (
            <p
              className={`rounded-lg px-3 py-2 text-xs font-medium ${
                message.type === "ok"
                  ? "bg-emerald-50 text-success border border-emerald-200"
                  : "bg-red-50 text-danger border border-red-200"
              }`}
            >
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-700 px-4 py-2 text-xs font-semibold text-white hover:bg-primary-900 disabled:opacity-60"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? "Menyimpan..." : "Simpan Profil Kontrak"}</span>
          </button>
        </form>

        <div className="rounded-lg border border-border bg-background p-3 text-xs text-muted">
          <p className="flex items-center gap-1.5 font-semibold text-text">
            <Lock className="h-3.5 w-3.5 text-primary-700" aria-hidden="true" />
            {ACTIVITY_GROUPS.length} Kumpulan · {JADUAL_7_ACTIVITIES.length} Aktiviti
          </p>
          <p className="mt-1">
            Hanya Admin Hospital / SysAdmin boleh mengubah tarikh SST. Semua
            perubahan direkodkan dalam Audit Trail.
          </p>
        </div>
      </section>
    </div>
  );
}
