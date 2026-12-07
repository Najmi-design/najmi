import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";

const patchIncidentSchema = z.object({
  action: z.enum(["submit_initial", "submit_full", "close"]),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("incident:write");
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "ID tidak sah" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchIncidentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Tindakan tidak sah" }, { status: 400 });
    }

    const db = await getDb();
    const existing = await db
      .collection("incidents")
      .findOne({ _id: new ObjectId(id) });

    if (!existing) {
      return NextResponse.json(
        { error: "Insiden tidak ditemui" },
        { status: 404 }
      );
    }

    const nowIso = new Date().toISOString();
    const updates: Record<string, unknown> = { updatedAt: new Date() };

    if (parsed.data.action === "submit_initial") {
      updates.initialReportSubmittedAt = nowIso;
      updates.status = "Laporan Awal Dihantar";
    } else if (parsed.data.action === "submit_full") {
      updates.fullReportSubmittedAt = nowIso;
      updates.status = "Laporan Lengkap Dihantar";
    } else if (parsed.data.action === "close") {
      updates.status = "Ditutup";
    }

    await db
      .collection("incidents")
      .updateOne({ _id: existing._id }, { $set: updates });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: `INCIDENT_${parsed.data.action.toUpperCase()}`,
      entityType: "incident",
      entityId: id,
      summary: `Insiden ${existing.incidentReference}: ${parsed.data.action}`,
    });

    const updated = await db
      .collection("incidents")
      .findOne({ _id: existing._id });

    return NextResponse.json({ incident: updated });
  } catch (err) {
    console.error("PATCH /api/incidents/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini insiden" },
      { status: 500 }
    );
  }
}
