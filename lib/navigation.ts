export interface NavItem {
  label: string;
  href: string;
  iconName:
    | "layout-dashboard"
    | "file-text"
    | "gantt-chart"
    | "list-checks"
    | "calendar"
    | "clipboard-check"
    | "folder-open"
    | "alert-triangle"
    | "wrench"
    | "hard-drive"
    | "gauge"
    | "bar-chart-3"
    | "users"
    | "history"
    | "settings";
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    iconName: "layout-dashboard",
  },
  {
    label: "Profil Kontrak",
    href: "/contracts",
    iconName: "file-text",
  },
  {
    label: "Jadual Pelaksanaan",
    href: "/gantt",
    iconName: "gantt-chart",
    children: [
      {
        label: "Gantt 36 Bulan",
        href: "/gantt",
        iconName: "gantt-chart",
      },
      {
        label: "Senarai Aktiviti",
        href: "/activities",
        iconName: "list-checks",
      },
      {
        label: "Kalendar",
        href: "/calendar",
        iconName: "calendar",
      },
    ],
  },
  {
    label: "Pengurusan Laporan",
    href: "/reports",
    iconName: "clipboard-check",
  },
  {
    label: "Dokumen & Bukti",
    href: "/documents",
    iconName: "folder-open",
  },
  {
    label: "Incident Management",
    href: "/incidents",
    iconName: "alert-triangle",
  },
  {
    label: "Preventive Maintenance",
    href: "/preventive-maintenance",
    iconName: "wrench",
  },
  {
    label: "Backup & Restore",
    href: "/backup-restore",
    iconName: "hard-drive",
  },
  {
    label: "SLA & KPI",
    href: "/sla",
    iconName: "gauge",
  },
  {
    label: "Analitik & Laporan",
    href: "/analytics",
    iconName: "bar-chart-3",
  },
  {
    label: "Pengguna & Peranan",
    href: "/users",
    iconName: "users",
  },
  {
    label: "Audit Trail",
    href: "/audit",
    iconName: "history",
  },
  {
    label: "Tetapan",
    href: "/settings",
    iconName: "settings",
  },
];
