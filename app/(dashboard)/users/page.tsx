import { PageHeader } from "@/components/shared/PageHeader";
import { UsersManager } from "@/components/users/UsersManager";

const PERMISSION_MATRIX = [
  { fn: "Lihat dashboard", vals: ["Ya", "Ya", "Ya", "Ya", "Terhad", "Ya"] },
  { fn: "Ubah profil kontrak", vals: ["Ya", "Ya", "Terhad", "Tidak", "Tidak", "Tidak"] },
  { fn: "Kemas kini aktiviti", vals: ["Ya", "Ya", "Ya", "Ya", "Sendiri", "Tidak"] },
  { fn: "Luluskan Selesai", vals: ["Ya", "Ya", "Ya", "Tidak", "Tidak", "Tidak"] },
  { fn: "Urus pengguna", vals: ["Ya", "Tidak", "Tidak", "Tidak", "Tidak", "Tidak"] },
  { fn: "Lihat audit log", vals: ["Ya", "Ya", "Ya", "Ya", "Tidak", "Ya"] },
];

export default function UsersPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        badge="Seksyen 4 · Pengguna & RBAC"
        title="Pengguna & Peranan"
        description="Direktori pengguna MongoDB Atlas dan matriks kebenaran RBAC yang dikuatkuasakan di server/API."
      />

      <UsersManager />

      <section className="overflow-x-auto rounded-xl border border-border bg-surface shadow-xs">
        <table className="min-w-full divide-y divide-border text-left text-xs">
          <thead className="bg-background font-semibold uppercase tracking-wide text-muted">
            <tr>
              <th scope="col" className="px-4 py-3">Fungsi</th>
              <th scope="col" className="px-3 py-3 text-center">SysAdmin</th>
              <th scope="col" className="px-3 py-3 text-center">Admin Hosp.</th>
              <th scope="col" className="px-3 py-3 text-center">Pegawai ICT</th>
              <th scope="col" className="px-3 py-3 text-center">Contr. Mgr</th>
              <th scope="col" className="px-3 py-3 text-center">Contr. PIC</th>
              <th scope="col" className="px-3 py-3 text-center">Viewer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {PERMISSION_MATRIX.map((row) => (
              <tr key={row.fn}>
                <td className="px-4 py-2.5 font-medium text-text">{row.fn}</td>
                {row.vals.map((val, idx) => (
                  <td key={idx} className="px-3 py-2.5 text-center text-muted">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
