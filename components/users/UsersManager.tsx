"use client";

import { useEffect, useState } from "react";
import { Plus, Users } from "lucide-react";
import { ROLE_LABELS, type UserRole } from "@/lib/auth/permissions";

interface UserRecord {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  isActive: boolean;
}

export function UsersManager() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [authRequired, setAuthRequired] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("contractor_pic");
  const [organization, setOrganization] = useState("Examedia Solutions Sdn. Bhd.");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/users")
      .then(async (res) => {
        if (res.status === 401) {
          setAuthRequired(true);
          return;
        }
        const data = await res.json();
        if (Array.isArray(data.users)) setUsers(data.users);
      })
      .catch(() => {});
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role, organization }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Gagal mencipta pengguna");
      return;
    }
    setUsers((prev) => [...prev, data.user]);
    setName("");
    setEmail("");
    setPassword("");
    setShowForm(false);
  };

  if (authRequired) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
        <Users className="h-8 w-8 text-primary-700" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-text">
          Log masuk diperlukan untuk melihat senarai pengguna
        </p>
        <p className="mt-1 text-xs text-muted">
          Sila log masuk melalui halaman Log Masuk untuk mengakses direktori pengguna MongoDB Atlas.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted">
          Pengguna berdaftar: <span className="font-semibold text-text">{users.length}</span>
        </p>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Pengguna (SysAdmin)</span>
        </button>
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="grid gap-3 rounded-xl border border-border bg-surface p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-3"
        >
          <div>
            <label className="block text-xs font-semibold text-text">Nama</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">E-mel</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Kata Laluan (min 8)</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Peranan</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            >
              {(Object.keys(ROLE_LABELS) as UserRole[]).map((r) => (
                <option key={r} value={r}>
                  {ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-text">Organisasi</label>
            <input
              type="text"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs"
            />
          </div>
          <div className="flex items-end justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-border px-3 py-2 text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary-700 px-4 py-2 text-xs font-semibold text-white"
            >
              Simpan Pengguna
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
        <table className="min-w-full divide-y divide-border text-left text-xs">
          <thead className="bg-background font-semibold uppercase text-muted">
            <tr>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">E-mel</th>
              <th className="px-4 py-3">Peranan</th>
              <th className="px-4 py-3">Organisasi</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="px-4 py-3 font-medium text-text">{u.name}</td>
                <td className="px-4 py-3 text-muted">{u.email}</td>
                <td className="px-4 py-3 font-medium text-primary-900">
                  {ROLE_LABELS[u.role] ?? u.role}
                </td>
                <td className="px-4 py-3 text-text">{u.organization}</td>
                <td className="px-4 py-3 font-semibold text-success">
                  {u.isActive ? "Aktif" : "Tidak Aktif"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
