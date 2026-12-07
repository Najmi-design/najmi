import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";

const patchUserSchema = z.object({
  name: z.string().min(2).max(120).optional(),
  role: z
    .enum([
      "sysadmin",
      "admin_hospital",
      "pegawai_ict",
      "contractor_manager",
      "contractor_pic",
      "viewer",
    ])
    .optional(),
  organization: z.string().min(2).max(120).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requirePermission("users:manage");
  if (auth.error) return auth.error;

  try {
    const { id } = await context.params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "ID tidak sah" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = patchUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Data tidak sah" }, { status: 400 });
    }

    const db = await getDb();
    const existing = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) }, { projection: { passwordHash: 0 } });

    if (!existing) {
      return NextResponse.json(
        { error: "Pengguna tidak ditemui" },
        { status: 404 }
      );
    }

    const updates = {
      name: parsed.data.name ?? existing.name,
      role: parsed.data.role ?? existing.role,
      organization: parsed.data.organization ?? existing.organization,
      isActive:
        parsed.data.isActive !== undefined
          ? parsed.data.isActive
          : existing.isActive,
      updatedAt: new Date(),
    };

    await db
      .collection("users")
      .updateOne({ _id: existing._id }, { $set: updates });

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "USER_UPDATED",
      entityType: "user",
      entityId: id,
      summary: `Pengguna ${existing.email} dikemas kini (peranan: ${updates.role}, aktif: ${updates.isActive})`,
    });

    const updated = await db
      .collection("users")
      .findOne({ _id: existing._id }, { projection: { passwordHash: 0 } });

    return NextResponse.json({ user: updated });
  } catch (err) {
    console.error("PATCH /api/users/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal mengemas kini pengguna" },
      { status: 500 }
    );
  }
}
