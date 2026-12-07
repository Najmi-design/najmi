# CIMS — Contract Implementation Monitoring System
## Blueprint Lengkap (Developer-Ready)
**Versi dokumen:** 1.0  
**Tarikh penyediaan:** 2 Disember 2026  
**Status:** Blueprint pembangunan  
**Sumber kontrak:** JADUAL 7 — JADUAL PELAKSANAAN PERKHIDMATAN (PDF, 3 halaman)  
**No. perjanjian:** KKM-272/2025/ICT  
**Kontrak:** Perkhidmatan Sokongan Operasi dan Penyelenggaraan bagi Perkakasan, Perisian, Aplikasi dan Rangkaian untuk Hospital Information System (HIS@KKM) dan Picture Archiving and Communication System (PACS) di Hospital Raja Permaisuri Bainun, Ipoh, Perak  
**Tempoh kontrak dalam Jadual 7:** 36 bulan  
**Pihak yang dinamakan dalam jadual:** Kerajaan Malaysia / Kementerian Kesihatan Malaysia dan Examedia Solutions Sdn. Bhd.

---

# 1. Tujuan Dokumen

Dokumen ini ialah spesifikasi induk untuk mereka bentuk, membangunkan, menguji dan melaksanakan CIMS (Contract Implementation Monitoring System). CIMS bertujuan membantu pemantauan aktiviti, tempoh, kekerapan, status, bukti pelaksanaan, laporan dan tindakan susulan bagi kontrak yang dirujuk.

Blueprint ini menggabungkan:
1. Keperluan yang dinyatakan secara langsung dalam PDF Jadual 7.
2. Keperluan produk yang dicadangkan untuk menjadikan sistem boleh digunakan oleh beberapa peranan.
3. Keputusan teknikal projek yang telah dipilih: Next.js, TypeScript, MySQL dan tema Professional Blue.

**Penting:** Jadual 7 menyatakan aktiviti minimum dan kontraktor perlu memperincikan aktiviti. Tarikh sebenar pelaksanaan perlu berpandukan tarikh Surat Setuju Terima (SST), dokumen kontrak, jadual kerja yang diluluskan dan keputusan mesyuarat pemantauan. Sistem tidak boleh menganggap bulan kalendar atau tarikh SST sebenar jika belum dimasukkan dan disahkan oleh pengguna berautoriti.

# 2. Ringkasan Projek

## 2.1 Visi

Menyediakan satu platform pemantauan kontrak berpusat yang membolehkan pihak hospital dan kontraktor menyelaras pelaksanaan aktiviti sepanjang 36 bulan, mengesan kelewatan, menyimpan bukti kerja, menyemak laporan dan menyediakan maklumat untuk mesyuarat pemantauan.

## 2.2 Objektif

- Memindahkan Jadual 7 kepada jadual digital yang boleh ditapis dan dikemas kini.
- Menyediakan Gantt Chart 36 bulan.
- Mengira tarikh sasaran berdasarkan tarikh SST yang disahkan.
- Menjejak status dan kemajuan aktiviti serta subaktiviti.
- Mengurus PIC, dokumen bukti, laporan dan komen semakan.
- Menyediakan reminder untuk aktiviti berkala dan tarikh akhir.
- Menjejak laporan insiden dan tindakan berkaitan BCS/BCP.
- Menyokong pemantauan SLA/KPI apabila parameter SLA rasmi dibekalkan.
- Menyediakan rekod audit dan eksport laporan.
- Membolehkan penggunaan berbilang pengguna dengan kawalan akses.

## 2.3 Skop fasa pertama

Termasuk:
- Profil kontrak dan tarikh SST.
- Pengurusan aktiviti dan subaktiviti Jadual 7.
- Gantt 36 bulan.
- Status, progress, PIC, tarikh sasaran dan catatan.
- Pengurusan dokumen dan bukti pelaksanaan.
- Aliran semakan/kelulusan.
- Reminder dan kalendar aktiviti.
- Dashboard, analitik dan laporan PDF/Excel.
- Incident Management.
- Preventive Maintenance Scheduler.
- SLA/KPI monitoring berasaskan parameter yang diluluskan.
- Multi-user login, role permissions dan audit trail.

Tidak termasuk secara automatik:
- Integrasi terus ke HIS@KKM, PACS, firewall, NMS, server, storage, UPS atau sistem pemantauan hospital.
- Pengumpulan metrik teknikal secara automatik daripada infrastruktur.
- Penetapan nilai SLA, penalti, severity, threshold atau response time yang tidak dinyatakan dalam sumber kontrak.
- Penggantian sistem operasi, helpdesk atau monitoring sedia ada.

Sebarang integrasi atau skop tambahan perlu melalui kelulusan keselamatan, teknikal dan tadbir urus hospital.

# 3. Asas Sumber dan Tafsiran Jadual 7

## 3.1 Arahan dan nota yang dinyatakan dalam PDF

PDF menyatakan:
- Aktiviti yang disenaraikan ialah aktiviti minimum yang perlu dilakukan oleh kontraktor.
- Kontraktor dikehendaki menyenaraikan aktiviti secara terperinci.
- Tempoh pelaksanaan adalah 36 bulan dari tarikh SST.
- Sebarang perubahan pada jadual pelaksanaan perlu dimaklumkan dan dipersetujui dalam Mesyuarat Pemantauan Projek atau mesyuarat setaraf.

Peraturan ini hendaklah diterjemahkan kepada kawalan sistem:
1. Aktiviti minimum dalam baseline tidak boleh dipadam oleh pengguna biasa.
2. Penambahan aktiviti dibenarkan melalui fungsi change request.
3. Perubahan baseline perlu mempunyai sebab, pemohon, tarikh, bukti dan keputusan kelulusan.
4. Sistem perlu menyimpan versi jadual asal dan versi yang diluluskan.
5. Perubahan jadual tidak boleh menimpa sejarah asal.

## 3.2 Katalog aktiviti daripada PDF

Katalog berikut ialah ringkasan kandungan Jadual 7. Aktiviti dan wording asal perlu dikekalkan dalam rekod baseline. Nombor yang tiada sebagai aktiviti tersendiri dalam teks jadual (contohnya tajuk kumpulan 4, 5, 10, 11, 13, 14, 15, 16, 17 dan 18) hendaklah disimpan sebagai kategori/kumpulan, bukan dicipta sebagai deliverable baharu.

### A. Permulaan kontrak dan inventori
| Bil. | Aktiviti | Kekerapan | Tempoh / pencetus |
|---|---|---|---|
| 1 | Kick Off | Sekali dalam kontrak | 1 hari |
| 2 | Laporan Senarai Inventori Perkakasan, Peralatan Rangkaian, Aplikasi dan Perisian | Sekali dalam kontrak | 2 bulan selepas tarikh SST |
| 3 | Tagging dan Kemaskini Inventori Perkakasan | Tiga kali dalam tempoh kontrak atau setahun sekali | 2 bulan selepas tarikh SST |
| 3.1 | Laporan Senarai Inventori Perkakasan dan Peralatan Rangkaian | Tiga kali dalam tempoh kontrak atau setahun sekali | 2 minggu selepas Tarikh Akhir Aset Tagging |

### B. Business Continuity Plan / Services
| Bil. | Aktiviti | Kekerapan | Tempoh / pencetus |
|---|---|---|---|
| 4.1 | Semakan Dokumen BCP | Sekali dalam kontrak | 2 bulan |
| 4.2 | Kajian dan Aktiviti Penambahbaikan BCP | Sekali dalam kontrak | 2 minggu |
| 4.3 | Planned Downtime (Simulasi BCP) | Sekali dalam kontrak | 1 minggu |
| 4.4 | Laporan Simulasi Business Continuity Plan (BCP) | Sekali dalam tahun kedua kontrak | 2 minggu selepas simulasi BCP dilaksanakan |
| 5.1 | Laporan Awal - Planned/ Unplanned Downtime/ Incident Report | Bila perlu | Dalam tempoh 2 hari bekerja selepas berlaku incident |
| 5.2 | Laporan Lengkap - Planned/ Unplanned Downtime/ Incident Report | Bila perlu | Dalam tempoh 5 hari bekerja selepas berlaku incident |

### C. SOP, patch, keselamatan dan rangkaian
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 6 | Standard Operating Procedure (SOP) kerja-kerja pengoperasian | Sekali dalam kontrak | 2 bulan |
| 7 | Laporan application/software patches/version updates/upgrade bagi Perisian (Apendiks 2 - (I) Senarai Perisian) | Setiap 6 bulan | 2 minggu |
| 8 | Laporan application/software patches/version updates/upgrade bagi Aplikasi (Apendiks 2 - (I) Senarai Aplikasi) | Setiap 6 bulan | 2 minggu |
| 9 | Antivirus dan Serangan Terkini (PC/Server) | Sepanjang masa | Setiap hari |
| 9.1 | Laporan Antivirus dan Serangan Terkini (PC/Server) | Setiap bulan | 2 minggu |
| 10.1 | Network Analysis | Setiap bulan | Sehari setiap bulan |
| 10.2 | Network Utilization | Sepanjang masa | Setiap hari |
| 10.3 | System Performance Monitoring | Sepanjang masa | Setiap hari |
| 10.4 | Firewall | Sepanjang masa | Setiap hari |
| 10.5 | Load Balancer | Sepanjang masa | Setiap hari |
| 10.6 | Wireless Controller (fizikal dan cloud) | Sepanjang masa | Setiap hari |
| 10.7 | Network Monitoring System (NMS) | Sepanjang masa | Setiap hari |
| 10.8 | Laporan Sokongan Operasi Rangkaian | Setiap 6 bulan | 2 minggu |

### D. Pusat data dan perkakasan ICT
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 11.1 | Server CPU Utilization | Sepanjang masa | Setiap hari |
| 11.2 | Storage Capacity & Usage | Sepanjang masa | Setiap hari |
| 11.3 | Memory Utilization | Sepanjang masa | Setiap hari |
| 11.4 | Disk Fragmentation | Setiap 6 bulan | 2 minggu |
| 11.5 | Disk Layout Checking | Setiap 6 bulan | 2 minggu |
| 11.6 | UPS | Sepanjang masa | Setiap hari |
| 11.7 | Laporan Sokongan Operasi Pusat Data | Setiap 6 bulan | 2 minggu |
| 12 | Sokongan Operasi Perkakasan ICT Selain Perkakasan Rangkaian dan Pusat Data | Sepanjang masa | Setiap hari |

### E. Aplikasi dan pangkalan data
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 13.1 | Application Tuning | Setiap 6 bulan | 2 minggu |
| 13.2 | Parameter Checking | Setiap 6 bulan | 2 minggu |
| 13.3 | Performance Tuning | Setiap 6 bulan | 2 minggu |
| 13.4 | Laporan Sokongan Operasi Aplikasi | Setiap 6 bulan | 2 minggu |
| 14.1 | Database Indexing | Setiap 6 bulan | 2 minggu |
| 14.2 | Database Tuning | Setiap 6 bulan | 2 minggu |
| 14.3 | Database Utilization | Setiap 6 bulan | 2 minggu |
| 14.4 | Database Reorganization | Setiap 6 bulan | 2 minggu |
| 14.5 | Database Health Check/ Test Output | Setiap 6 bulan | 2 minggu |
| 14.6 | Laporan Sokongan Operasi Pangkalan Data | Setiap 6 bulan | 2 minggu |

### F. Pengurusan storan data
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 15.1 | Melaksanakan Data Backup (Onsite) | Setiap harian, mingguan dan bulanan | Setiap hari |
| 15.2 | Ujian Restoration Data | Setiap 6 bulan | 1 minggu |
| 15.3 | Laporan Pengujian Restore Data (Onsite) | Setiap 6 bulan | 1 minggu |
| 15.4 | Laporan Sokongan Operasi Pengurusan Storan Data (Onsite) | Setiap bulan | 1 minggu |
| 16.1 | Data Backup Bulanan (Offsite) | Setiap hujung bulan | 5 hari |
| 16.2 | Laporan Sokongan Operasi Pengurusan Storan Data (Offsite) | Setiap bulan | 1 minggu |

### G. Laporan bulanan
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 17.1 | Laporan kehadiran bertugas kakitangan On-Site | Setiap bulan | 2 minggu |
| 17.2 | Laporan Penyelenggaraan Pembaikan dan Penggantian Peralatan | Setiap bulan | 2 minggu |
| 17.3 | Laporan Sokongan Operasi Perkakasan ICT | Setiap bulan | 2 minggu |
| 17.4 | Laporan Pergerakan Perkakasan (beserta Unit Pinjaman) | Setiap bulan | 2 minggu |
| 17.5 | Laporan Antivirus dan Serangan Terkini (PC/Server) | Setiap bulan | 2 minggu |
| 17.6 | Laporan Network Utilization | Setiap bulan | 2 minggu |
| 17.7 | Laporan Statistik Penggunaan Disk Space, CPU Utilization dan Statistik Pengguna | Setiap bulan | 2 minggu |
| 17.8 | Laporan Pelaksanaan Capacity Planning | Setiap bulan | 2 minggu |
| 17.9 | Laporan Prestasi Aplikasi HIS@KKM dan PACS | Setiap bulan | 2 minggu |

### H. Preventive Maintenance, FAQ dan latihan
| Bil. | Aktiviti | Kekerapan | Tempoh |
|---|---|---|---|
| 18.1 | Penyelenggaraan Pencegahan (PM) bagi Peralatan Rangkaian termasuk sistem rangkaian | Setiap 6 bulan | Satu bulan |
| 18.2 | Penyelenggaraan Pencegahan (PM) bagi Pusat Data (Server fizikal dan virtual, Load Balancer, SAN Storage, NAS, Firewall, UPS) | Setiap 6 bulan | Satu bulan |
| 18.3 | Laporan Penyelenggaraan Pencegahan (PM) | Setiap 6 bulan | 2 minggu |
| 19 | Dokumen Frequently Asked Question (FAQ) | Bila perlu | 2 minggu |
| 20.1 | Installation, Configuration and Deployment of HIS@KKM for Unit Teknologi Maklumat | Sekali dalam kontrak | 5 hari |
| 20.2 | Programming and Database Management for HIS@KKM for Unit Teknologi Maklumat | Sekali dalam kontrak | 5 hari |

## 3.3 Jadual bulan dalam PDF

PDF mengandungi grid bulan 1 hingga 36. Blok berwarna pada grid menunjukkan penjadualan visual asal. Bagi aktiviti berulang enam bulanan, grid memaparkan kitaran berkala; aktiviti berterusan dipaparkan merentasi tempoh kontrak; aktiviti bulanan juga ditunjukkan secara berterusan dalam grid.

**Keperluan implementasi:** import bulan jadual asal sebagai `baseline_months` dan tandakan sebagai data rujukan yang boleh disahkan. Jangan membuat inferens tarikh tepat hari/bulan daripada grid sahaja. Untuk aktiviti yang bergantung kepada peristiwa (contohnya laporan 2 minggu selepas aset tagging atau laporan 2 minggu selepas simulasi BCP), tarikh perlu dikira daripada tarikh peristiwa sebenar yang direkodkan.

# 4. Pengguna, Peranan dan Kebenaran

## 4.1 Peranan dicadangkan

1. **System Administrator**
   - Mengurus konfigurasi, pengguna, peranan dan tetapan sistem.
   - Tidak semestinya mempunyai kuasa meluluskan kandungan kontrak.

2. **Contract Administrator / Admin Hospital**
   - Mengurus profil kontrak, baseline, kategori dan aktiviti.
   - Mengurus perubahan jadual dan akses pengguna.
   - Menyediakan laporan keseluruhan.

3. **Pegawai ICT / Contract Officer**
   - Memantau aktiviti, menyemak bukti, memberi komen dan mengesahkan status mengikut kuasa.
   - Menyediakan tindakan susulan.

4. **Contractor Manager**
   - Mengurus pengguna kontraktor, PIC dan penyerahan deliverable.
   - Melihat tugasan kontraktor.

5. **Contractor PIC / Technical Staff**
   - Mengemas kini kemajuan tugasan yang ditugaskan.
   - Memuat naik bukti dan laporan.
   - Mengemas kini insiden dan kerja PM yang berkaitan.

6. **Viewer / Auditor**
   - Akses baca sahaja kepada data yang dibenarkan.
   - Melihat sejarah, dokumen dan laporan.

## 4.2 Matriks kebenaran awal

| Fungsi | SysAdmin | Admin Hospital | Pegawai ICT | Contractor Manager | Contractor PIC | Viewer |
|---|---:|---:|---:|---:|---:|---:|
| Lihat dashboard | Ya | Ya | Ya | Ya | Terhad | Ya |
| Ubah profil kontrak | Ya | Ya | Terhad | Tidak | Tidak | Tidak |
| Ubah baseline | Ya | Ya | Cadang sahaja | Tidak | Tidak | Tidak |
| Kemas kini aktiviti | Ya | Ya | Ya | Ya | Tugasan sendiri | Tidak |
| Hantar bukti/laporan | Ya | Ya | Ya | Ya | Ya | Tidak |
| Semak/kelulusan | Konfigurasi | Ya | Mengikut kuasa | Tidak | Tidak | Tidak |
| Urus pengguna | Ya | Terhad | Tidak | Pengguna kontraktor sahaja* | Tidak | Tidak |
| Lihat audit log | Ya | Ya | Terhad | Terhad | Tidak | Terhad |
| Eksport laporan | Ya | Ya | Ya | Terhad | Terhad | Ya |

`*` Pengurusan pengguna kontraktor hanya jika dibenarkan oleh dasar akses yang diluluskan.

Semua kebenaran perlu dikuatkuasakan di server/API, bukan sekadar menyembunyikan butang di UI.

# 5. Keperluan Fungsian dan Modul

## 5.1 Modul Dashboard

Paparkan:
- Nama kontrak dan nombor perjanjian.
- Tarikh SST, tarikh mula dan tarikh tamat yang dikira.
- Baki tempoh kontrak.
- Bilangan aktiviti baseline.
- Aktiviti belum mula, sedang berjalan, dalam semakan, selesai dan lewat.
- Kemajuan keseluruhan.
- Aktiviti akan datang.
- Laporan yang belum dihantar.
- Insiden terbuka.
- PM yang akan datang.
- Notifikasi dan tindakan tertunggak.

**Business rule:** KPI mestilah dikira daripada rekod aktiviti/instances sebenar. Jangan hardcode nombor demo. Nyatakan denominator dan kaedah pengiraan progress dengan jelas.

Cadangan formula:
- `activity_progress`: nilai 0–100 yang dikemas kini dan disahkan.
- `overall_progress`: purata berwajaran berdasarkan weight aktiviti yang diluluskan.
- Jika tiada weight rasmi, gunakan purata sama rata sebagai pilihan konfigurasi dan labelkan kaedah itu.
- Aktiviti berulang perlu dinilai berdasarkan occurrence, bukan satu rekod induk sahaja.

## 5.2 Modul Contract Profile

Medan:
- Contract ID.
- Contract reference number.
- Contract title.
- Hospital / location.
- Client / agency.
- Contractor company.
- SST date.
- Contract duration (default 36 months bagi kontrak ini).
- Contract start date.
- Contract end date.
- Contract status.
- Currency / contract value (optional; bukan sumber Jadual 7).
- Contract documents.
- Contract manager.
- Notes.

Validasi:
- SST date wajib sebelum tarikh mula boleh dijana.
- Tempoh kontrak tidak boleh diubah tanpa permission dan audit.
- Tarikh tamat mesti dikira menggunakan satu kaedah tarikh yang konsisten dan diluluskan.
- Simpan tarikh asal dan tarikh yang diselaraskan jika terdapat pindaan kontrak.
- Paparkan “Belum ditetapkan” jika SST date belum dimasukkan.

**Keputusan perlu disahkan:** sama ada 36 bulan dikira sebagai tarikh SST + 36 bulan atau hari terakhir tempoh kontrak ditentukan mengikut klausa perjanjian. Jangan andaikan inclusive/exclusive date tanpa semakan kontrak penuh.

## 5.3 Modul Activity & Deliverable Management

Setiap aktiviti mempunyai:
- Activity ID / numbering asal.
- Parent group.
- Original title.
- Description / detailed work breakdown.
- Frequency.
- Duration text asal.
- Duration value and unit (jika boleh ditafsir secara pasti).
- Trigger type.
- Baseline months 1–36.
- Planned start / due date.
- Actual start / completion date.
- Status.
- Progress percentage.
- Weight (optional, approved).
- PIC and team.
- Dependencies.
- Evidence requirement.
- Remarks.
- Version / baseline reference.

Status terkawal:
- Belum Mula
- Sedang Berjalan
- Dalam Semakan
- Selesai
- Lewat
- Ditangguhkan (optional, memerlukan sebab dan kelulusan)

Jangan tandakan automatik sebagai Selesai hanya kerana tarikh tamat telah berlalu.

## 5.4 Recurrence & Activity Instance Engine

Aktiviti berulang perlu mempunyai rekod induk dan occurrence/instance berasingan.

Jenis recurrence:
- Sekali dalam kontrak.
- Setiap bulan.
- Setiap 6 bulan.
- Setiap hari / sepanjang masa.
- Bila perlu.
- Event-triggered (contohnya selepas tagging atau simulasi).
- Manual schedule (disahkan admin).

Contoh:
- Aktiviti 7 dan 8: recurrence setiap 6 bulan, duration 2 minggu.
- Aktiviti 17.1–17.9: occurrence bulanan, tempoh 2 minggu.
- Aktiviti 15.2 dan 15.3: recurrence setiap 6 bulan, tempoh 1 minggu.
- Aktiviti 18.1 dan 18.2: recurrence setiap 6 bulan, tempoh 1 bulan.
- Aktiviti 5.1 dan 5.2: “Bila perlu”, due date dikira daripada tarikh incident.
- Aktiviti 3.1: due date dikira 2 minggu selepas tarikh akhir aset tagging.
- Aktiviti 4.4: due date dikira 2 minggu selepas simulasi BCP dilaksanakan.

**Jangan jadikan semua “Sepanjang masa / Setiap hari” sebagai satu tugasan harian yang memerlukan pengguna mencipta 1,095 rekod secara manual.** Gunakan monitoring coverage / daily log / period record yang boleh dikonfigurasi. Data log boleh diagregat mengikut hari atau bulan.

## 5.5 Gantt Chart 36 Bulan

Ciri:
- Grid Bulan 1–36.
- Kumpulan aktiviti boleh expand/collapse.
- Sticky activity column dan month header.
- Zoom: 36 bulan, 12 bulan, 6 bulan.
- Filter kategori, PIC, status dan jenis recurrence.
- Legend warna.
- Klik bar untuk membuka activity details.
- Paparan baseline berbanding current approved schedule.
- Export PDF/Excel.
- Paparan perubahan jadual.
- Highlight tarikh hari ini berdasarkan SST.
- Aksesibiliti: jangan bergantung kepada warna sahaja; gunakan label/icon.

Warna Professional Blue yang dicadangkan:
- Baseline planned: biru.
- In progress: biru lebih gelap.
- Completed: hijau.
- Due soon: amber.
- Overdue: merah.
- Under review: ungu/neutral.
- Suspended: kelabu.

Warna hanya cadangan UI, bukan definisi status kontrak rasmi.

## 5.6 Tempoh Pelaksanaan & Tarikh Automatik

Simpan tempoh asal sebagai teks supaya frasa kontrak tidak hilang:
- “2 bulan selepas tarikh SST”
- “2 minggu”
- “Dalam tempoh 2 hari bekerja selepas berlaku incident”
- “Setiap hujung bulan”
- “Setiap hari”

Untuk pengiraan, gunakan struktur:
- `duration_value`
- `duration_unit` (day, business_day, week, month)
- `trigger_type` (contract_start, recurrence, event, incident, month_end, manual)
- `trigger_date`
- `calculation_rule`
- `calendar_id` (untuk business days / cuti umum jika digunakan)

Keperluan:
- Business-day calculator perlu menggunakan kalendar kerja yang ditetapkan oleh organisasi.
- Jika cuti umum tidak dimuatkan, jangan membuat pengiraan “hari bekerja” secara automatik seolah-olah tepat.
- Paparkan tarikh sasaran dan formula yang digunakan.
- Benarkan admin membuat override dengan sebab, kelulusan dan audit.
- Tarikh hasil pengiraan perlu boleh dibekukan sebagai baseline selepas diluluskan.

## 5.7 Document Management & Evidence Upload

Jenis dokumen:
- Laporan aktiviti.
- Laporan bulanan.
- Bukti PM.
- Bukti backup/restore.
- BCP / simulasi.
- SOP.
- Inventori/tagging.
- FAQ.
- Dokumen mesyuarat.
- Dokumen lain.

Metadata:
- Document ID.
- Activity / occurrence reference.
- Document type.
- File name.
- MIME type.
- File size.
- Uploaded by.
- Uploaded at.
- Version.
- Review status.
- Reviewer.
- Review comments.
- Checksum.
- Storage key (bukan public URL).

Fungsi:
- Upload, download, preview PDF.
- Versioning.
- Submit for review.
- Approve / reject / request changes.
- Comment thread.
- Access control mengikut kontrak dan role.
- Virus/malware scanning sebelum fail tersedia kepada pengguna lain.
- Had saiz dan jenis fail yang dibenarkan.
- Audit setiap akses/perubahan penting.

**Keselamatan:** dokumen kontrak dan bukti operasi hospital mungkin mengandungi maklumat sensitif. Simpan dalam private object storage atau storan dalaman yang diluluskan. Elakkan public bucket. Jangan muat naik maklumat pesakit atau data klinikal ke CIMS kecuali ada kelulusan khusus, penilaian keselamatan dan asas pemprosesan yang sah.

## 5.8 Approval Workflow

Cadangan workflow:
1. PIC menyediakan aktiviti / laporan.
2. PIC menghantar untuk semakan.
3. Pegawai ICT menerima notifikasi.
4. Pegawai ICT memilih:
   - Approve
   - Reject
   - Request Revision
5. Jika revision, rekod kembali kepada PIC.
6. Apabila approved, occurrence ditandakan selesai jika kriteria completion dipenuhi.
7. Semua keputusan dan komen disimpan dalam audit log.

Konfigurasi:
- Jenis deliverable boleh memerlukan tahap kelulusan berbeza.
- Pegawai yang menghantar tidak boleh meluluskan submission sendiri, melainkan polisi organisasi membenarkan dan tindakan itu direkod.
- Status “Selesai” tidak boleh dipaksa jika bukti wajib belum ada.

## 5.9 Auto Reminder & Notification

Saluran:
- In-app notification.
- E-mel (selepas konfigurasi SMTP/provider).
- Optional: integrasi saluran lain selepas kelulusan.

Jenis:
- Aktiviti akan datang.
- Due date hampir tiba.
- Aktiviti lewat.
- Laporan bulanan belum dihantar.
- Dokumen perlu disemak.
- Dokumen ditolak / perlu pembetulan.
- Incident report due.
- PM akan datang.
- Kontrak menghampiri tarikh tamat.

Jadual reminder dicadangkan sebagai konfigurasi (contoh 14, 7 dan 1 hari sebelum due date). Nilai ini bukan syarat kontrak dan mesti boleh diubah oleh admin.

Kawalan:
- Elakkan duplicate notification.
- Simpan notification log.
- Retry kegagalan penghantaran.
- Sediakan preference per user.
- Jangan masukkan kandungan sensitif dalam e-mel; pautkan ke sistem selepas login.

## 5.10 Incident Management

Berasaskan aktiviti 5.1 dan 5.2:
- Rekod incident.
- Planned / Unplanned Downtime.
- Tarikh dan masa berlaku.
- Sistem/perkhidmatan terjejas.
- Ringkasan kejadian.
- Pihak pelapor.
- Tindakan awal.
- Incident owner.
- Status.
- Masa laporan awal dihantar.
- Masa laporan lengkap dihantar.
- Lampiran bukti.
- Timeline tindakan.

Due-date rule daripada PDF:
- Laporan awal: dalam tempoh 2 hari bekerja selepas incident.
- Laporan lengkap: dalam tempoh 5 hari bekerja selepas incident.

Business-day calculation mesti menggunakan kalendar kerja yang diluluskan. Severity, response time, resolution time dan penalti tidak dinyatakan dalam Jadual 7; jangan cipta sebagai kontrak SLA. Jika diperlukan, konfigurasi hanya selepas dokumen SLA/kontrak lengkap disahkan.

## 5.11 SLA & KPI Monitoring

Jadual 7 menyenaraikan aktiviti operasi dan pelaporan tetapi tidak membekalkan semua threshold SLA/KPI. Oleh itu:
- Modul SLA dibina sebagai configurable framework.
- Setiap KPI mempunyai nama, unit, formula, target, threshold, measurement period, source, owner dan approval.
- Nilai target mesti dimasukkan daripada dokumen kontrak/SLA rasmi yang disahkan.
- Paparkan “Belum dikonfigurasi” jika target tiada.
- Bezakan “aktiviti dipenuhi” dengan “SLA dipenuhi”.
- Simpan historical measurements dan bukti sumber.
- Jangan jana penalti kewangan secara automatik tanpa klausa kontrak dan kelulusan.

Contoh kategori metrik yang mungkin dikonfigurasi selepas disahkan:
- Availability.
- Response / resolution time.
- Network utilization.
- CPU / memory / storage utilization.
- Backup completion.
- Restore test outcome.
- Application performance.

Ini ialah kategori cadangan berdasarkan jenis aktiviti dalam jadual, bukan threshold kontrak yang disahkan.

## 5.12 Preventive Maintenance Scheduler

Berasaskan aktiviti 18.1–18.3:
- Jadual PM setiap 6 bulan.
- Tempoh pelaksanaan satu bulan bagi aktiviti 18.1 dan 18.2.
- Laporan PM dalam tempoh 2 minggu.
- Skop 18.1: peralatan rangkaian termasuk sistem rangkaian.
- Skop 18.2: pusat data (server fizikal dan virtual, Load Balancer, SAN Storage, NAS, Firewall, UPS).
- Checklist item configurable.
- PIC / technician.
- Planned date dan actual date.
- Work performed.
- Findings.
- Recommendation.
- Evidence photos/files.
- Report submission and approval.

Jangan anggap checklist teknikal atau prosedur kerja terperinci sebagai sebahagian PDF; checklist perlu dibangunkan dan diluluskan oleh pihak teknikal.

## 5.13 Backup & Restore Monitoring

Berasaskan aktiviti 15.1–16.2:
- Onsite backup: harian, mingguan dan bulanan; tempoh setiap hari.
- Restore test: setiap 6 bulan; tempoh 1 minggu.
- Restore report onsite: setiap 6 bulan; tempoh 1 minggu.
- Onsite storage support report: setiap bulan; tempoh 1 minggu.
- Offsite monthly backup: setiap hujung bulan; tempoh 5 hari.
- Offsite storage support report: setiap bulan; tempoh 1 minggu.

Rekod minimum:
- Backup type (onsite/offsite).
- Backup period.
- Start/end timestamp.
- Result (success/failed/partial).
- Verification result.
- Exception.
- Follow-up action.
- Evidence.
- Reviewer.

Jangan simpan credential backup, encryption key atau maklumat akses infrastruktur dalam medan catatan biasa.

## 5.14 Monthly Reporting

Berasaskan aktiviti 17.1–17.9:
- Kehadiran kakitangan On-Site.
- Penyelenggaraan pembaikan dan penggantian peralatan.
- Sokongan operasi perkakasan ICT.
- Pergerakan perkakasan (beserta Unit Pinjaman).
- Antivirus dan serangan terkini (PC/Server).
- Network Utilization.
- Statistik Disk Space, CPU Utilization dan statistik pengguna.
- Capacity Planning.
- Prestasi aplikasi HIS@KKM dan PACS.

Kekerapan: setiap bulan. Tempoh: 2 minggu.

Ciri:
- Generate monthly reporting period.
- Checklist item laporan.
- Track submission per section.
- Upload report.
- Review comments.
- Consolidated monthly report.
- Missing-section warning.
- Export PDF/Excel.

## 5.15 Analytics & Reporting

Laporan:
- Contract progress summary.
- Activity status report.
- Gantt baseline vs current.
- Upcoming and overdue activities.
- Monthly compliance report.
- Six-monthly activity report.
- PM completion report.
- Incident report register.
- Backup and restore register.
- Document submission status.
- Audit/change report.

Format:
- PDF untuk laporan mesyuarat/rekod.
- XLSX untuk analisis.
- CSV untuk data interchange.

Setiap laporan perlu menunjukkan:
- Contract reference.
- Reporting period.
- Generated timestamp.
- Generated by.
- Data cut-off.
- Filter yang digunakan.
- Disclaimer jika ada data belum disahkan.

## 5.16 Audit Trail

Audit event minimum:
- Login success/failure (mengikut polisi retention).
- Create/update/archive user.
- Create/update activity.
- Schedule/baseline change.
- Status/progress change.
- Assign/reassign PIC.
- Upload/download/delete/version document.
- Submit/approve/reject report.
- Incident create/update/close.
- SLA target change.
- Export report.
- Permission change.

Audit log perlu append-only dari perspektif aplikasi. Pengguna biasa tidak boleh mengubah atau memadam audit event.

# 6. UI/UX Design System — Professional Blue

## 6.1 Prinsip reka bentuk

- Profesional, kemas dan sesuai untuk persekitaran organisasi kerajaan/hospital.
- Navigasi kiri (sidebar) dan topbar.
- Desktop-first untuk Gantt dan pengurusan data; responsive untuk tablet/mobile.
- Jadual mempunyai search, filter, sorting, pagination.
- Status menggunakan label teks bersama warna.
- Empty state, loading state, error state dan confirmation state yang jelas.
- Semua form mempunyai validation message.
- Bahasa utama UI: Bahasa Melayu; istilah teknikal kontrak boleh dikekalkan dalam Bahasa Inggeris.

## 6.2 Cadangan token warna

| Token | Hex | Kegunaan |
|---|---|---|
| Primary 900 | #12336B | Header / emphasis |
| Primary 700 | #1D4ED8 | Primary button / links |
| Primary 600 | #2563EB | Active navigation |
| Primary 100 | #DBEAFE | Highlight |
| Background | #F5F7FB | Page background |
| Surface | #FFFFFF | Cards / panels |
| Text | #172033 | Main text |
| Muted | #64748B | Secondary text |
| Success | #15803D | Completed |
| Warning | #B45309 | Due soon |
| Danger | #B91C1C | Overdue / error |
| Border | #E2E8F0 | Dividers |

Warna status mesti diuji dari segi contrast/accessibility dan tidak menjadi satu-satunya cara menyampaikan status.

## 6.3 Navigation

- Dashboard
- Profil Kontrak
- Jadual Pelaksanaan
  - Gantt 36 Bulan
  - Senarai Aktiviti
  - Kalendar
- Pengurusan Laporan
- Dokumen & Bukti
- Incident Management
- Preventive Maintenance
- Backup & Restore
- SLA & KPI
- Analitik & Laporan
- Pengguna & Peranan
- Audit Trail
- Tetapan

Menu dipaparkan mengikut permission.

## 6.4 Halaman utama

### Dashboard
- KPI cards.
- Overall progress.
- Upcoming tasks.
- Overdue tasks.
- Recent submissions.
- Incident summary.
- PM calendar.
- Contract countdown.

### Gantt
- 36-month timeline.
- Group rows.
- Filters.
- Baseline/current schedule switch.
- Activity drawer/modal.

### Activity Detail
Tabs:
- Overview.
- Schedule.
- Progress.
- Deliverables.
- Evidence.
- Comments.
- History.

### Reports
- Reporting period selector.
- Completeness checklist.
- Submission status.
- Review and approval.

# 7. Teknologi dan Seni Bina

## 7.1 Stack dipilih

- Frontend/full-stack framework: Next.js (App Router).
- Language: TypeScript (strict mode).
- UI: Tailwind CSS + component library yang konsisten.
- Database: MySQL 8.x.
- ORM: Prisma (dicadangkan).
- Authentication: Auth.js atau penyelesaian authentication setara yang disemak keselamatannya.
- Validation: Zod.
- Forms: React Hook Form + Zod.
- Tables: TanStack Table.
- Charts: Recharts atau library setara.
- Gantt: komponen custom atau library yang lesen penggunaannya disahkan.
- PDF: server-side PDF generation.
- Excel: ExcelJS atau library setara.
- File storage: private object storage / storan dalaman yang diluluskan.
- Background jobs: queue/worker untuk reminder, report generation dan recurring task generation.
- Logging: structured application logs.
- Testing: Vitest/Jest, React Testing Library, Playwright.

Versi dependency hendaklah dipilih dan dikunci semasa implementasi. Jangan menggunakan versi tidak disokong atau memasang dependency tanpa semakan maintenance, lesen dan security advisories.

## 7.2 Architecture

```text
Browser
  |
  v
Next.js App Router (UI)
  |
  +--> Server Actions / Route Handlers
  |       |
  |       +--> Authentication & RBAC
  |       +--> Validation (Zod)
  |       +--> Business Services
  |               |
  |               +--> Activity / Schedule Engine
  |               +--> Approval Workflow
  |               +--> Incident / PM / SLA Services
  |               +--> Reporting Service
  |               +--> Notification Service
  |
  +--> MySQL 8.x via Prisma
  |
  +--> Private File Storage
  |
  +--> Background Worker / Scheduler
          |
          +--> Recurrence generation
          +--> Reminder dispatch
          +--> Report jobs
```

## 7.3 Prinsip seni bina

- Server Components untuk paparan data yang tidak memerlukan interaksi client.
- Client Components hanya untuk interaksi seperti Gantt editing, filter, form dan modal.
- Semua authorization diperiksa semula di server.
- Business logic berada dalam service layer, bukan disebarkan dalam React component.
- Database transaction digunakan untuk perubahan yang melibatkan beberapa jadual.
- File metadata dalam MySQL; binary file di private storage.
- Gunakan pagination untuk senarai besar.
- Gunakan background job untuk proses berjadual.
- Gunakan UTC untuk timestamp teknikal; paparkan timezone yang ditetapkan oleh organisasi (cadangan Asia/Kuala_Lumpur).
- Simpan `created_at`, `updated_at`, `created_by`, `updated_by` pada entiti yang relevan.

# 8. Struktur Folder Next.js

Cadangan:

```text
cims/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── forgot-password/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── contracts/
│   │   ├── activities/
│   │   ├── gantt/
│   │   ├── reports/
│   │   ├── documents/
│   │   ├── incidents/
│   │   ├── preventive-maintenance/
│   │   ├── backup-restore/
│   │   ├── sla/
│   │   ├── analytics/
│   │   ├── users/
│   │   ├── audit/
│   │   └── settings/
│   ├── api/
│   │   ├── activities/
│   │   ├── occurrences/
│   │   ├── documents/
│   │   ├── reports/
│   │   ├── incidents/
│   │   └── notifications/
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── layout/
│   ├── dashboard/
│   ├── gantt/
│   ├── activities/
│   ├── forms/
│   ├── tables/
│   ├── charts/
│   └── shared/
├── lib/
│   ├── auth/
│   ├── db/
│   ├── permissions/
│   ├── validation/
│   ├── date/
│   ├── exports/
│   └── utils/
├── server/
│   ├── services/
│   ├── repositories/
│   ├── jobs/
│   └── policies/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── public/
├── docs/
│   ├── blueprint.md
│   └── api/
├── middleware.ts
├── next.config.ts
├── package.json
└── README.md
```

# 9. Reka Bentuk Database MySQL

## 9.1 Prinsip

- Primary key: UUID atau BIGINT; pilih satu pendekatan konsisten. Cadangan UUID untuk identifier luaran.
- Foreign key untuk hubungan.
- Index pada `contract_id`, `activity_id`, `status`, `due_date`, `created_at`.
- `DECIMAL` untuk nilai berangka yang memerlukan ketepatan.
- `DATE` untuk tarikh tanpa masa; `DATETIME`/timestamp untuk masa.
- Soft delete hanya untuk entiti yang sesuai; rekod audit dan transaksi kelulusan tidak dipadam.
- Simpan original text daripada Jadual 7 tanpa kehilangan wording.
- Simpan source reference (PDF page / item number) untuk traceability.

## 9.2 Jadual utama

### `organizations`
- id
- name
- organization_type
- contact_email (nullable)
- is_active
- created_at
- updated_at

### `users`
- id
- organization_id (nullable)
- name
- email (unique)
- password_hash / external_identity_id
- is_active
- last_login_at
- created_at
- updated_at

### `roles`
- id
- name
- description

### `permissions`
- id
- key
- description

### `user_roles`
- user_id
- role_id
- contract_id (nullable, jika role scoped kepada kontrak)

### `role_permissions`
- role_id
- permission_id

### `contracts`
- id
- contract_number
- title
- client_organization_id
- contractor_organization_id
- location
- sst_date
- start_date
- end_date
- duration_months
- status
- baseline_version
- timezone
- created_at
- updated_at

### `activity_groups`
- id
- contract_id
- group_code
- title
- sort_order
- parent_group_id (nullable)

### `activities`
- id
- contract_id
- group_id
- item_number (contoh “17.1”)
- title_original
- title_display
- description
- frequency_original
- duration_original
- recurrence_type
- duration_value (nullable)
- duration_unit (nullable)
- trigger_type
- baseline_months_json
- is_mandatory_baseline
- weight (nullable)
- sort_order
- source_page
- source_note
- is_active
- created_at
- updated_at

### `activity_occurrences`
- id
- activity_id
- occurrence_no
- period_label
- planned_start_date
- due_date
- actual_start_date
- completed_at
- status
- progress_percent
- assigned_to_user_id (nullable)
- assigned_team_id (nullable)
- trigger_event_id (nullable)
- schedule_version
- notes
- created_at
- updated_at

### `activity_dependencies`
- id
- predecessor_activity_id
- successor_activity_id
- dependency_type
- lag_value
- lag_unit

### `teams`
- id
- contract_id
- name

### `team_members`
- team_id
- user_id

### `documents`
- id
- contract_id
- activity_id (nullable)
- occurrence_id (nullable)
- document_type
- original_filename
- storage_key
- mime_type
- file_size
- checksum
- version_no
- uploaded_by
- uploaded_at
- review_status
- is_deleted

### `document_reviews`
- id
- document_id
- reviewer_id
- decision
- comments
- reviewed_at

### `comments`
- id
- entity_type
- entity_id
- user_id
- body
- created_at
- updated_at

### `incidents`
- id
- contract_id
- incident_reference
- incident_type (planned/unplanned)
- title
- description
- occurred_at
- reported_at
- status
- owner_user_id
- initial_report_due_at
- full_report_due_at
- initial_report_submitted_at
- full_report_submitted_at
- closed_at
- created_at
- updated_at

### `incident_updates`
- id
- incident_id
- update_type
- details
- created_by
- created_at

### `pm_plans`
- id
- contract_id
- activity_id
- occurrence_id
- scope
- planned_start
- planned_end
- actual_start
- actual_end
- status
- assigned_team_id
- findings
- recommendations

### `backup_logs`
- id
- contract_id
- activity_id
- backup_type (onsite/offsite)
- backup_frequency
- period_start
- period_end
- started_at
- completed_at
- result
- verification_result
- exception_notes
- evidence_document_id

### `sla_definitions`
- id
- contract_id
- metric_name
- description
- unit
- target_value
- comparator
- measurement_period
- source_document_id
- approved_by
- approved_at
- is_active

### `sla_measurements`
- id
- sla_definition_id
- period_start
- period_end
- actual_value
- result_status
- evidence_document_id
- measured_by
- measured_at

### `reporting_periods`
- id
- contract_id
- period_type
- period_start
- period_end
- due_date
- status

### `report_submissions`
- id
- reporting_period_id
- submitted_by
- submitted_at
- status
- reviewer_id
- reviewed_at
- review_comments
- document_id

### `notifications`
- id
- user_id
- notification_type
- title
- message
- entity_type
- entity_id
- read_at
- sent_at
- delivery_channel
- delivery_status

### `audit_logs`
- id
- contract_id
- actor_user_id
- action
- entity_type
- entity_id
- before_json
- after_json
- ip_address (jika dibenarkan)
- user_agent (jika dibenarkan)
- created_at

### `schedule_change_requests`
- id
- contract_id
- requested_by
- change_summary
- reason
- proposed_changes_json
- meeting_reference
- status
- reviewed_by
- decision_at
- created_at

### `calendar_holidays`
- id
- calendar_name
- holiday_date
- description
- jurisdiction
- is_active

### `system_settings`
- id
- setting_key
- setting_value_json
- updated_by
- updated_at

## 9.3 Hubungan utama

```text
Contract
 ├── Activity Groups
 │    └── Activities
 │         ├── Activity Occurrences
 │         ├── Dependencies
 │         ├── Documents
 │         └── PM Plans
 ├── Users / Teams
 ├── Incidents
 ├── Reporting Periods
 │    └── Report Submissions
 ├── SLA Definitions
 │    └── SLA Measurements
 ├── Schedule Change Requests
 ├── Notifications
 └── Audit Logs
```

## 9.4 Database constraints

- `contracts.contract_number` unique.
- `users.email` unique (case-insensitive handling).
- `activities` unique pada `(contract_id, item_number, baseline_version)` atau gunakan version table yang berasingan.
- `activity_occurrences` unique pada `(activity_id, occurrence_no)`.
- `progress_percent` antara 0 dan 100.
- `due_date >= planned_start_date` jika kedua-duanya wujud.
- `documents.file_size > 0`.
- Foreign key dengan delete behavior yang disengajakan; elakkan cascade delete untuk rekod audit, submission dan dokumen rasmi.
- Status menggunakan enum atau lookup table; perubahan status direkodkan.

# 10. API Specification

Semua endpoint perlu:
- Menggunakan authentication.
- Menguatkuasakan RBAC.
- Validate request dengan Zod.
- Mengembalikan response JSON konsisten.
- Menggunakan pagination untuk collection.
- Menggunakan transaction untuk operasi multi-table.
- Mengembalikan error code yang konsisten.
- Tidak mendedahkan stack trace atau data sensitif.

## 10.1 Contract
- `GET /api/contracts`
- `POST /api/contracts`
- `GET /api/contracts/:contractId`
- `PATCH /api/contracts/:contractId`
- `GET /api/contracts/:contractId/summary`

## 10.2 Activities
- `GET /api/contracts/:contractId/activities`
- `POST /api/contracts/:contractId/activities`
- `GET /api/activities/:activityId`
- `PATCH /api/activities/:activityId`
- `POST /api/activities/:activityId/assign`
- `POST /api/activities/:activityId/occurrences/generate`

## 10.3 Occurrences / Schedule
- `GET /api/activities/:activityId/occurrences`
- `POST /api/occurrences`
- `PATCH /api/occurrences/:occurrenceId`
- `POST /api/occurrences/:occurrenceId/start`
- `POST /api/occurrences/:occurrenceId/submit`
- `POST /api/occurrences/:occurrenceId/approve`
- `POST /api/occurrences/:occurrenceId/reject`
- `GET /api/contracts/:contractId/gantt`

## 10.4 Documents
- `POST /api/documents/upload-url` (jika menggunakan signed upload)
- `POST /api/documents/complete-upload`
- `GET /api/documents/:documentId`
- `GET /api/documents/:documentId/download`
- `POST /api/documents/:documentId/review`
- `POST /api/documents/:documentId/new-version`

## 10.5 Incident
- `GET /api/incidents`
- `POST /api/incidents`
- `GET /api/incidents/:incidentId`
- `PATCH /api/incidents/:incidentId`
- `POST /api/incidents/:incidentId/initial-report`
- `POST /api/incidents/:incidentId/full-report`
- `POST /api/incidents/:incidentId/close`

## 10.6 PM / Backup / SLA
- `GET /api/pm-plans`
- `POST /api/pm-plans`
- `PATCH /api/pm-plans/:id`
- `GET /api/backup-logs`
- `POST /api/backup-logs`
- `GET /api/sla/definitions`
- `POST /api/sla/definitions`
- `POST /api/sla/measurements`

## 10.7 Reports / Audit
- `GET /api/reports/contract-summary`
- `GET /api/reports/monthly`
- `GET /api/reports/activity-status`
- `GET /api/reports/overdue`
- `GET /api/audit-logs`

Endpoint sebenar boleh menggunakan Route Handlers atau Server Actions mengikut reka bentuk, tetapi authorization dan validation mesti konsisten.

# 11. Business Rules

1. Jadual baseline asal disimpan sebagai versi tidak berubah.
2. Aktiviti baseline tidak boleh dipadam oleh pengguna biasa.
3. Perubahan jadual mesti mempunyai sebab dan rekod kelulusan.
4. Aktiviti “Bila perlu” hanya menghasilkan occurrence apabila trigger berlaku.
5. Tempoh “hari bekerja” memerlukan kalendar kerja yang disahkan.
6. Tempoh “2 minggu” tidak boleh ditafsir sebagai 14 hari bekerja; sistem perlu mengikut definisi tempoh kontrak yang disahkan.
7. “Setiap 6 bulan” recurrence dikira dari anchor date yang diluluskan, bukan secara rawak dari tarikh server.
8. Laporan awal dan lengkap insiden dikaitkan dengan incident yang sama.
9. Aktiviti berulang mempunyai status per occurrence.
10. Satu occurrence hanya boleh dianggap selesai selepas kriteria completion dipenuhi.
11. Dokumen yang ditolak perlu kekal dalam sejarah.
12. Perubahan status, tarikh, PIC dan progress perlu diaudit.
13. SLA tanpa target rasmi dipaparkan sebagai belum dikonfigurasi.
14. Baki kontrak dikira daripada tarikh mula/tamat yang telah disahkan.
15. Tarikh dan masa dipaparkan dalam timezone organisasi.
16. Semua eksport menghormati permission pengguna.
17. Aktiviti yang lewat perlu dibezakan daripada aktiviti yang belum disahkan; jangan auto-close.
18. Perubahan tarikh trigger perlu mengira semula tarikh berkaitan hanya selepas confirmation/approval mengikut polisi.

# 12. Security, Privacy & Governance

Minimum:
- HTTPS/TLS.
- Password hashing menggunakan algoritma moden melalui library yang diselenggara.
- MFA untuk akaun berprivilege jika infrastruktur menyokong.
- Session expiry dan secure cookie.
- Rate limiting login dan endpoint sensitif.
- CSRF protection jika relevan dengan mekanisme auth.
- Input validation dan output encoding.
- SQL injection protection melalui ORM/parameterized query.
- Upload allowlist, file size limits, malware scanning.
- Private storage dan signed URL berjangka pendek.
- Least privilege.
- Secrets dalam environment/secret manager, bukan repository.
- Database backup dan restore drill.
- Audit log.
- Dependency scanning dan patch management.
- Error monitoring tanpa data sensitif.
- Data retention dan disposal policy yang diluluskan.
- Security assessment sebelum production.

Konteks hospital:
- Jangan masukkan data pesakit, imej perubatan, laporan klinikal atau maklumat pengenalan pesakit ke CIMS secara lalai.
- Jangan sambungkan CIMS kepada rangkaian/sistem klinikal tanpa kelulusan ICT dan keselamatan.
- Gunakan data ujian yang tidak mengenal pasti individu.
- Sahkan klasifikasi maklumat, lokasi hosting, akses vendor, retention dan proses insiden keselamatan dengan pihak berkuasa organisasi.

# 13. Non-Functional Requirements

## Performance
- Dashboard biasa: sasaran awal < 3 saat pada rangkaian dan data ujian yang ditetapkan.
- Senarai aktiviti menggunakan pagination.
- Gantt perlu virtualize atau optimize jika bilangan occurrence besar.
- Export besar dijalankan sebagai background job.

## Availability & Recovery
- Tetapkan sasaran availability hanya selepas keperluan hosting diluluskan.
- Tetapkan RPO/RTO berdasarkan polisi organisasi; jangan mereka nilai kontrak.
- Backup database secara berkala.
- Uji proses restore secara berkala.

## Accessibility
- Keyboard navigation.
- Label untuk form controls.
- Focus state jelas.
- Contrast memadai.
- Status bukan warna sahaja.

## Maintainability
- TypeScript strict.
- Lint/format.
- Modular service layer.
- Migration versioning.
- Automated tests.
- Dokumentasi setup dan deployment.

# 14. Testing Strategy

## Unit tests
- Date calculation.
- Business-day calculation.
- Recurrence generation.
- Progress aggregation.
- Permission policies.
- Status transition rules.
- SLA metric calculation.

## Integration tests
- Database repositories.
- Contract CRUD.
- Activity and occurrence generation.
- Document metadata and permission.
- Approval workflow.
- Incident due date.
- Notification job.
- Audit log creation.

## End-to-end tests
1. Admin login.
2. Create contract and enter SST date.
3. Import/verify baseline activities.
4. Generate schedule occurrences.
5. Contractor updates progress.
6. Contractor uploads evidence.
7. Pegawai ICT requests revision.
8. Contractor resubmits.
9. Pegawai ICT approves.
10. Dashboard reflects approved progress.
11. Export monthly report.
12. Unauthorized user is blocked.
13. Schedule change creates change request and audit record.

## UAT scenarios
- Validate all activity names and numbering against PDF.
- Validate frequency and duration text.
- Validate 36-month Gantt.
- Validate event-triggered deadlines.
- Validate monthly and six-monthly occurrences.
- Validate role permissions.
- Validate PDF/Excel output.
- Validate document access restrictions.
- Validate audit history.

# 15. Development Roadmap & AI Coding Instructions

Pembangunan mesti dibuat secara berperingkat. AI coding agent tidak boleh menjana keseluruhan sistem dalam satu langkah tanpa menguji setiap fasa.

## Fasa 0 — Repository & project setup
Deliverables:
- Next.js App Router.
- TypeScript strict.
- Tailwind CSS.
- ESLint/formatter.
- Environment validation.
- Basic app shell.
- README.

AI coding prompt:
> Baca blueprint.md sepenuhnya. Sediakan projek Next.js App Router menggunakan TypeScript strict dan Tailwind CSS. Bina app shell Professional Blue dengan sidebar dan topbar responsive. Jangan bina modul perniagaan dahulu. Sediakan struktur folder, environment example, lint dan typecheck. Pastikan `npm run build` berjaya.

Acceptance:
- App boleh run.
- Responsive shell wujud.
- Typecheck/lint/build berjaya.
- Tiada secret dalam source.

## Fasa 1 — Database & authentication
Deliverables:
- MySQL connection.
- Prisma schema dan migration.
- Seed roles.
- Login/logout.
- Session management.
- RBAC middleware/policies.

AI coding prompt:
> Implementasikan Prisma + MySQL berdasarkan seksyen Database Design. Bina migration, seed roles/permissions dan authentication. Implementasikan authorization di server untuk setiap operasi. Sediakan tests bagi role access. Jangan gunakan mock authentication dalam production path.

Acceptance:
- Migration fresh berjaya.
- User boleh login/logout.
- Unauthorized request ditolak di server.
- Password tidak disimpan plaintext.

## Fasa 2 — Contract profile & baseline import
Deliverables:
- Contract CRUD.
- Contract profile.
- SST date.
- Baseline import Jadual 7.
- Source page/reference.
- Baseline versioning.

AI coding prompt:
> Bina Contract Profile dan import baseline Jadual 7. Kekalkan item number, nama aktiviti, kekerapan dan tempoh asal seperti PDF. Simpan source page dan baseline version. Jangan menokok tambah nilai SLA atau tarikh tepat yang tidak dinyatakan. Sediakan import validation report dan tests.

Acceptance:
- Semua aktiviti dan subaktiviti Jadual 7 boleh dijejak.
- Wording asal boleh dilihat.
- SST belum diisi dipaparkan sebagai belum ditetapkan.
- Baseline asal tidak boleh dipadam oleh role biasa.

## Fasa 3 — Schedule engine & Gantt
Deliverables:
- Activity CRUD.
- Recurrence engine.
- Activity occurrences.
- Date calculation.
- 36-month Gantt.
- Baseline/current schedule comparison.
- Change request.

AI coding prompt:
> Implementasikan schedule engine untuk sekali, bulanan, enam bulanan, berterusan, bila perlu dan event-triggered. Kekalkan tempoh asal sebagai teks. Kira tarikh hanya apabila trigger dan peraturan kalendar tersedia. Bina Gantt 36 bulan dengan filter dan activity detail drawer. Semua perubahan baseline melalui change request dan audit log.

Acceptance:
- Recurrence tidak menghasilkan duplicate occurrence.
- Bulan baseline sepadan dengan data yang disahkan.
- Event-triggered due date berfungsi.
- Gantt boleh filter dan memaparkan status.
- Perubahan jadual direkod.

## Fasa 4 — Activity tracking & workflow
Deliverables:
- PIC assignment.
- Status/progress.
- Comments.
- Submit/review/approve/reject.
- History.

AI coding prompt:
> Bina activity tracking dan approval workflow. Status dan progress perlu disimpan per occurrence. Implementasikan transition validation dan audit. Pastikan submitter tidak boleh meluluskan submission sendiri kecuali polisi eksplisit membenarkan.

Acceptance:
- Status transition diuji.
- Komen dan keputusan disimpan.
- Progress dashboard berdasarkan data sebenar.

## Fasa 5 — Document management
Deliverables:
- Secure upload.
- Private storage.
- Document versioning.
- Review workflow.
- Download authorization.

AI coding prompt:
> Implementasikan pengurusan dokumen dengan private storage, metadata MySQL, file allowlist, size validation, checksum dan versioning. Semua download memerlukan authorization. Jangan gunakan public bucket atau public file URL.

Acceptance:
- Pengguna tanpa akses tidak boleh download.
- Versi terdahulu kekal.
- Dokumen boleh dikaitkan dengan activity occurrence.
- Audit upload/download/review direkod.

## Fasa 6 — Incident, PM, backup & restore
Deliverables:
- Incident register.
- Initial/full incident report deadlines.
- PM scheduler.
- Backup logs.
- Restore test logs.

AI coding prompt:
> Bina Incident Management berdasarkan tempoh laporan awal 2 hari bekerja dan laporan lengkap 5 hari bekerja selepas incident. Gunakan business calendar yang boleh dikonfigurasi. Bina PM scheduler setiap 6 bulan dan modul backup/restore berdasarkan aktiviti Jadual 7. Jangan cipta severity atau SLA target yang tidak dibekalkan.

Acceptance:
- Incident deadline calculation diuji.
- PM occurrences dijana mengikut anchor yang diluluskan.
- Backup/restore evidence boleh dilampirkan.

## Fasa 7 — SLA/KPI, reminder & notifications
Deliverables:
- Configurable SLA definitions.
- Measurements.
- Reminder jobs.
- Notification centre.
- Email integration (jika konfigurasi tersedia).

AI coding prompt:
> Bina configurable SLA/KPI module. Jangan seed target kontrak tanpa dokumen sumber. Bina reminder scheduler dengan threshold configurable dan notification log. Pastikan job idempotent, retry terkawal dan tidak menghantar duplicate reminder.

Acceptance:
- SLA tanpa target ditanda belum dikonfigurasi.
- Reminder tidak duplicate.
- Notification delivery direkod.
- Pengguna hanya menerima notifikasi yang dibenarkan.

## Fasa 8 — Reporting & analytics
Deliverables:
- Monthly report.
- Activity status.
- Overdue report.
- Gantt export.
- PDF/Excel/CSV.
- Dashboard analytics.

AI coding prompt:
> Bina reporting service untuk laporan bulanan, status aktiviti, overdue, PM, incident, backup/restore dan contract summary. Setiap laporan mesti memaparkan reporting period, generated timestamp, generated by dan data cut-off. Export mesti mematuhi RBAC.

Acceptance:
- Data laporan sepadan dengan database.
- Export diuji.
- Tiada data daripada kontrak lain terdedah.

## Fasa 9 — Audit, security hardening & UAT
Deliverables:
- Audit log coverage.
- Security review.
- Performance checks.
- Backup/restore test.
- UAT checklist.
- Production deployment guide.

AI coding prompt:
> Audit keseluruhan aplikasi berdasarkan blueprint.md. Semak authorization, validation, upload security, secrets, logging, audit coverage, database migrations, backup/restore, accessibility dan performance. Jalankan unit, integration dan E2E tests. Sediakan senarai risiko yang masih terbuka. Jangan tandakan production-ready jika terdapat isu kritikal.

Acceptance:
- Tiada isu security kritikal/tinggi yang belum ditangani tanpa penerimaan risiko formal.
- UAT diluluskan.
- Backup/restore diuji.
- Runbook dan rollback plan tersedia.

# 16. Definition of Done

Satu modul hanya dianggap selesai jika:
- Requirements dipetakan kepada implementasi.
- Permission server-side dilaksanakan.
- Validation dan error handling tersedia.
- Unit/integration/E2E test yang relevan lulus.
- Audit log dibuat untuk tindakan penting.
- UI mempunyai loading, empty, success dan error states.
- Responsive dan boleh diakses.
- Dokumentasi dikemas kini.
- Tiada secret atau data sensitif dalam repository/log.
- Build production berjaya.

# 17. Deployment & Operations

Sebelum production:
- Tentukan hosting environment yang diluluskan organisasi.
- Sahkan lokasi data dan keperluan data residency.
- Sediakan domain dan TLS.
- Sediakan MySQL managed/self-hosted yang diluluskan.
- Sediakan private object storage.
- Sediakan secret manager.
- Sediakan backup policy.
- Sediakan monitoring dan alert.
- Sediakan migration/rollback procedure.
- Sediakan staging/UAT.
- Jalankan security assessment.
- Dapatkan sign-off pemilik sistem dan pihak ICT/security berkaitan.

Environment variables contoh (gunakan nilai placeholder sahaja):
```env
NODE_ENV=development
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/cims"
AUTH_SECRET="REPLACE_WITH_SECRET"
APP_BASE_URL="http://localhost:3000"
STORAGE_ENDPOINT=""
STORAGE_BUCKET=""
STORAGE_ACCESS_KEY=""
STORAGE_SECRET_KEY=""
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASSWORD=""
```

Jangan commit `.env` sebenar. Sediakan `.env.example` sahaja.

# 18. Risiko dan Keputusan Yang Masih Memerlukan Pengesahan

| Perkara | Mengapa perlu disahkan | Pemilik keputusan |
|---|---|---|
| Tarikh SST sebenar | Asas semua pengiraan 36 bulan | Admin kontrak |
| Kaedah kira tarikh tamat | Perlu ikut klausa kontrak penuh | Pentadbir kontrak |
| Kalendar hari bekerja/cuti | Penting untuk deadline incident | Hospital/kontraktor |
| Tarikh anchor recurrence | Menentukan kitaran 6 bulanan | Pegawai ICT |
| Baseline bulan bagi setiap item | Perlu semakan visual PDF dan jadual kerja | Pegawai ICT |
| SLA target dan threshold | Tidak dibekalkan sepenuhnya dalam Jadual 7 | Pemilik kontrak |
| Workflow kelulusan | Perlu selaras dengan tadbir urus | Hospital |
| Retention dokumen/audit | Keperluan rekod dan polisi | ICT/rekod |
| Hosting dan lokasi data | Keperluan keselamatan | ICT/security |
| Integrasi monitoring | Memerlukan akses dan kelulusan | ICT |
| Nilai pemberat progress | Tidak dinyatakan dalam PDF | Pemilik kontrak |
| Format laporan rasmi | Perlu template yang diluluskan | Pegawai ICT |

# 19. Seed Data & Import Quality Checklist

Semasa mengimport Jadual 7:
- [ ] Simpan no. perjanjian KKM-272/2025/ICT.
- [ ] Simpan tempoh 36 bulan.
- [ ] Simpan nama kontrak dan pihak yang dinamakan.
- [ ] Simpan semua nombor aktiviti asal termasuk subnombor.
- [ ] Simpan tajuk aktiviti asal tanpa parafrasa.
- [ ] Simpan kekerapan asal.
- [ ] Simpan tempoh asal.
- [ ] Simpan kategori kumpulan.
- [ ] Simpan baseline months dari grid 36 bulan setelah disahkan.
- [ ] Tandakan aktiviti berterusan.
- [ ] Tandakan aktiviti bulanan.
- [ ] Tandakan recurrence enam bulanan.
- [ ] Tandakan event-triggered activities.
- [ ] Simpan page reference PDF.
- [ ] Jalankan reconciliation report antara jumlah item PDF dan database.
- [ ] Minta Pegawai ICT menyemak dan mengesahkan import sebelum baseline dikunci.

# 20. Arahan Induk untuk AI Coding Agent

Gunakan arahan ini apabila memulakan sesi pembangunan:

> Anda ialah Senior Full-Stack Engineer dan Solution Architect untuk projek CIMS. Baca keseluruhan `blueprint.md` sebelum membuat perubahan.
>
> Stack wajib: Next.js App Router, TypeScript strict, MySQL, Prisma dan UI Professional Blue.
>
> Prinsip:
> 1. Ikut blueprint dan jangan reka fakta kontrak.
> 2. Kekalkan wording, nombor aktiviti, kekerapan dan tempoh daripada Jadual 7.
> 3. Bezakan requirement sumber dengan cadangan teknikal.
> 4. Jangan cipta SLA threshold, penalti, tarikh SST atau approval authority.
> 5. Semua operasi sensitif mesti mempunyai server-side authorization.
> 6. Semua perubahan penting mesti diaudit.
> 7. Gunakan database migrations dan tests.
> 8. Jangan simpan dokumen sensitif secara public.
> 9. Bina satu fasa pada satu masa mengikut Development Roadmap.
> 10. Sebelum menulis kod, nyatakan fasa, fail yang akan diwujudkan/diubah dan acceptance criteria.
> 11. Selepas implementasi, jalankan typecheck, lint, tests dan production build.
> 12. Laporkan isu, andaian dan keputusan yang memerlukan pengesahan manusia.
>
> Jangan meneruskan ke fasa seterusnya jika acceptance criteria fasa semasa gagal. Jangan memadam atau menulis semula data baseline tanpa proses change request dan kelulusan.

# 21. Rujukan Sumber

Dokumen sumber utama:
- `JADUAL 7 - JADUAL PELAKSANAAN PERKHIDMATAN.pdf`
- Halaman 1: Nota kontrak, aktiviti 1 hingga 10.3.
- Halaman 2: Aktiviti 10.4 hingga 14.6.
- Halaman 3: Aktiviti 15.1 hingga 20.2.

Blueprint ini ialah dokumen spesifikasi pembangunan, bukan pindaan kepada kontrak. Jika terdapat percanggahan, dokumen kontrak/SST/variasi rasmi dan keputusan bertulis yang diluluskan hendaklah mengatasi tafsiran atau konfigurasi dalam aplikasi.
