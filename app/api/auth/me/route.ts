import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth/session";

export async function GET() {
  const user = await getCurrentSession();
  return NextResponse.json({ user });
}
