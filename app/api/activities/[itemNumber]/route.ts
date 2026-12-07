import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { hasPermission } from "@/lib/auth/permissions";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const updateActivitySchema = z.object({
  titleDisplay: z.string().min(2).max(400).optional(),
  frequencyOriginal: z.string().min(1).max(120).optional(),
  durationOriginal: z.string().min(1).max(160).optional(),
  recurrenceType: z
    .enum([
      "once",
      "monthly",
      "six_monthly",
      "continuous",
      "as_needed",
      "event_triggered",
    ])
    .optional(),
  baselineMonths: z.array(z.number().int().min(1).max(36)).optional(),
  status: z
    .enum(["not_started", "in_progress", "under_review", "completed", "overdue"])
    .optional(),
  progressPercent: z.number().min(0).max(100).optional(),
  picName: z.string().max(120).optional(),
  notes: z.string().max(2000).optional(),
  changeReason: z.string().max(500).optional(),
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

    const nextMonths = parsed.data.baselineMonths
      ? Array.from(new Set(parsed.data.baselineMonths)).sort((a, b) => a - b)
      : existing.baselineMonths;

    const updateFields = {
      titleDisplay:
        parsed.data.titleDisplay !== undefined
          ? parsed.data.titleDisplay.trim()
          : (existing.titleDisplay ?? existing.titleOriginal),
      frequencyOriginal:
        parsed.data.frequencyOriginal ?? existing.frequencyOriginal,
      durationOriginal:
        parsed.data.durationOriginal ?? existing.durationOriginal,
      recurrenceType: parsed.data.recurrenceType ?? existing.recurrenceType,
      baselineMonths: nextMonths,
      status: parsed.data.status ?? existing.status,
      progressPercent:
        parsed.data.progressPercent ?? existing.progressPercent ?? 0,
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
      summary: `Aktiviti ${decodedItem} dikemas kini${parsed.data.changeReason ? ` (${parsed.data.changeReason})` : ""}: status=${updateFields.status}, progress=${updateFields.progressPercent}%`,
      beforeJson: {
        status: existing.status,
        progressPercent: existing.progressPercent,
        picName: existing.picName,
        baselineMonths: existing.baselineMonths,
      },
      afterJson: {
        status: updateFields.status,
        progressPercent: updateFields.progressPercent,
        picName: updateFields.picName,
        baselineMonths: updateFields.baselineMonths,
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

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ itemNumber: string }> }
) {
  const auth = await requirePermission("contract:edit");
  if (auth.error) return auth.error;

  try {
    const { itemNumber } = await context.params;
    const decodedItem = decodeURIComponent(itemNumber);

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

    if (existing.isMandatoryBaseline) {
      return NextResponse.json(
        {
          error:
            "Item baseline asal Jadual 7 tidak boleh dipadam. Gunakan fungsi kemas kini.",
        },
        { status: 403 }
      );
    }

    await db.collection("activities").deleteOne({ _id: existing._id });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "ACTIVITY_DELETED",
      entityType: "activity",
      entityId: decodedItem,
      summary: `Aktiviti tambahan ${decodedItem} dipadam`,
      beforeJson: existing,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/activities/[itemNumber] error:", err);
    return NextResponse.json(
      { error: "Gagal memadam aktiviti" },
      { status: 500 }
    );
  }
}
