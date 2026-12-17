"use client"

import { useState, type FormEvent } from "react"
import { Heart, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TextField } from "@/components/form-fields"
import { useData } from "@/lib/data-store"

/** Only allow redirects to pages of this site, never to another site */
function safeRedirectPath(from: string | null): string {
  if (!from || !from.startsWith("/") || from.startsWith("//") || from.startsWith("/\\")) return "/"
  return from
}

export default function LoginPage() {
  const { settings } = useData()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!email.trim() || !password) {
      setError("ایمیل و رمز عبور را وارد کنید")
      return
    }

    setSubmitting(true)
    setError("")
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null
        setError(body?.error ?? "ورود ناموفق بود")
        setPassword("")
        return
      }
      const from = new URLSearchParams(window.location.search).get("from")
      // Full page load so every page starts with the new session
      window.location.assign(safeRedirectPath(from))
    } catch {
      setError("ارتباط با سرور برقرار نشد")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader className="items-center text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">{settings.charityName}</CardTitle>
          <p className="text-sm text-muted-foreground">برای ادامه وارد حساب کاربری خود شوید</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <TextField
              id="login-email"
              label="ایمیل"
              type="email"
              dir="ltr"
              autoComplete="username"
              autoFocus
              value={email}
              onChange={setEmail}
            />
            <TextField
              id="login-password"
              label="رمز عبور"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              value={password}
              onChange={setPassword}
            />
            {error && (
              <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
            <Button type="submit" className="w-full gap-2" disabled={submitting}>
              <LogIn className="h-4 w-4" />
              {submitting ? "در حال ورود..." : "ورود"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
