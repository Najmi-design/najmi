export type UserRole =
  | "sysadmin"
  | "admin_hospital"
  | "pegawai_ict"
  | "contractor_manager"
  | "contractor_pic"
  | "viewer";

export const ROLE_LABELS: Record<UserRole, string> = {
  sysadmin: "System Administrator",
  admin_hospital: "Admin Hospital",
  pegawai_ict: "Pegawai ICT",
  contractor_manager: "Contractor Manager",
  contractor_pic: "Contractor PIC",
  viewer: "Viewer / Auditor",
};

export type Permission =
  | "contract:edit"
  | "activity:update"
  | "activity:approve"
  | "incident:write"
  | "pm:write"
  | "backup:write"
  | "sla:configure"
  | "users:manage"
  | "audit:read";

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  sysadmin: [
    "contract:edit",
    "activity:update",
    "activity:approve",
    "incident:write",
    "pm:write",
    "backup:write",
    "sla:configure",
    "users:manage",
    "audit:read",
  ],
  admin_hospital: [
    "contract:edit",
    "activity:update",
    "activity:approve",
    "incident:write",
    "pm:write",
    "backup:write",
    "sla:configure",
    "audit:read",
  ],
  pegawai_ict: [
    "activity:update",
    "activity:approve",
    "incident:write",
    "pm:write",
    "backup:write",
    "audit:read",
  ],
  contractor_manager: [
    "activity:update",
    "incident:write",
    "pm:write",
    "backup:write",
    "audit:read",
  ],
  contractor_pic: [
    "activity:update",
    "incident:write",
    "pm:write",
    "backup:write",
  ],
  viewer: ["audit:read"],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
