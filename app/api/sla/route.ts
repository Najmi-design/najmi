import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const updateSlaSchema = z.object({
  id: z.string().min(1),
  unit: z.string().min(1).max(40),
  targetValue: z.string().min(1).max(80),
  measurementPeriod: z.string().min(1).max(60),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const definitions = await db
      .collection("slaDefinitions")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .toArray();
    return NextResponse.json({ definitions });
  } catch (err) {
    console.error("GET /api/sla error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan definisi SLA" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requirePermission("sla:configure");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = updateSlaSchema.safeParse(body);
    if (!parsed.success || !ObjectId.isValid(parsed.data.id)) {
      return NextResponse.json(
        { error: "Input konfigurasi SLA tidak sah" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const existing = await db
      .collection("slaDefinitions")
      .findOne({ _id: new ObjectId(parsed.data.id) });

    if (!existing) {
      return NextResponse.json(
        { error: "Definisi SLA tidak ditemui" },
        { status: 404 }
      );
    }

    await db.collection("slaDefinitions").updateOne(
      { _id: existing._id },
      {
        $set: {
          unit: parsed.data.unit,
          targetValue: parsed.data.targetValue,
          measurementPeriod: parsed.data.measurementPeriod,
          status: "configured",
          updatedBy: auth.user.email,
          updatedAt: new Date(),
        },
      }
    );

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "SLA_TARGET_CONFIGURED",
      entityType: "slaDefinition",
      entityId: parsed.data.id,
      summary: `SLA '${existing.metricName}' dikonfigurasi: ${parsed.data.targetValue} ${parsed.data.unit}`,
    });

    const updated = await db
      .collection("slaDefinitions")
      .findOne({ _id: existing._id });

    return NextResponse.json({ definition: updated });
  } catch (err) {
    console.error("PATCH /api/sla error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini SLA" },
      { status: 500 }
    );
  }
}
