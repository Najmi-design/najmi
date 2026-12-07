import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const createBackupSchema = z.object({
  activityItemNumber: z.enum(["15.1", "15.2", "16.1"]),
  backupType: z.enum(["onsite", "offsite", "restore_test"]),
  periodLabel: z.string().min(2).max(80),
  backupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  result: z.enum(["success", "partial", "failed"]),
  verificationResult: z.string().min(2).max(120),
  exceptionNotes: z.string().max(1000).optional().default(""),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const backupLogs = await db
      .collection("backupLogs")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
    return NextResponse.json({ backupLogs });
  } catch (err) {
    console.error("GET /api/backups error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan rekod backup" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requirePermission("backup:write");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createBackupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data log backup tidak sah" },
        { status: 400 }
      );
    }

    const now = new Date();
    const doc = {
      contractNumber: CONTRACT_PROFILE.contractNumber,
      ...parsed.data,
      recordedBy: auth.user.email,
      createdAt: now,
    };

    const db = await getDb();
    const result = await db.collection("backupLogs").insertOne(doc);

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "BACKUP_LOG_CREATED",
      entityType: "backupLog",
      entityId: String(result.insertedId),
      summary: `Log ${doc.backupType} (${doc.periodLabel}) direkodkan: ${doc.result}`,
    });

    return NextResponse.json(
      { backupLog: { ...doc, _id: result.insertedId } },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/backups error:", err);
    return NextResponse.json(
      { error: "Gagal merekodkan log backup" },
      { status: 500 }
    );
  }
}
