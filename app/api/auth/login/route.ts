import { createHash, timingSafeEqual } from "node:crypto"
import { NextResponse, type NextRequest } from "next/server"
import { getAuthConfig } from "@/lib/auth/config"
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE_SECONDS } from "@/lib/auth/session"

// Simple in-memory limit on failed attempts per IP. Resets when the server restarts;
// use a shared store (e.g. Redis) when running more than one server.
const MAX_FAILED_ATTEMPTS = 5
const LOCK_WINDOW_MS = 15 * 60 * 1000
const failedAttempts = new Map<string, { count: number; firstAt: number }>()

function clientIp(request: NextRequest): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
}

/** Compare two strings without leaking how many characters matched */
function safeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest()
  const hashB = createHash("sha256").update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export async function POST(request: NextRequest) {
  const config = getAuthConfig()
  if (!config) {
    return NextResponse.json(
      { error: "ورود پیکربندی نشده است. متغیرهای ADMIN_EMAIL، ADMIN_PASSWORD و AUTH_SECRET را تنظیم کنید." },
      { status: 500 },
    )
  }

  const ip = clientIp(request)
  const attempts = failedAttempts.get(ip)
  if (attempts && Date.now() - attempts.firstAt < LOCK_WINDOW_MS && attempts.count >= MAX_FAILED_ATTEMPTS) {
    return NextResponse.json(
      { error: "تعداد تلاش‌های ناموفق زیاد است. ۱۵ دقیقه‌ی دیگر دوباره امتحان کنید." },
      { status: 429 },
    )
  }

  let email = ""
  let password = ""
  try {
    const body = (await request.json()) as { email?: unknown; password?: unknown }
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
    password = typeof body.password === "string" ? body.password : ""
  } catch {
    return NextResponse.json({ error: "درخواست نامعتبر است" }, { status: 400 })
  }

  // Check both values every time so a wrong email takes as long as a wrong password
  const emailMatches = safeEqual(email, config.adminEmail)
  const passwordMatches = safeEqual(password, config.adminPassword)

  if (!emailMatches || !passwordMatches) {
    const current = attempts && Date.now() - attempts.firstAt < LOCK_WINDOW_MS ? attempts : { count: 0, firstAt: Date.now() }
    failedAttempts.set(ip, { ...current, count: current.count + 1 })
    return NextResponse.json({ error: "ایمیل یا رمز عبور اشتباه است" }, { status: 401 })
  }

  failedAttempts.delete(ip)
  const token = await createSessionToken({ email: config.adminEmail, name: config.adminName }, config.secret)
  const response = NextResponse.json({ name: config.adminName, email: config.adminEmail })
  response.cookies.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  })
  return response
}
