import { NextResponse } from "next/server";
import { getCurrentSession, type SessionUser } from "./session";
import { hasPermission, type Permission } from "./permissions";

export async function requireAuth(): Promise<
  { user: SessionUser; error?: never } | { user?: never; error: NextResponse }
> {
  const user = await getCurrentSession();
  if (!user) {
    return {
      error: NextResponse.json(
        { error: "Pengesahan diperlukan. Sila log masuk." },
        { status: 401 }
      ),
    };
  }
  return { user };
}

export async function requirePermission(permission: Permission): Promise<
  { user: SessionUser; error?: never } | { user?: never; error: NextResponse }
> {
  const auth = await requireAuth();
  if (auth.error) return auth;
  if (!hasPermission(auth.user.role, permission)) {
    return {
      error: NextResponse.json(
        { error: "Anda tidak mempunyai kebenaran untuk tindakan ini." },
        { status: 403 }
      ),
    };
  }
  return { user: auth.user };
}
