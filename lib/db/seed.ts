import { getDb } from "./mongodb";
import { hashPassword } from "../auth/password";
import type { UserRole } from "../auth/permissions";
import { CONTRACT_PROFILE, JADUAL_7_ACTIVITIES } from "../data/jadual7";

const SEED_USERS: Array<{
  name: string;
  email: string;
  role: UserRole;
  organization: string;
}> = [
  {
    name: "Pentadbir Sistem",
    email: "sysadmin@cims.local",
    role: "sysadmin",
    organization: "KKM / HRPB Ipoh",
  },
  {
    name: "Pentadbir Kontrak Hospital",
    email: "admin@cims.local",
    role: "admin_hospital",
    organization: "Hospital Raja Permaisuri Bainun",
  },
  {
    name: "Pegawai ICT HRPB",
    email: "ict@cims.local",
    role: "pegawai_ict",
    organization: "Unit Teknologi Maklumat HRPB",
  },
  {
    name: "Pengurus Kontraktor",
    email: "contractor@cims.local",
    role: "contractor_manager",
    organization: "Examedia Solutions Sdn. Bhd.",
  },
  {
    name: "PIC Teknikal Kontraktor",
    email: "pic@cims.local",
    role: "contractor_pic",
    organization: "Examedia Solutions Sdn. Bhd.",
  },
  {
    name: "Juruaudit / Pemerhati",
    email: "auditor@cims.local",
    role: "viewer",
    organization: "Kementerian Kesihatan Malaysia",
  },
];

const DEFAULT_SLA_METRICS = [
  "Availability",
  "Response / resolution time",
  "Network utilization",
  "CPU / memory / storage utilization",
  "Backup completion",
  "Restore test outcome",
  "Application performance",
];

let seedPromise: Promise<void> | null = null;

async function runSeed(): Promise<void> {
  const db = await getDb();

  await Promise.all([
    db.collection("users").createIndex({ email: 1 }, { unique: true }),
    db
      .collection("contracts")
      .createIndex({ contractNumber: 1 }, { unique: true }),
    db
      .collection("activities")
      .createIndex(
        { contractNumber: 1, itemNumber: 1 },
        { unique: true }
      ),
    db.collection("auditLogs").createIndex({ createdAt: -1 }),
    db.collection("incidents").createIndex({ occurredAt: -1 }),
  ]);

  const existingContract = await db
    .collection("contracts")
    .findOne({ contractNumber: CONTRACT_PROFILE.contractNumber });

  if (!existingContract) {
    await db.collection("contracts").insertOne({
      contractNumber: CONTRACT_PROFILE.contractNumber,
      title: CONTRACT_PROFILE.title,
      client: CONTRACT_PROFILE.client,
      contractor: CONTRACT_PROFILE.contractor,
      location: CONTRACT_PROFILE.location,
      durationMonths: CONTRACT_PROFILE.durationMonths,
      sstDate: null,
      startDate: null,
      endDate: null,
      endDateRule: "exclusive",
      status: "Belum Mula",
      timezone: CONTRACT_PROFILE.timezone,
      notes: "",
      updatedBy: "system",
      updatedAt: new Date(),
    });
  }

  const activityCount = await db
    .collection("activities")
    .countDocuments({ contractNumber: CONTRACT_PROFILE.contractNumber });

  if (activityCount === 0) {
    const now = new Date();
    await db.collection("activities").insertMany(
      JADUAL_7_ACTIVITIES.map((item, idx) => ({
        contractNumber: CONTRACT_PROFILE.contractNumber,
        itemNumber: item.itemNumber,
        groupCode: item.groupCode,
        titleOriginal: item.titleOriginal,
        frequencyOriginal: item.frequencyOriginal,
        durationOriginal: item.durationOriginal,
        recurrenceType: item.recurrenceType,
        sourcePage: item.sourcePage,
        isMandatoryBaseline: true,
        baselineMonths: item.baselineMonths,
        sortOrder: idx + 1,
        status: "not_started",
        progressPercent: 0,
        picName: "",
        notes: "",
        updatedBy: "system",
        updatedAt: now,
      }))
    );
  }

  const userCount = await db.collection("users").countDocuments();
  if (userCount === 0) {
    const defaultPassHash = hashPassword("Cims@2026!");
    const now = new Date();
    await db.collection("users").insertMany(
      SEED_USERS.map((u) => ({
        ...u,
        passwordHash: defaultPassHash,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      }))
    );
  }

  const slaCount = await db
    .collection("slaDefinitions")
    .countDocuments({ contractNumber: CONTRACT_PROFILE.contractNumber });

  if (slaCount === 0) {
    const now = new Date();
    await db.collection("slaDefinitions").insertMany(
      DEFAULT_SLA_METRICS.map((metricName) => ({
        contractNumber: CONTRACT_PROFILE.contractNumber,
        metricName,
        unit: "",
        targetValue: "",
        measurementPeriod: "",
        status: "unconfigured",
        updatedBy: "system",
        updatedAt: now,
      }))
    );
  }
}

export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runSeed().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
}
