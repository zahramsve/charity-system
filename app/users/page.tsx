import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Plus, Edit, Trash2, Mail, Phone } from "lucide-react"

const users = [
  {
    id: 1,
    name: "احمد محمدی",
    email: "ahmad@example.com",
    phone: "09123456789",
    role: "مدیر",
    status: "فعال",
    joinDate: "1403/03/15",
    totalDonations: 2500000,
    avatar: "/persian-man.jpg",
  },
  {
    id: 2,
    name: "فاطمه احمدی",
    email: "fateme@example.com",
    phone: "09123456788",
    role: "خیر",
    status: "فعال",
    joinDate: "1403/04/20",
    totalDonations: 1500000,
    avatar: "/persian-woman.jpg",
  },
  {
    id: 3,
    name: "علی رضایی",
    email: "ali@example.com",
    phone: "09123456787",
    role: "خیر",
    status: "فعال",
    joinDate: "1403/05/10",
    totalDonations: 750000,
    avatar: "/persian-man.jpg",
  },
  {
    id: 4,
    name: "مریم حسینی",
    email: "maryam@example.com",
    phone: "09123456786",
    role: "خیر",
    status: "غیرفعال",
    joinDate: "1403/02/05",
    totalDonations: 500000,
    avatar: "/persian-woman.jpg",
  },
]

export default function UsersPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">کاربران</h1>
              <p className="text-muted-foreground text-lg">مدیریت کاربران و خیرین سیستم</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              افزودن کاربر جدید
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="جستجو در کاربران..." className="pr-10" />
            </div>
            <Button variant="outline">فیلتر</Button>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">فهرست کاربران</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">مجموع {users.length} کاربر</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right p-3 font-medium text-muted-foreground">کاربر</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">اطلاعات تماس</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">نقش</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">تاریخ عضویت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">کل کمک‌ها</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">ID: {user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            {user.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3 w-3 text-muted-foreground" />
                            {user.phone}
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant={user.role === "مدیر" ? "default" : "secondary"}>{user.role}</Badge>
                      </td>
                      <td className="p-3">
                        <Badge
                          variant={user.status === "فعال" ? "default" : "secondary"}
                          className={user.status === "فعال" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                        >
                          {user.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-muted-foreground">{user.joinDate}</td>
                      <td className="p-3 font-semibold text-green-600">{user.totalDonations.toLocaleString()} تومان</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="text-xs bg-transparent">
                            <Edit className="h-3 w-3 ml-1" />
                            ویرایش
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs text-red-600 hover:text-red-700 bg-transparent"
                          >
                            <Trash2 className="h-3 w-3 ml-1" />
                            حذف
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
