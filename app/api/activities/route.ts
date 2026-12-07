import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const createActivitySchema = z.object({
  itemNumber: z.string().min(1).max(20),
  groupCode: z.enum(["A", "B", "C", "D", "E", "F", "G", "H"]),
  titleOriginal: z.string().min(2).max(400),
  frequencyOriginal: z.string().min(1).max(120),
  durationOriginal: z.string().min(1).max(160),
  recurrenceType: z.enum([
    "once",
    "monthly",
    "six_monthly",
    "continuous",
    "as_needed",
    "event_triggered",
  ]),
  baselineMonths: z.array(z.number().int().min(1).max(36)).default([]),
  picName: z.string().max(120).optional().default(""),
  notes: z.string().max(2000).optional().default(""),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const activities = await db
      .collection("activities")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ sortOrder: 1 })
      .toArray();

    return NextResponse.json({ activities });
  } catch (err) {
    console.error("GET /api/activities error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan senarai aktiviti" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requirePermission("activity:update");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createActivitySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data aktiviti baharu tidak sah" },
        { status: 400 }
      );
    }

    await ensureSeeded();
    const db = await getDb();

    const itemNumber = parsed.data.itemNumber.trim();
    const existing = await db.collection("activities").findOne({
      contractNumber: CONTRACT_PROFILE.contractNumber,
      itemNumber,
    });
    if (existing) {
      return NextResponse.json(
        { error: `No. item '${itemNumber}' sudah wujud` },
        { status: 409 }
      );
    }

    const last = await db
      .collection("activities")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ sortOrder: -1 })
      .limit(1)
      .toArray();
    const nextOrder = Number(last[0]?.sortOrder ?? 0) + 1;

    const now = new Date();
    const doc = {
      contractNumber: CONTRACT_PROFILE.contractNumber,
      itemNumber,
      groupCode: parsed.data.groupCode,
      titleOriginal: parsed.data.titleOriginal.trim(),
      frequencyOriginal: parsed.data.frequencyOriginal.trim(),
      durationOriginal: parsed.data.durationOriginal.trim(),
      recurrenceType: parsed.data.recurrenceType,
      sourcePage: 1,
      isMandatoryBaseline: false,
      baselineMonths: Array.from(new Set(parsed.data.baselineMonths)).sort(
        (a, b) => a - b
      ),
      sortOrder: nextOrder,
      status: "not_started",
      progressPercent: 0,
      picName: parsed.data.picName,
      notes: parsed.data.notes,
      updatedBy: auth.user.email,
      updatedAt: now,
    };

    await db.collection("activities").insertOne(doc);

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "ACTIVITY_CREATED",
      entityType: "activity",
      entityId: itemNumber,
      summary: `Aktiviti tambahan ${itemNumber} ditambah: ${doc.titleOriginal}`,
      afterJson: doc,
    });

    return NextResponse.json({ activity: doc }, { status: 201 });
  } catch (err) {
    console.error("POST /api/activities error:", err);
    return NextResponse.json(
      { error: "Gagal menambah aktiviti" },
      { status: 500 }
    );
  }
}
