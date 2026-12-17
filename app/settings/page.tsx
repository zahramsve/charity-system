"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ConfirmDialog } from "@/components/confirm-dialog"
import { TextField } from "@/components/form-fields"
import { RotateCcw, Save } from "lucide-react"
import { toast } from "sonner"
import { useData } from "@/lib/data-store"
import type { Settings } from "@/lib/types"
import { isValidEmail, isValidPhone, normalizeDigits, type FormErrors } from "@/lib/validation"

export default function SettingsPage() {
  const { settings, updateSettings, resetData, loaded } = useData()
  const [form, setForm] = useState<Settings>(settings)
  const [errors, setErrors] = useState<FormErrors<Settings>>({})
  const [confirmReset, setConfirmReset] = useState(false)

  // Show saved settings once they have loaded from the browser
  useEffect(() => {
    if (loaded) setForm(settings)
  }, [loaded, settings])

  const setField = (field: keyof Settings) => (value: string) => setForm((f) => ({ ...f, [field]: value }))

  const handleSave = (event: FormEvent) => {
    event.preventDefault()
    const next: FormErrors<Settings> = {}
    if (!form.charityName.trim()) next.charityName = "نام خیریه را وارد کنید"
    if (!form.currency.trim()) next.currency = "واحد پول را وارد کنید"
    if (!isValidEmail(form.contactEmail)) next.contactEmail = "ایمیل معتبر نیست"
    if (!isValidPhone(form.contactPhone)) next.contactPhone = "شماره تلفن معتبر نیست"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    updateSettings({
      charityName: form.charityName.trim(),
      currency: form.currency.trim(),
      contactEmail: form.contactEmail.trim().toLowerCase(),
      contactPhone: normalizeDigits(form.contactPhone.trim()),
    })
    toast.success("تنظیمات ذخیره شد")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">تنظیمات</h1>
          <p className="text-muted-foreground text-lg">تنظیمات کلی سیستم خیریه</p>
        </div>

        <div className="space-y-6 max-w-3xl">
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold">اطلاعات خیریه</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} noValidate>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField
                      id="charityName"
                      label="نام خیریه"
                      value={form.charityName}
                      onChange={setField("charityName")}
                      error={errors.charityName}
                    />
                    <TextField
                      id="currency"
                      label="واحد پول"
                      value={form.currency}
                      onChange={setField("currency")}
                      error={errors.currency}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextField
                      id="contactEmail"
                      label="ایمیل تماس"
                      type="email"
                      dir="ltr"
                      value={form.contactEmail}
                      onChange={setField("contactEmail")}
                      error={errors.contactEmail}
                    />
                    <TextField
                      id="contactPhone"
                      label="تلفن تماس"
                      inputMode="tel"
                      dir="ltr"
                      value={form.contactPhone}
                      onChange={setField("contactPhone")}
                      error={errors.contactPhone}
                    />
                  </div>
                </div>

                <Separator className="my-6" />

                <Button type="submit" className="gap-2">
                  <Save className="h-4 w-4" />
                  ذخیره تنظیمات
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-red-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xl font-semibold">داده‌های نمونه</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                تغییرات شما فعلاً فقط در همین مرورگر ذخیره می‌شود. با این دکمه همه‌ی کاربران، حمایت‌ها، تراکنش‌ها،
                پروفایل و تنظیمات به داده‌های نمونه‌ی اولیه برمی‌گردند.
              </p>
              <Button variant="outline" className="gap-2 text-red-600 hover:text-red-700" onClick={() => setConfirmReset(true)}>
                <RotateCcw className="h-4 w-4" />
                بازگرداندن داده‌های نمونه
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <ConfirmDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title="بازگرداندن داده‌های نمونه"
        description="همه‌ی تغییراتی که داده‌اید پاک می‌شود و داده‌های نمونه برمی‌گردند. این کار قابل بازگشت نیست."
        confirmLabel="بازگرداندن"
        destructive
        onConfirm={() => {
          resetData()
          toast.success("داده‌های نمونه بازگردانده شد")
        }}
      />
    </div>
  )
}
