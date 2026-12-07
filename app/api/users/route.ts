import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requireAuth, requirePermission } from "@/lib/auth/guard";
import { hashPassword } from "@/lib/auth/password";
import { recordAuditLog } from "@/lib/db/audit";

const createUserSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  role: z.enum([
    "sysadmin",
    "admin_hospital",
    "pegawai_ict",
    "contractor_manager",
    "contractor_pic",
    "viewer",
  ]),
  organization: z.string().min(2).max(120),
});

export async function GET() {
  const auth = await requireAuth();
  if (auth.error) return auth.error;

  try {
    await ensureSeeded();
    const db = await getDb();
    const users = await db
      .collection("users")
      .find({}, { projection: { passwordHash: 0 } })
      .sort({ createdAt: 1 })
      .toArray();
    return NextResponse.json({ users });
  } catch (err) {
    console.error("GET /api/users error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan senarai pengguna" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requirePermission("users:manage");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data pengguna tidak sah (kata laluan minimum 8 aksara)" },
        { status: 400 }
      );
    }

    await ensureSeeded();
    const db = await getDb();
    const email = parsed.data.email.trim().toLowerCase();
    const existing = await db.collection("users").findOne({ email });
    if (existing) {
      return NextResponse.json(
        { error: "E-mel telah didaftarkan" },
        { status: 409 }
      );
    }

    const now = new Date();
    const doc = {
      name: parsed.data.name,
      email,
      passwordHash: hashPassword(parsed.data.password),
      role: parsed.data.role,
      organization: parsed.data.organization,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    const result = await db.collection("users").insertOne(doc);

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "USER_CREATED",
      entityType: "user",
      entityId: String(result.insertedId),
      summary: `Pengguna baharu dicipta: ${email} (${doc.role})`,
    });

    return NextResponse.json(
      {
        user: {
          _id: result.insertedId,
          name: doc.name,
          email: doc.email,
          role: doc.role,
          organization: doc.organization,
          isActive: doc.isActive,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/users error:", err);
    return NextResponse.json(
      { error: "Gagal mencipta pengguna" },
      { status: 500 }
    );
  }
}
