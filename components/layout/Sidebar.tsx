"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileText,
  FolderOpen,
  GanttChartSquare,
  Gauge,
  HardDrive,
  History,
  LayoutDashboard,
  ListChecks,
  Settings,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS, type NavItem } from "@/lib/navigation";

const ICON_MAP: Record<NavItem["iconName"], React.ComponentType<{ className?: string }>> = {
  "layout-dashboard": LayoutDashboard,
  "file-text": FileText,
  "gantt-chart": GanttChartSquare,
  "list-checks": ListChecks,
  calendar: Calendar,
  "clipboard-check": ClipboardCheck,
  "folder-open": FolderOpen,
  "alert-triangle": AlertTriangle,
  wrench: Wrench,
  "hard-drive": HardDrive,
  gauge: Gauge,
  "bar-chart-3": BarChart3,
  users: Users,
  history: History,
  settings: Settings,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [scheduleExpanded, setScheduleExpanded] = useState(true);

  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const renderIcon = (iconName: NavItem["iconName"], active: boolean) => {
    const Icon = ICON_MAP[iconName];
    return (
      <Icon
        className={`h-4 w-4 shrink-0 ${
          active ? "text-white" : "text-primary-100/80"
        }`}
        aria-hidden="true"
      />
    );
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navigasi Utama"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-primary-900 text-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 rounded-md"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 font-bold text-sm tracking-wide text-white shadow-sm">
              CIMS
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-wide text-white">
                CIMS Portal
              </p>
              <p className="text-[11px] text-primary-100/80">
                Pemantauan Kontrak
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-primary-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 lg:hidden"
            aria-label="Tutup menu navigasi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            if (item.children && item.children.length > 0) {
              const hasActiveChild = item.children.some((child) =>
                isRouteActive(child.href)
              );

              return (
                <div key={item.label} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setScheduleExpanded((prev) => !prev)}
                    aria-expanded={scheduleExpanded}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 ${
                      hasActiveChild
                        ? "bg-white/10 text-white"
                        : "text-primary-100/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {renderIcon(item.iconName, hasActiveChild)}
                      <span>{item.label}</span>
                    </span>
                    {scheduleExpanded ? (
                      <ChevronDown className="h-4 w-4 text-primary-100/70" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-primary-100/70" />
                    )}
                  </button>

                  {scheduleExpanded && (
                    <div className="ml-4 space-y-1 border-l border-white/15 pl-3">
                      {item.children.map((child) => {
                        const active = isRouteActive(child.href);
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 ${
                              active
                                ? "bg-primary-600 font-medium text-white shadow-sm"
                                : "text-primary-100/80 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {renderIcon(child.iconName, active)}
                            <span>{child.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 ${
                  active
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-primary-100/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {renderIcon(item.iconName, active)}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-4 py-3 text-xs text-primary-100/75">
          <p className="font-medium text-primary-100">HRPB Ipoh · KKM</p>
          <p className="mt-0.5">Fasa 0 · App Shell</p>
        </div>
      </aside>
    </>
  );
}
