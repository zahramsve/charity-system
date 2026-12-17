import { NextResponse, type NextRequest } from "next/server"
import { getAuthConfig } from "@/lib/auth/config"
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session"

// Pages and API routes anyone can open without signing in
const PUBLIC_PATHS = ["/login", "/api/auth/login"]

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const isPublic = PUBLIC_PATHS.includes(pathname)

  const config = getAuthConfig()
  const user = config ? await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value, config.secret) : null

  // Already signed in: skip the login page
  if (user && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url))
  }

  if (user || isPublic) return NextResponse.next()

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "وارد نشده‌اید" }, { status: 401 })
  }

  // Send the user to the login page and back to this page afterwards
  const loginUrl = new URL("/login", request.url)
  if (pathname !== "/") loginUrl.searchParams.set("from", pathname + search)
  const response = NextResponse.redirect(loginUrl)
  // Clear a cookie that is expired or no longer valid
  if (request.cookies.has(SESSION_COOKIE)) response.cookies.delete(SESSION_COOKIE)
  return response
}

export const config = {
  matcher: [
    // Everything except Next.js internals and files in public/ (images, icons, etc.)
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|webp|ico)$).*)",
  ],
}
