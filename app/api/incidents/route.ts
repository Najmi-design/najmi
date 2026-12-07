import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { addWorkingDays } from "@/lib/date/businessDays";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const createIncidentSchema = z.object({
  incidentType: z.enum(["planned", "unplanned"]),
  title: z.string().min(3).max(200),
  affectedSystem: z.string().min(2).max(120),
  occurredAt: z.string().min(10),
  ownerName: z.string().min(2).max(120),
  summary: z.string().min(5).max(2000),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const incidents = await db
      .collection("incidents")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ occurredAt: -1 })
      .toArray();
    return NextResponse.json({ incidents });
  } catch (err) {
    console.error("GET /api/incidents error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan senarai insiden" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requirePermission("incident:write");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createIncidentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data insiden tidak sah" },
        { status: 400 }
      );
    }

    const occurred = new Date(parsed.data.occurredAt);
    if (Number.isNaN(occurred.getTime())) {
      return NextResponse.json(
        { error: "Tarikh berlaku tidak sah" },
        { status: 400 }
      );
    }

    const initialDue = addWorkingDays(occurred, 2);
    const fullDue = addWorkingDays(occurred, 5);
    const now = new Date();

    const db = await getDb();
    const doc = {
      contractNumber: CONTRACT_PROFILE.contractNumber,
      incidentReference: `INC-${now.getFullYear()}-${String(now.getTime()).slice(-5)}`,
      incidentType: parsed.data.incidentType,
      title: parsed.data.title,
      affectedSystem: parsed.data.affectedSystem,
      occurredAt: occurred.toISOString(),
      initialReportDueAt: initialDue.toISOString(),
      fullReportDueAt: fullDue.toISOString(),
      initialReportSubmittedAt: null,
      fullReportSubmittedAt: null,
      status: "Terbuka",
      ownerName: parsed.data.ownerName,
      summary: parsed.data.summary,
      createdBy: auth.user.email,
      createdAt: now,
      updatedAt: now,
    };

    const result = await db.collection("incidents").insertOne(doc);

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "INCIDENT_CREATED",
      entityType: "incident",
      entityId: String(result.insertedId),
      summary: `Insiden baru ${doc.incidentReference}: ${doc.title}`,
      afterJson: {
        incidentType: doc.incidentType,
        initialReportDueAt: doc.initialReportDueAt,
        fullReportDueAt: doc.fullReportDueAt,
      },
    });

    return NextResponse.json(
      { incident: { ...doc, _id: result.insertedId } },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/incidents error:", err);
    return NextResponse.json(
      { error: "Gagal mendaftar insiden" },
      { status: 500 }
    );
  }
}
