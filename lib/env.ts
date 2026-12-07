import { z } from "zod";

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .refine(
      (val) =>
        val.startsWith("mongodb://") || val.startsWith("mongodb+srv://"),
      {
        message:
          "DATABASE_URL mesti menggunakan format sambungan MongoDB (mongodb:// atau mongodb+srv://)",
      }
    )
    .optional(),
  AUTH_SECRET: z.string().min(1).optional(),
  APP_BASE_URL: z.string().url().default("http://localhost:3000"),
  STORAGE_ENDPOINT: z.string().optional().default(""),
  STORAGE_BUCKET: z.string().optional().default(""),
  STORAGE_ACCESS_KEY: z.string().optional().default(""),
  STORAGE_SECRET_KEY: z.string().optional().default(""),
  SMTP_HOST: z.string().optional().default(""),
  SMTP_PORT: z.string().optional().default(""),
  SMTP_USER: z.string().optional().default(""),
  SMTP_PASSWORD: z.string().optional().default(""),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/**
 * Parses and validates server environment variables using Zod.
 * Required runtime secrets (such as DATABASE_URL and AUTH_SECRET)
 * will be enforced strictly starting in Phase 1.
 */
export function getServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const formatted = parsed.error.flatten().fieldErrors;
    throw new Error(
      `Konfigurasi environment tidak sah: ${JSON.stringify(formatted)}`
    );
  }
  return parsed.data;
}
