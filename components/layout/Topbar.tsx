"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, LogOut, Menu, ShieldCheck } from "lucide-react";
import { ROLE_LABELS, type UserRole } from "@/lib/auth/permissions";

interface TopbarProps {
  onMenuClick: () => void;
}

interface ActiveUser {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const router = useRouter();
  const [user, setUser] = useState<ActiveUser | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setUser(data.user ?? null);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg border border-border p-2 text-text hover:bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-700 lg:hidden"
          aria-label="Buka menu navigasi"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold text-primary-900 sm:text-base">
              Contract Implementation Monitoring System
            </h1>
            <span className="hidden rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-900 sm:inline-flex">
              KKM-272/2025/ICT
            </span>
          </div>
          <p className="hidden text-xs text-muted md:block">
            Hospital Raja Permaisuri Bainun, Ipoh — HIS@KKM &amp; PACS
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {!loaded ? (
          <div className="h-8 w-28 animate-pulse rounded-lg bg-background" />
        ) : user ? (
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 sm:flex">
              <ShieldCheck
                className="h-4 w-4 text-primary-700"
                aria-hidden="true"
              />
              <div className="text-xs leading-tight">
                <p className="font-semibold text-text">{user.name}</p>
                <p className="text-[11px] text-muted">
                  {ROLE_LABELS[user.role] ?? user.role}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text hover:bg-background"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Log Keluar</span>
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-900"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Log Masuk</span>
          </Link>
        )}
      </div>
    </header>
  );
}
