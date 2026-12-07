import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";

const patchPmSchema = z.object({
  status: z
    .enum(["Dijadualkan", "Sedang Berjalan", "Dalam Semakan", "Selesai"])
    .optional(),
  cycleLabel: z.string().min(2).max(60).optional(),
  plannedStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  plannedEnd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  technicianName: z.string().min(2).max(120).optional(),
  findings: z.string().max(2000).optional(),
  recommendations: z.string().max(2000).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("pm:write");
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "ID tidak sah" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchPmSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Data tidak sah" }, { status: 400 });
    }

    const db = await getDb();
    const existing = await db
      .collection("pmPlans")
      .findOne({ _id: new ObjectId(id) });

    if (!existing) {
      return NextResponse.json(
        { error: "Rekod PM tidak ditemui" },
        { status: 404 }
      );
    }

    const updates = {
      status: parsed.data.status ?? existing.status,
      cycleLabel: parsed.data.cycleLabel ?? existing.cycleLabel,
      plannedStart: parsed.data.plannedStart ?? existing.plannedStart,
      plannedEnd: parsed.data.plannedEnd ?? existing.plannedEnd,
      technicianName: parsed.data.technicianName ?? existing.technicianName,
      findings: parsed.data.findings ?? existing.findings ?? "",
      recommendations:
        parsed.data.recommendations ?? existing.recommendations ?? "",
      updatedAt: new Date(),
    };

    await db
      .collection("pmPlans")
      .updateOne({ _id: existing._id }, { $set: updates });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "PM_PLAN_UPDATED",
      entityType: "pmPlan",
      entityId: id,
      summary: `Pelan PM ${existing.activityItemNumber} (${updates.cycleLabel}) dikemas kini -> ${updates.status}`,
    });

    const updated = await db
      .collection("pmPlans")
      .findOne({ _id: existing._id });

    return NextResponse.json({ pmPlan: updated });
  } catch (err) {
    console.error("PATCH /api/pm/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini pelan PM" },
      { status: 500 }
    );
  }
}
