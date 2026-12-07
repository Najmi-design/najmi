import { NextResponse } from "next/server";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const activities = await db
      .collection("activities")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ sortOrder: 1 })
      .toArray();

    return NextResponse.json({ activities });
  } catch (err) {
    console.error("GET /api/activities error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan senarai aktiviti" },
      { status: 500 }
    );
  }
}
