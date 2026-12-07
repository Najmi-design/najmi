# CIMS — Contract Implementation Monitoring System

Sistem Pemantauan Pelaksanaan Kontrak bagi perjanjian **KKM-272/2025/ICT** (Perkhidmatan Sokongan Operasi dan Penyelenggaraan HIS@KKM dan PACS di Hospital Raja Permaisuri Bainun, Ipoh, Perak).

## Stack Teknologi

- **Framework:** Next.js (App Router)
- **Bahasa:** TypeScript (`strict`)
- **UI:** Tailwind CSS (Tema *Professional Blue*)
- **Validasi:** Zod
- **Pangkalan Data (Fasa 1+):** MongoDB Atlas + Prisma

## Persediaan Persekitaran

1. Salin fail contoh environment:
   ```bash
   cp .env.example .env
   ```
2. Pasang dependency:
   ```bash
   npm install
   ```
3. Jalankan pelayan pembangunan:
   ```bash
   npm run dev
   ```

## Skrip Semakan

- `npm run typecheck` — Semakan TypeScript (`tsc --noEmit`)
- `npm run lint` — Semakan ESLint
- `npm run build` — Bina aplikasi produksi
