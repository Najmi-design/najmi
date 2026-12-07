import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db/mongodb";
import { ensureSeeded } from "@/lib/db/seed";
import { requirePermission } from "@/lib/auth/guard";
import { recordAuditLog } from "@/lib/db/audit";
import { CONTRACT_PROFILE } from "@/lib/data/jadual7";

const createPmSchema = z.object({
  activityItemNumber: z.enum(["18.1", "18.2"]),
  cycleLabel: z.string().min(2).max(60),
  plannedStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  plannedEnd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  technicianName: z.string().min(2).max(120),
  findings: z.string().max(2000).optional().default(""),
  recommendations: z.string().max(2000).optional().default(""),
});

export async function GET() {
  try {
    await ensureSeeded();
    const db = await getDb();
    const pmPlans = await db
      .collection("pmPlans")
      .find({ contractNumber: CONTRACT_PROFILE.contractNumber })
      .sort({ plannedStart: -1 })
      .toArray();
    return NextResponse.json({ pmPlans });
  } catch (err) {
    console.error("GET /api/pm error:", err);
    return NextResponse.json(
      { error: "Gagal mendapatkan rekod PM" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requirePermission("pm:write");
  if (auth.error) return auth.error;

  try {
    const body = await req.json();
    const parsed = createPmSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Data pelan PM tidak sah" },
        { status: 400 }
      );
    }

    const scopeTitle =
      parsed.data.activityItemNumber === "18.1"
        ? "Peralatan Rangkaian termasuk sistem rangkaian"
        : "Pusat Data (Server, Load Balancer, SAN, NAS, Firewall, UPS)";

    const now = new Date();
    const doc = {
      contractNumber: CONTRACT_PROFILE.contractNumber,
      activityItemNumber: parsed.data.activityItemNumber,
      scopeTitle,
      cycleLabel: parsed.data.cycleLabel,
      plannedStart: parsed.data.plannedStart,
      plannedEnd: parsed.data.plannedEnd,
      status: "Dijadualkan",
      technicianName: parsed.data.technicianName,
      findings: parsed.data.findings,
      recommendations: parsed.data.recommendations,
      createdBy: auth.user.email,
      createdAt: now,
      updatedAt: now,
    };

    const db = await getDb();
    const result = await db.collection("pmPlans").insertOne(doc);

    await recordAuditLog({
      actorEmail: auth.user.email,
      actorRole: auth.user.role,
      action: "PM_PLAN_CREATED",
      entityType: "pmPlan",
      entityId: String(result.insertedId),
      summary: `Pelan PM ${doc.activityItemNumber} (${doc.cycleLabel}) dicipta`,
    });

    return NextResponse.json(
      { pmPlan: { ...doc, _id: result.insertedId } },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/pm error:", err);
    return NextResponse.json(
      { error: "Gagal mencipta pelan PM" },
      { status: 500 }
    );
  }
}
