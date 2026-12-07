import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";

export async function GET() {
  const auth = await requirePermission("audit:read");
  if (auth.error) return auth.error;

  try {
    await ensureSeeded();
    const db = await getDb();
    const logs = await db
      .collection("auditLogs")
      .find({})
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();

    return NextResponse.json({ logs });
  } catch (err) {
    console.error("GET /api/audit error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan rekod audit" },
      { status: 500 }
    );
  }
}
