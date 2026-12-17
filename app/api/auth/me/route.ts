import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { getAuthConfig } from "@/lib/auth/config"
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session"

/** The signed-in user, used by the sidebar */
export async function GET() {
  const config = getAuthConfig()
  const cookieStore = await cookies()
  const user = config ? await verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value, config.secret) : null
  if (!user) return NextResponse.json({ error: "وارد نشده‌اید" }, { status: 401 })
  return NextResponse.json(user)
}
