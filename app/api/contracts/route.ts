import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { calculateContractDates } from "@/lib/date/businessDays";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const updateContractSchema = z.object({
  sstDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tarikh mesti YYYY-MM-DD")
    .nullable(),
  endDateRule: z.enum(["inclusive", "exclusive"]).default("exclusive"),
  status: z.enum(["Belum Mula", "Aktif", "Ditangguhkan", "Tamat"]).optional(),
  notes: z.string().max(2000).optional(),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const contract = await db
      .collection("contracts")
      .findOne({ contractNumber: CONTRACT_PROFILE.contractNumber });

    return NextResponse.json({ contract });
  } catch (err) {
    console.error("GET /api/contracts error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan profil kontrak" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await requirePermission("contract:edit");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = updateContractSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data profil kontrak tidak sah" },
        { status: 400 }
      );
    }

    await ensureSeeded();
    const db = await getDb();
    const existing = await db
      .collection("contracts")
      .findOne({ contractNumber: CONTRACT_PROFILE.contractNumber });

    if (!existing) {
      return NextResponse.json(
        { error: "Kontrak tidak ditemui" },
        { status: 404 }
      );
    }

    const { sstDate, endDateRule, status, notes } = parsed.data;
    const calculated = sstDate
      ? calculateContractDates(
          sstDate,
          Number(existing.durationMonths ?? 36),
          endDateRule
        )
      : { startDate: null, endDate: null };

    const updateFields = {
      sstDate,
      startDate: calculated.startDate,
      endDate: calculated.endDate,
      endDateRule,
      status: status ?? (sstDate ? "Aktif" : "Belum Mula"),
      notes: notes ?? existing.notes ?? "",
      updatedBy: auth.user.email,
      updatedAt: new Date(),
    };

    await db
      .collection("contracts")
      .updateOne({ _id: existing._id }, { $set: updateFields });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "CONTRACT_UPDATED",
      entityType: "contract",
      entityId: CONTRACT_PROFILE.contractNumber,
      summary: `Profil kontrak dikemas kini (SST: ${sstDate ?? "Belum ditetapkan"})`,
      beforeJson: {
        sstDate: existing.sstDate,
        endDate: existing.endDate,
        status: existing.status,
      },
      afterJson: {
        sstDate: updateFields.sstDate,
        endDate: updateFields.endDate,
        status: updateFields.status,
      },
    });

    const updated = await db
      .collection("contracts")
      .findOne({ _id: existing._id });

    return NextResponse.json({ contract: updated });
  } catch (err) {
    console.error("PATCH /api/contracts error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini profil kontrak" },
      { status: 500 }
    );
  }
}
