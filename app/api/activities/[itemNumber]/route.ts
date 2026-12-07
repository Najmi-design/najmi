import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { hasPermission } from "@/lib/auth/permissions";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const updateActivitySchema = z.object({
  status: z.enum([
    "not_started",
    "in_progress",
    "under_review",
    "completed",
    "overdue",
  ]),
  progressPercent: z.number().min(0).max(100),
  picName: z.string().max(120).optional(),
  notes: z.string().max(2000).optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ itemNumber: string }> }
) {
  const auth = await requirePermission("activity:update");
  if (auth.error) return auth.error;

  try {
    const { itemNumber } = await context.params;
    const decodedItem = decodeURIComponent(itemNumber);
    const body = await req.json();
    const parsed = updateActivitySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Input kemas kini aktiviti tidak sah" },
        { status: 400 }
      );
    }

    if (
      parsed.data.status === "completed" &&
      !hasPermission(auth.user.role, "activity:approve")
    ) {
      return NextResponse.json(
        {
          error:
            "Hanya Pegawai ICT atau Pentadbir Kontrak boleh meluluskan status Selesai.",
        },
        { status: 403 }
      );
    }

    await ensureSeeded();
    const db = await getDb();
    const existing = await db.collection("activities").findOne({
      contractNumber: CONTRACT_PROFILE.contractNumber,
      itemNumber: decodedItem,
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Aktiviti tidak ditemui" },
        { status: 404 }
      );
    }

    const updateFields = {
      status: parsed.data.status,
      progressPercent: parsed.data.progressPercent,
      picName: parsed.data.picName ?? existing.picName ?? "",
      notes: parsed.data.notes ?? existing.notes ?? "",
      updatedBy: auth.user.email,
      updatedAt: new Date(),
    };

    await db
      .collection("activities")
      .updateOne({ _id: existing._id }, { $set: updateFields });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "ACTIVITY_UPDATED",
      entityType: "activity",
      entityId: decodedItem,
      summary: `Aktiviti ${decodedItem} dikemas kini: status=${updateFields.status}, progress=${updateFields.progressPercent}%`,
      beforeJson: {
        status: existing.status,
        progressPercent: existing.progressPercent,
        picName: existing.picName,
      },
      afterJson: {
        status: updateFields.status,
        progressPercent: updateFields.progressPercent,
        picName: updateFields.picName,
      },
    });

    const updated = await db
      .collection("activities")
      .findOne({ _id: existing._id });

    return NextResponse.json({ activity: updated });
  } catch (err) {
    console.error("PATCH /api/activities/[itemNumber] error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini aktiviti" },
      { status: 500 }
    );
  }
}
