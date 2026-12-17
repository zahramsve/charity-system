/**
 * Signed session cookie. Works in proxy.ts and in route handlers
 * because it only uses the Web Crypto API.
 *
 * Token format: base64url(JSON payload) + "." + base64url(HMAC-SHA256 signature)
 */

export const SESSION_COOKIE = "charity_session"
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 8 // 8 hours

export interface SessionUser {
  email: string
  name: string
}

interface SessionPayload extends SessionUser {
  /** Expiry time in seconds since 1970 */
  exp: number
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function toBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function fromBase64Url(text: string): Uint8Array<ArrayBuffer> {
  const base64 = text.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (text.length % 4)) % 4)
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function importKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ])
}

export async function createSessionToken(user: SessionUser, secret: string): Promise<string> {
  const payload: SessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  }
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)))
  const signature = await crypto.subtle.sign("HMAC", await importKey(secret), encoder.encode(body))
  return `${body}.${toBase64Url(new Uint8Array(signature))}`
}

/** Returns the signed-in user, or null when the token is missing, tampered with or expired */
export async function verifySessionToken(token: string | undefined, secret: string): Promise<SessionUser | null> {
  if (!token) return null
  const [body, signature] = token.split(".")
  if (!body || !signature) return null
  try {
    // crypto.subtle.verify compares the signatures in constant time
    const valid = await crypto.subtle.verify(
      "HMAC",
      await importKey(secret),
      fromBase64Url(signature),
      encoder.encode(body),
    )
    if (!valid) return null
    const payload = JSON.parse(decoder.decode(fromBase64Url(body))) as SessionPayload
    if (typeof payload.exp !== "number" || payload.exp * 1000 < Date.now()) return null
    return { email: payload.email, name: payload.name }
  } catch {
    return null
  }
}
