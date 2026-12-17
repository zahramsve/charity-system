/**
 * Login settings come from environment variables (see .env.example).
 *
 * In development the values from .env.example are used when nothing is set,
 * so `npm run dev` works right away. In production every variable is required.
 */

export interface AuthConfig {
  adminEmail: string
  adminPassword: string
  adminName: string
  secret: string
}

// Same values as .env.example. Development only.
const DEVELOPMENT_DEFAULTS: AuthConfig = {
  adminEmail: "admin@example.com",
  adminPassword: "charity-dev-1405",
  adminName: "مدیر سیستم",
  secret: "development-only-secret-do-not-use-in-production",
}

const MIN_SECRET_LENGTH = 32

/** Returns null when login is not configured (production without the required variables) */
export function getAuthConfig(): AuthConfig | null {
  const fromEnv = {
    adminEmail: process.env.ADMIN_EMAIL?.trim().toLowerCase(),
    adminPassword: process.env.ADMIN_PASSWORD,
    adminName: process.env.ADMIN_NAME?.trim(),
    secret: process.env.AUTH_SECRET,
  }

  if (process.env.NODE_ENV !== "production") {
    return {
      adminEmail: fromEnv.adminEmail || DEVELOPMENT_DEFAULTS.adminEmail,
      adminPassword: fromEnv.adminPassword || DEVELOPMENT_DEFAULTS.adminPassword,
      adminName: fromEnv.adminName || DEVELOPMENT_DEFAULTS.adminName,
      secret: fromEnv.secret || DEVELOPMENT_DEFAULTS.secret,
    }
  }

  if (!fromEnv.adminEmail || !fromEnv.adminPassword || !fromEnv.secret) return null
  if (fromEnv.secret.length < MIN_SECRET_LENGTH) return null
  return {
    adminEmail: fromEnv.adminEmail,
    adminPassword: fromEnv.adminPassword,
    adminName: fromEnv.adminName || "مدیر سیستم",
    secret: fromEnv.secret,
  }
}
