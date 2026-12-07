"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, LogIn, ShieldCheck } from "lucide-react";

const DEMO_ACCOUNTS = [
  { email: "sysadmin@cims.local", role: "System Administrator" },
  { email: "admin@cims.local", role: "Admin Hospital" },
  { email: "ict@cims.local", role: "Pegawai ICT" },
  { email: "contractor@cims.local", role: "Contractor Manager" },
  { email: "pic@cims.local", role: "Contractor PIC" },
  { email: "auditor@cims.local", role: "Viewer / Auditor" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Log masuk gagal");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Ralat sambungan pelayan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-7 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-900 text-sm font-bold text-white">
              CIMS
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary-900">
                Log Masuk CIMS
              </h1>
              <p className="text-xs text-muted">
                Kontrak KKM-272/2025/ICT · HRPB Ipoh
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-text"
              >
                E-mel Pengguna
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@cims.local"
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-text"
              >
                Kata Laluan
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-text focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-danger"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-900 disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>{loading ? "Mengesahkan..." : "Log Masuk"}</span>
            </button>
          </form>

          <div className="mt-4 text-center">
            <Link
              href="/dashboard"
              className="text-xs font-medium text-primary-700 hover:underline"
            >
              Kembali ke Dashboard (Mod Baca Sahaja)
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface p-4 text-xs shadow-xs">
          <div className="flex items-center gap-1.5 font-semibold text-primary-900">
            <ShieldCheck className="h-4 w-4 text-primary-700" aria-hidden="true" />
            <span>Akaun Ujian RBAC (Kata laluan lalai: Cims@2026!)</span>
          </div>
          <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => {
                  setEmail(acc.email);
                  setPassword("Cims@2026!");
                }}
                className="flex flex-col rounded-lg border border-border bg-background px-2.5 py-1.5 text-left hover:border-primary-600"
              >
                <span className="font-medium text-text">{acc.role}</span>
                <span className="text-[11px] text-muted">{acc.email}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 flex items-center gap-1 text-[11px] text-muted">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Klik mana-mana akaun di atas untuk mengisi e-mel &amp; kata laluan ujian.
          </p>
        </div>
      </div>
    </div>
  );
}
