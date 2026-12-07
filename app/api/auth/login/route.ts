import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { recordAuditLog } from "@/lib/db/audit";
import type { UserRole } from "@/lib/auth/permissions";

const loginSchema = z.object({
  email: z.string().email("Format e-mel tidak sah"),
  password: z.string().min(1, "Kata laluan diperlukan"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Input log masuk tidak sah" },
        { status: 400 }
      );
    }

    await ensureSeeded();
    const db = await getDb();
    const email = parsed.data.email.trim().toLowerCase();
    const user = await db.collection("users").findOne({ email });

    if (
      !user ||
      !user.isActive ||
      typeof user.passwordHash !== "string" ||
      !verifyPassword(parsed.data.password, user.passwordHash)
    ) {
      await recordAuditLog({
        actorEmail: email,
        actorRole: "system",
        action: "LOGIN_FAILED",
        entityType: "user",
        entityId: email,
        summary: `Cubaan log masuk gagal untuk ${email}`,
      });
      return NextResponse.json(
        { error: "E-mel atau kata laluan tidak sah" },
        { status: 401 }
      );
    }

    const token = createSessionToken({
      userId: String(user._id),
      email: String(user.email),
      name: String(user.name),
      role: user.role as UserRole,
    });

    await db
      .collection("users")
      .updateOne({ _id: user._id }, { $set: { lastLoginAt: new Date() } });

    await recordAuditLog({
      actorEmail: String(user.email),
      actorRole: user.role as UserRole,
      action: "LOGIN_SUCCESS",
      entityType: "user",
      entityId: String(user._id),
      summary: `${user.name} (${user.role}) log masuk ke sistem`,
    });

    const res = NextResponse.json({
      user: {
        userId: String(user._id),
        email: String(user.email),
        name: String(user.name),
        role: user.role as UserRole,
      },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Ralat pelayan semasa log masuk" },
      { status: 500 }
    );
  }
}
