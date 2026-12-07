"use client";

import { useEffect, useMemo, useState } from "react";
import { Edit3, Lock, Plus, Search, Trash2, X } from "lucide-react";
import { StatusBadge, type StatusVariant } from "@/components/shared/StatusBadge";
import {
  ACTIVITY_GROUPS,
  JADUAL_7_ACTIVITIES,
  RECURRENCE_LABELS,
  type RecurrenceType,
} from "@/lib/data/jadual7";

interface LiveActivity {
  itemNumber: string;
  groupCode: string;
  titleOriginal: string;
  titleDisplay?: string;
  frequencyOriginal: string;
  durationOriginal: string;
  recurrenceType: RecurrenceType;
  sourcePage: number;
  isMandatoryBaseline?: boolean;
  baselineMonths: number[];
  status: Exclude<StatusVariant, "unconfigured">;
  progressPercent: number;
  picName: string;
  notes: string;
}

const ALL_MONTHS = Array.from({ length: 36 }, (_, i) => i + 1);

export function ActivitiesTable() {
  const [activities, setActivities] = useState<LiveActivity[]>(() =>
    JADUAL_7_ACTIVITIES.map((a) => ({
      ...a,
      status: "not_started",
      progressPercent: 0,
      picName: "",
      notes: "",
    }))
  );
  const [search, setSearch] = useState("");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [recurrenceFilter, setRecurrenceFilter] = useState<string>("all");

  // Edit modal state
  const [editing, setEditing] = useState<LiveActivity | null>(null);
  const [formTitleDisplay, setFormTitleDisplay] = useState("");
  const [formFrequency, setFormFrequency] = useState("");
  const [formDuration, setFormDuration] = useState("");
  const [formRecurrence, setFormRecurrence] = useState<RecurrenceType>("once");
  const [formMonths, setFormMonths] = useState<number[]>([]);
  const [formStatus, setFormStatus] =
    useState<LiveActivity["status"]>("not_started");
  const [formProgress, setFormProgress] = useState(0);
  const [formPic, setFormPic] = useState("");
  const [formNotes, setFormNotes] = useState("");
  const [formReason, setFormReason] = useState("");

  // Create modal state
  const [creating, setCreating] = useState(false);
  const [newItemNumber, setNewItemNumber] = useState("");
  const [newGroupCode, setNewGroupCode] = useState("A");
  const [newTitle, setNewTitle] = useState("");
  const [newFrequency, setNewFrequency] = useState("Bila perlu");
  const [newDuration, setNewDuration] = useState("2 minggu");
  const [newRecurrence, setNewRecurrence] = useState<RecurrenceType>("once");
  const [newMonths, setNewMonths] = useState<number[]>([1]);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/activities")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.activities) && data.activities.length > 0) {
          setActivities(data.activities);
        }
      })
      .catch(() => {});
  }, []);

  const groupMap = useMemo(
    () => new Map(ACTIVITY_GROUPS.map((g) => [g.code, g.title])),
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activities.filter((item) => {
      if (groupFilter !== "all" && item.groupCode !== groupFilter) return false;
      if (recurrenceFilter !== "all" && item.recurrenceType !== recurrenceFilter)
        return false;
      if (!q) return true;
      return (
        item.itemNumber.toLowerCase().includes(q) ||
        item.titleOriginal.toLowerCase().includes(q) ||
        (item.titleDisplay ?? "").toLowerCase().includes(q) ||
        item.frequencyOriginal.toLowerCase().includes(q) ||
        item.durationOriginal.toLowerCase().includes(q) ||
        (item.picName ?? "").toLowerCase().includes(q)
      );
    });
  }, [activities, search, groupFilter, recurrenceFilter]);

  const toggleMonthInList = (list: number[], m: number) =>
    list.includes(m) ? list.filter((x) => x !== m) : [...list, m].sort((a, b) => a - b);

  const openEdit = (item: LiveActivity) => {
    setEditing(item);
    setFormTitleDisplay(item.titleDisplay ?? item.titleOriginal);
    setFormFrequency(item.frequencyOriginal);
    setFormDuration(item.durationOriginal);
    setFormRecurrence(item.recurrenceType);
    setFormMonths(item.baselineMonths ?? []);
    setFormStatus(item.status ?? "not_started");
    setFormProgress(item.progressPercent ?? 0);
    setFormPic(item.picName ?? "");
    setFormNotes(item.notes ?? "");
    setFormReason("");
    setErrorMsg(null);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setErrorMsg(null);

    try {
      const res = await fetch(
        `/api/activities/${encodeURIComponent(editing.itemNumber)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            titleDisplay: formTitleDisplay,
            frequencyOriginal: formFrequency,
            durationOriginal: formDuration,
            recurrenceType: formRecurrence,
            baselineMonths: formMonths,
            status: formStatus,
            progressPercent: Number(formProgress),
            picName: formPic,
            notes: formNotes,
            changeReason: formReason || undefined,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Gagal mengemas kini aktiviti");
        return;
      }
      setActivities((prev) =>
        prev.map((a) =>
          a.itemNumber === editing.itemNumber ? { ...a, ...data.activity } : a
        )
      );
      setEditing(null);
    } catch {
      setErrorMsg("Ralat rangkaian pelayan");
    } finally {
      setSaving(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemNumber: newItemNumber,
          groupCode: newGroupCode,
          titleOriginal: newTitle,
          frequencyOriginal: newFrequency,
          durationOriginal: newDuration,
          recurrenceType: newRecurrence,
          baselineMonths: newMonths,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error ?? "Gagal menambah aktiviti");
        return;
      }
      setActivities((prev) => [...prev, data.activity]);
      setCreating(false);
      setNewItemNumber("");
      setNewTitle("");
    } catch {
      setErrorMsg("Ralat rangkaian pelayan");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCustom = async (itemNumber: string) => {
    setErrorMsg(null);
    const res = await fetch(
      `/api/activities/${encodeURIComponent(itemNumber)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error ?? "Gagal memadam aktiviti");
      return;
    }
    setActivities((prev) => prev.filter((a) => a.itemNumber !== itemNumber));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari no. item, tajuk aktiviti, PIC, kekerapan atau tempoh..."
            aria-label="Cari aktiviti Jadual 7"
            className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm text-text placeholder:text-muted focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          aria-label="Tapis mengikut kumpulan aktiviti"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-text"
        >
          <option value="all">Semua Kumpulan (A–H)</option>
          {ACTIVITY_GROUPS.map((g) => (
            <option key={g.code} value={g.code}>
              {g.code}. {g.title}
            </option>
          ))}
        </select>

        <select
          value={recurrenceFilter}
          onChange={(e) => setRecurrenceFilter(e.target.value)}
          aria-label="Tapis mengikut jenis kekerapan"
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-text"
        >
          <option value="all">Semua Jenis Recurrence</option>
          {(Object.keys(RECURRENCE_LABELS) as RecurrenceType[]).map((key) => (
            <option key={key} value={key}>
              {RECURRENCE_LABELS[key]}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            setCreating(true);
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Aktiviti</span>
        </button>
      </div>

      {errorMsg && !editing && !creating && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-danger">
          {errorMsg}
        </p>
      )}

      <div className="flex items-center justify-between px-1 text-xs text-muted">
        <p>
          Memaparkan <span className="font-semibold text-text">{filtered.length}</span>{" "}
          daripada <span className="font-semibold text-text">{activities.length}</span>{" "}
          aktiviti.
        </p>
        <p className="inline-flex items-center gap-1">
          <Lock className="h-3.5 w-3.5 text-primary-700" aria-hidden="true" />
          Wording asal Jadual 7 dikekalkan sebagai rujukan
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
        <table className="min-w-full divide-y divide-border text-left text-sm">
          <thead className="bg-background text-xs font-semibold uppercase tracking-wide text-muted">
            <tr>
              <th scope="col" className="px-4 py-3">Bil.</th>
              <th scope="col" className="px-4 py-3">Aktiviti</th>
              <th scope="col" className="px-4 py-3">Kekerapan &amp; Tempoh</th>
              <th scope="col" className="px-4 py-3">PIC</th>
              <th scope="col" className="px-4 py-3">Kemajuan</th>
              <th scope="col" className="px-4 py-3">Status</th>
              <th scope="col" className="px-4 py-3 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((item) => {
              const displayTitle = item.titleDisplay || item.titleOriginal;
              return (
                <tr key={item.itemNumber} className="hover:bg-background/60">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-primary-900">
                    {item.itemNumber}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-text">{displayTitle}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {item.groupCode}. {groupMap.get(item.groupCode)} ·{" "}
                      {item.isMandatoryBaseline === false
                        ? "Tambahan"
                        : `Hal. ${item.sourcePage}`}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-text">
                    <p>{item.frequencyOriginal}</p>
                    <p className="text-muted">{item.durationOriginal}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-text">
                    {item.picName || <span className="text-muted">Belum ditugaskan</span>}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-primary-900">
                    {item.progressPercent ?? 0}%
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge variant={item.status ?? "not_started"} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-primary-900 hover:border-primary-600 hover:bg-primary-100/40"
                      >
                        <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      {item.isMandatoryBaseline === false && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.itemNumber)}
                          aria-label={`Padam aktiviti ${item.itemNumber}`}
                          className="inline-flex items-center rounded-lg border border-red-200 bg-red-50 p-1.5 text-danger hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Edit Activity Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
              <div>
                <span className="font-mono text-xs font-semibold text-primary-700">
                  Item {editing.itemNumber}
                </span>
                <p className="mt-0.5 text-xs text-muted">
                  Asal: {editing.titleOriginal}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Tutup modal"
                className="rounded-lg p-1 text-muted hover:bg-background"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-text">
                  Tajuk Paparan Aktiviti
                </label>
                <input
                  type="text"
                  required
                  value={formTitleDisplay}
                  onChange={(e) => setFormTitleDisplay(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block font-semibold text-text">Kekerapan</label>
                  <input
                    type="text"
                    required
                    value={formFrequency}
                    onChange={(e) => setFormFrequency(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">Tempoh</label>
                  <input
                    type="text"
                    required
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">Jenis Recurrence</label>
                  <select
                    value={formRecurrence}
                    onChange={(e) =>
                      setFormRecurrence(e.target.value as RecurrenceType)
                    }
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  >
                    {(Object.keys(RECURRENCE_LABELS) as RecurrenceType[]).map(
                      (k) => (
                        <option key={k} value={k}>
                          {RECURRENCE_LABELS[k]}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block font-semibold text-text">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) =>
                      setFormStatus(e.target.value as LiveActivity["status"])
                    }
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  >
                    <option value="not_started">Belum Mula</option>
                    <option value="in_progress">Sedang Berjalan</option>
                    <option value="under_review">Dalam Semakan</option>
                    <option value="completed">Selesai (Kelulusan ICT/Admin)</option>
                    <option value="overdue">Lewat</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-text">Kemajuan (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={formProgress}
                    onChange={(e) => setFormProgress(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">PIC</label>
                  <input
                    type="text"
                    value={formPic}
                    onChange={(e) => setFormPic(e.target.value)}
                    placeholder="Nama PIC"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-text">
                  Bulan Jadual Gantt (Klik untuk pilih Bulan 1–36)
                </label>
                <div className="mt-1.5 grid grid-cols-9 gap-1 sm:grid-cols-12">
                  {ALL_MONTHS.map((m) => {
                    const active = formMonths.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setFormMonths((prev) => toggleMonthInList(prev, m))
                        }
                        className={`rounded py-1 text-[11px] font-semibold transition-colors ${
                          active
                            ? "bg-primary-700 text-white"
                            : "border border-border bg-background text-muted hover:border-primary-600"
                        }`}
                      >
                        B{m}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-text">
                    Catatan Pelaksanaan
                  </label>
                  <textarea
                    rows={2}
                    value={formNotes}
                    onChange={(e) => setFormNotes(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">
                    Sebab Perubahan (Untuk Audit Log)
                  </label>
                  <textarea
                    rows={2}
                    value={formReason}
                    onChange={(e) => setFormReason(e.target.value)}
                    placeholder="Contoh: Keputusan Mesyuarat Pemantauan Bil. 2"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-danger">
                  {errorMsg}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-border px-4 py-2 font-medium text-text hover:bg-background"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-primary-700 px-4 py-2 font-semibold text-white hover:bg-primary-900 disabled:opacity-60"
                >
                  {saving ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create New Activity Modal */}
      {creating && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setCreating(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-sm font-bold text-primary-900">
                Tambah Aktiviti Baharu
              </h3>
              <button
                type="button"
                onClick={() => setCreating(false)}
                aria-label="Tutup modal"
                className="rounded-lg p-1 text-muted hover:bg-background"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-text">No. Item</label>
                  <input
                    type="text"
                    required
                    value={newItemNumber}
                    onChange={(e) => setNewItemNumber(e.target.value)}
                    placeholder="Contoh: 21.1"
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">Kumpulan</label>
                  <select
                    value={newGroupCode}
                    onChange={(e) => setNewGroupCode(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  >
                    {ACTIVITY_GROUPS.map((g) => (
                      <option key={g.code} value={g.code}>
                        {g.code}. {g.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-text">Tajuk Aktiviti</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block font-semibold text-text">Kekerapan</label>
                  <input
                    type="text"
                    required
                    value={newFrequency}
                    onChange={(e) => setNewFrequency(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">Tempoh</label>
                  <input
                    type="text"
                    required
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-text">Recurrence</label>
                  <select
                    value={newRecurrence}
                    onChange={(e) =>
                      setNewRecurrence(e.target.value as RecurrenceType)
                    }
                    className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-text"
                  >
                    {(Object.keys(RECURRENCE_LABELS) as RecurrenceType[]).map(
                      (k) => (
                        <option key={k} value={k}>
                          {RECURRENCE_LABELS[k]}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-text">
                  Bulan Jadual (1–36)
                </label>
                <div className="mt-1.5 grid grid-cols-9 gap-1 sm:grid-cols-12">
                  {ALL_MONTHS.map((m) => {
                    const active = newMonths.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setNewMonths((prev) => toggleMonthInList(prev, m))
                        }
                        className={`rounded py-1 text-[11px] font-semibold ${
                          active
                            ? "bg-primary-700 text-white"
                            : "border border-border bg-background text-muted"
                        }`}
                      >
                        B{m}
                      </button>
                    );
                  })}
                </div>
              </div>

              {errorMsg && (
                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-danger">
                  {errorMsg}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreating(false)}
                  className="rounded-lg border border-border px-4 py-2"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-primary-700 px-4 py-2 font-semibold text-white"
                >
                  {saving ? "Menambah..." : "Tambah Aktiviti"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
