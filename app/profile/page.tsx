"use client"

import { useEffect, useState, type FormEvent } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { TextField } from "@/components/form-fields"
import { Edit, Save, X, Mail, Phone, Calendar, MapPin, IdCard } from "lucide-react"
import { toast } from "sonner"
import { useData } from "@/lib/data-store"
import type { Profile } from "@/lib/types"
import { isValidEmail, isValidMobile, isValidNationalId, normalizeDigits, type FormErrors } from "@/lib/validation"

type EditableFields = Pick<Profile, "name" | "email" | "phone" | "nationalId" | "address">

const recentActivity = [
  { id: 1, action: "کمک مالی", amount: 500000, date: "1403/06/15" },
  { id: 2, action: "ویرایش پروفایل", amount: null, date: "1403/06/10" },
  { id: 3, action: "کمک مالی", amount: 1000000, date: "1403/06/05" },
]

const pickEditable = (profile: Profile): EditableFields => ({
  name: profile.name,
  email: profile.email,
  phone: profile.phone,
  nationalId: profile.nationalId,
  address: profile.address,
})

export default function ProfilePage() {
  const { profile: userProfile, updateProfile, loaded } = useData()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<EditableFields>(() => pickEditable(userProfile))
  const [errors, setErrors] = useState<FormErrors<EditableFields>>({})

  // Show saved data once it has loaded from the browser
  useEffect(() => {
    if (loaded && !editing) setForm(pickEditable(userProfile))
  }, [loaded, userProfile, editing])

  const setField = (field: keyof EditableFields) => (value: string) => setForm((f) => ({ ...f, [field]: value }))

  const handleCancel = () => {
    setForm(pickEditable(userProfile))
    setErrors({})
    setEditing(false)
  }

  const handleSave = (event: FormEvent) => {
    event.preventDefault()
    const next: FormErrors<EditableFields> = {}
    if (!form.name.trim()) next.name = "نام را وارد کنید"
    if (!isValidEmail(form.email)) next.email = "ایمیل معتبر نیست"
    if (!isValidMobile(form.phone)) next.phone = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود"
    if (!isValidNationalId(form.nationalId)) next.nationalId = "کد ملی معتبر نیست"
    if (!form.address.trim()) next.address = "آدرس را وارد کنید"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    updateProfile({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: normalizeDigits(form.phone.trim()),
      nationalId: normalizeDigits(form.nationalId.trim()),
      address: form.address.trim(),
    })
    setEditing(false)
    toast.success("اطلاعات پروفایل ذخیره شد")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">پروفایل کاربر</h1>
          <p className="text-muted-foreground text-lg">مشاهده و ویرایش اطلاعات شخصی</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Info Card */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl font-semibold">اطلاعات شخصی</CardTitle>
                  {!editing && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent"
                      onClick={() => setEditing(true)}
                    >
                      <Edit className="h-4 w-4" />
                      ویرایش اطلاعات
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-6 mb-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
                    <AvatarFallback className="text-2xl">{userProfile.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-2">{userProfile.name}</h2>
                    <div className="flex items-center gap-4 mb-3">
                      <Badge variant={userProfile.role === "مدیر" ? "default" : "secondary"}>{userProfile.role}</Badge>
                      <Badge
                        variant={userProfile.status === "فعال" ? "default" : "secondary"}
                        className={userProfile.status === "فعال" ? "bg-green-100 text-green-800" : ""}
                      >
                        {userProfile.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{userProfile.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{userProfile.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>عضویت: {userProfile.joinDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <IdCard className="h-4 w-4 text-muted-foreground" />
                        <span>کد ملی: {userProfile.nationalId}</span>
                      </div>
                      <div className="flex items-center gap-2 md:col-span-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{userProfile.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <form onSubmit={handleSave} noValidate>
                  <fieldset disabled={!editing} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <TextField
                        id="name"
                        label="نام و نام خانوادگی"
                        value={form.name}
                        onChange={setField("name")}
                        error={errors.name}
                      />
                      <TextField
                        id="email"
                        label="ایمیل"
                        type="email"
                        dir="ltr"
                        value={form.email}
                        onChange={setField("email")}
                        error={errors.email}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <TextField
                        id="phone"
                        label="شماره تماس"
                        inputMode="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={setField("phone")}
                        error={errors.phone}
                      />
                      <TextField
                        id="nationalId"
                        label="کد ملی"
                        inputMode="numeric"
                        dir="ltr"
                        value={form.nationalId}
                        onChange={setField("nationalId")}
                        error={errors.nationalId}
                      />
                    </div>
                    <TextField
                      id="address"
                      label="آدرس"
                      value={form.address}
                      onChange={setField("address")}
                      error={errors.address}
                    />
                  </fieldset>

                  {editing && (
                    <div className="flex items-center gap-3 mt-6">
                      <Button type="submit" className="gap-2">
                        <Save className="h-4 w-4" />
                        ذخیره تغییرات
                      </Button>
                      <Button type="button" variant="outline" className="gap-2 bg-transparent" onClick={handleCancel}>
                        <X className="h-4 w-4" />
                        انصراف
                      </Button>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Stats and Activity Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold">آمار کاربر</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {userProfile.totalDonations.toLocaleString()}
                    </div>
                    <div className="text-sm text-green-700">کل مبلغ کمک‌ها (تومان)</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{userProfile.donationsCount}</div>
                    <div className="text-sm text-blue-700">تعداد کمک‌ها</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity Card */}
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold">فعالیت‌های اخیر</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{activity.action}</div>
                        <div className="text-xs text-muted-foreground">{activity.date}</div>
                      </div>
                      {activity.amount != null && (
                        <div className="text-sm font-semibold text-green-600">
                          {activity.amount.toLocaleString()} تومان
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
