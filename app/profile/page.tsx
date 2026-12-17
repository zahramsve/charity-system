import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Edit, Save, X, Mail, Phone, Calendar, MapPin, IdCard } from "lucide-react"

const userProfile = {
  id: 1,
  name: "احمد محمدی",
  email: "ahmad@example.com",
  phone: "09123456789",
  role: "مدیر",
  status: "فعال",
  joinDate: "1403/03/15",
  totalDonations: 2500000,
  donationsCount: 15,
  address: "تهران، خیابان ولیعصر، پلاک 123",
  nationalId: "0123456789",
  avatar: "/persian-man-profile.jpg",
}

const recentActivity = [
  { id: 1, action: "کمک مالی", amount: 500000, date: "1403/06/15" },
  { id: 2, action: "ویرایش پروفایل", amount: null, date: "1403/06/10" },
  { id: 3, action: "کمک مالی", amount: 1000000, date: "1403/06/05" },
]

export default function ProfilePage() {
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
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Edit className="h-4 w-4" />
                    ویرایش اطلاعات
                  </Button>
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

                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-sm font-medium">
                        نام و نام خانوادگی
                      </Label>
                      <Input id="name" defaultValue={userProfile.name} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium">
                        ایمیل
                      </Label>
                      <Input id="email" type="email" defaultValue={userProfile.email} className="mt-1" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium">
                        شماره تماس
                      </Label>
                      <Input id="phone" defaultValue={userProfile.phone} className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="nationalId" className="text-sm font-medium">
                        کد ملی
                      </Label>
                      <Input id="nationalId" defaultValue={userProfile.nationalId} className="mt-1" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address" className="text-sm font-medium">
                      آدرس
                    </Label>
                    <Input id="address" defaultValue={userProfile.address} className="mt-1" />
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-6">
                  <Button className="gap-2">
                    <Save className="h-4 w-4" />
                    ذخیره تغییرات
                  </Button>
                  <Button variant="outline" className="gap-2 bg-transparent">
                    <X className="h-4 w-4" />
                    انصراف
                  </Button>
                </div>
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
