import { getDb } from "./mongodb";
import type { UserRole } from "../auth/permissions";

export interface AuditEntryInput {
  actorEmail: string;
  actorRole: UserRole | "system";
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  beforeJson?: unknown;
  afterJson?: unknown;
}

export async function recordAuditLog(entry: AuditEntryInput): Promise<void> {
  const db = await getDb();
  await db.collection("auditLogs").insertOne({
    ...entry,
    createdAt: new Date(),
  });
}
