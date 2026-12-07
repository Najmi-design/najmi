"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Info, MinusCircle, X } from "lucide-react";
import { StatusBadge, type StatusVariant } from "@/components/shared/StatusBadge";
import {
  ACTIVITY_GROUPS,
  JADUAL_7_ACTIVITIES,
  RECURRENCE_LABELS,
  type BaselineActivity,
  type RecurrenceType,
} from "@/lib/data/jadual7";

type ZoomLevel = 36 | 12 | 6;
type ActivityStatus = Exclude<StatusVariant, "unconfigured">;

interface LiveGanttActivity extends BaselineActivity {
  status: ActivityStatus;
  progressPercent: number;
  picName: string;
}

const BAR_COLORS: Record<ActivityStatus, string> = {
  not_started: "bg-primary-600",
  in_progress: "bg-primary-900",
  under_review: "bg-indigo-600",
  completed: "bg-success",
  overdue: "bg-danger",
};

export function GanttChart36() {
  const [activities, setActivities] = useState<LiveGanttActivity[]>(() =>
    JADUAL_7_ACTIVITIES.map((a) => ({
      ...a,
      status: "not_started",
      progressPercent: 0,
      picName: "",
    }))
  );
  const [zoom, setZoom] = useState<ZoomLevel>(36);
  const [windowStart, setWindowStart] = useState(1);
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [recurrenceFilter, setRecurrenceFilter] = useState<string>("all");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [selectedActivity, setSelectedActivity] =
    useState<LiveGanttActivity | null>(null);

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

  const visibleMonths = useMemo(() => {
    const start = Math.min(windowStart, 36 - zoom + 1);
    return Array.from({ length: zoom }, (_, i) => start + i);
  }, [zoom, windowStart]);

  const groupedActivities = useMemo(() => {
    return ACTIVITY_GROUPS.filter(
      (g) => groupFilter === "all" || g.code === groupFilter
    )
      .map((group) => ({
        group,
        items: activities.filter((a) => {
          if (a.groupCode !== group.code) return false;
          if (recurrenceFilter !== "all" && a.recurrenceType !== recurrenceFilter)
            return false;
          return true;
        }),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [activities, groupFilter, recurrenceFilter]);

  const toggleGroup = (code: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-muted">
            Paparan Zoom:
          </span>
          {([36, 12, 6] as ZoomLevel[]).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => {
                setZoom(level);
                if (windowStart > 36 - level + 1) {
                  setWindowStart(36 - level + 1);
                }
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                zoom === level
                  ? "bg-primary-700 text-white"
                  : "border border-border bg-background text-text hover:bg-primary-100/50"
              }`}
            >
              {level} Bulan
            </button>
          ))}

          {zoom < 36 && (
            <div className="flex items-center gap-1.5 pl-2">
              <label htmlFor="gantt-start-month" className="text-xs text-muted">
                Mula:
              </label>
              <select
                id="gantt-start-month"
                value={windowStart}
                onChange={(e) => setWindowStart(Number(e.target.value))}
                className="rounded-lg border border-border bg-background px-2 py-1 text-xs text-text"
              >
                {Array.from({ length: 36 - zoom + 1 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>
                    Bulan {m}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            aria-label="Tapis kumpulan"
            className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-text"
          >
            <option value="all">Semua Kumpulan</option>
            {ACTIVITY_GROUPS.map((g) => (
              <option key={g.code} value={g.code}>
                {g.code}. {g.title}
              </option>
            ))}
          </select>

          <select
            value={recurrenceFilter}
            onChange={(e) => setRecurrenceFilter(e.target.value)}
            aria-label="Tapis recurrence"
            className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-text"
          >
            <option value="all">Semua Recurrence</option>
            {(Object.keys(RECURRENCE_LABELS) as RecurrenceType[]).map((key) => (
              <option key={key} value={key}>
                {RECURRENCE_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs text-muted shadow-xs">
        <span className="font-semibold text-text">Petunjuk:</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-5 rounded bg-primary-600" aria-hidden="true" />
          Belum Mula
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-5 rounded bg-primary-900" aria-hidden="true" />
          Sedang Berjalan
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-5 rounded bg-success" aria-hidden="true" />
          Selesai
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-5 rounded bg-danger" aria-hidden="true" />
          Lewat
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MinusCircle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          Bila Perlu
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-primary-900">
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          Status bar disegerakkan dengan MongoDB Atlas.
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
        <table className="min-w-full border-collapse text-xs">
          <thead className="sticky top-0 z-10 bg-primary-900 text-white">
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-20 min-w-[280px] border-b border-r border-white/15 bg-primary-900 px-3 py-2.5 text-left font-semibold"
              >
                Aktiviti Jadual 7
              </th>
              {visibleMonths.map((month) => (
                <th
                  key={month}
                  scope="col"
                  className="min-w-[34px] border-b border-r border-white/10 px-1 py-2.5 text-center font-medium"
                >
                  B{month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groupedActivities.map(({ group, items }) => {
              const isCollapsed = Boolean(collapsedGroups[group.code]);
              return (
                <FragmentGroup
                  key={group.code}
                  groupCode={group.code}
                  groupTitle={group.title}
                  items={items}
                  visibleMonths={visibleMonths}
                  isCollapsed={isCollapsed}
                  onToggle={() => toggleGroup(group.code)}
                  onSelect={setSelectedActivity}
                />
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedActivity && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold text-primary-700">
                  Item {selectedActivity.itemNumber} · Hal. {selectedActivity.sourcePage}
                </span>
                <h3
                  id="activity-drawer-title"
                  className="mt-1 text-base font-bold text-primary-900"
                >
                  {selectedActivity.titleOriginal}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Tutup panel aktiviti"
                className="rounded-lg p-1.5 text-muted hover:bg-background hover:text-text"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Status Semasa</span>
                <StatusBadge variant={selectedActivity.status} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Kemajuan</span>
                <span className="font-semibold text-primary-900">
                  {selectedActivity.progressPercent}%
                </span>
              </div>
              <div>
                <p className="text-xs font-medium text-muted">PIC</p>
                <p className="mt-0.5 text-text">
                  {selectedActivity.picName || "Belum ditugaskan"}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted">Kekerapan Asal</p>
                <p className="mt-0.5 text-text">{selectedActivity.frequencyOriginal}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted">Tempoh / Pencetus Asal</p>
                <p className="mt-0.5 text-text">{selectedActivity.durationOriginal}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted">Bulan Baseline</p>
                <p className="mt-1 text-xs text-text">
                  {selectedActivity.baselineMonths.length > 0
                    ? `Bulan ${selectedActivity.baselineMonths.join(", ")}`
                    : "Dijana hanya apabila peristiwa/insiden berlaku."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FragmentGroup({
  groupCode,
  groupTitle,
  items,
  visibleMonths,
  isCollapsed,
  onToggle,
  onSelect,
}: {
  groupCode: string;
  groupTitle: string;
  items: LiveGanttActivity[];
  visibleMonths: number[];
  isCollapsed: boolean;
  onToggle: () => void;
  onSelect: (activity: LiveGanttActivity) => void;
}) {
  return (
    <>
      <tr className="bg-primary-100/50">
        <td
          colSpan={visibleMonths.length + 1}
          className="border-b border-border px-3 py-2 font-semibold text-primary-900"
        >
          <button
            type="button"
            onClick={onToggle}
            className="flex w-full items-center gap-2 text-left"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" />
            )}
            <span>
              {groupCode}. {groupTitle} ({items.length})
            </span>
          </button>
        </td>
      </tr>
      {!isCollapsed &&
        items.map((item) => {
          const monthSet = new Set(item.baselineMonths);
          const barColor = BAR_COLORS[item.status] ?? "bg-primary-600";
          return (
            <tr
              key={item.itemNumber}
              className="cursor-pointer hover:bg-background/70"
              onClick={() => onSelect(item)}
            >
              <td className="sticky left-0 z-10 border-b border-r border-border bg-surface px-3 py-2 text-text">
                <span className="mr-2 font-mono text-[11px] font-semibold text-primary-700">
                  {item.itemNumber}
                </span>
                <span className="line-clamp-1">{item.titleOriginal}</span>
              </td>
              {visibleMonths.map((month) => {
                const active = monthSet.has(month);
                return (
                  <td
                    key={month}
                    className="border-b border-r border-border/60 p-1 text-center"
                  >
                    {active ? (
                      <div
                        className={`mx-auto h-4 w-full rounded ${barColor}`}
                        title={`${item.itemNumber} · Bulan ${month} (${item.progressPercent}%)`}
                      />
                    ) : item.recurrenceType === "as_needed" &&
                      month === visibleMonths[0] ? (
                      <span className="text-[10px] text-muted" title="Bila perlu">
                        •
                      </span>
                    ) : null}
                  </td>
                );
              })}
            </tr>
          );
        })}
    </>
  );
}
