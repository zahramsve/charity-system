"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Edit, Trash2, Mail, Phone } from "lucide-react"
import { toast } from "sonner"
import { ConfirmDialog } from "@/components/confirm-dialog"
import { UserFormDialog, type UserFormValues } from "@/components/forms/user-form-dialog"
import { useData } from "@/lib/data-store"
import { todayPersian } from "@/lib/persian-date"
import type { User } from "@/lib/types"

export default function UsersPage() {
  const { users, addItem, updateItem, removeItem } = useData()
  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | undefined>()
  const [deletingUser, setDeletingUser] = useState<User | undefined>()

  const openCreate = () => {
    setEditingUser(undefined)
    setFormOpen(true)
  }

  const openEdit = (user: User) => {
    setEditingUser(user)
    setFormOpen(true)
  }

  const handleSubmit = (values: UserFormValues) => {
    if (editingUser) {
      updateItem("users", editingUser.id, values)
      toast.success(`اطلاعات ${values.name} ویرایش شد`)
    } else {
      addItem("users", { ...values, joinDate: todayPersian(), totalDonations: 0 })
      toast.success(`${values.name} به کاربران اضافه شد`)
    }
    setFormOpen(false)
  }

  const handleDelete = () => {
    if (!deletingUser) return
    removeItem("users", deletingUser.id)
    toast.success(`${deletingUser.name} حذف شد`)
  }

  const takenEmails = users.filter((u) => u.id !== editingUser?.id).map((u) => u.email.toLowerCase())

  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const query = search.trim().toLowerCase()
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      !query ||
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query) ||
      u.phone.includes(query)
    const matchesRole = !roleFilter || roleFilter === "all" || u.role === roleFilter
    const matchesStatus = !statusFilter || statusFilter === "all" || u.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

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
            <Button className="gap-2" onClick={openCreate}>
              <Plus className="h-4 w-4" />
              افزودن کاربر جدید
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="جستجو در کاربران..."
                className="pr-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="نقش" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="مدیر">مدیر</SelectItem>
                <SelectItem value="خیر">خیر</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="فعال">فعال</SelectItem>
                <SelectItem value="غیرفعال">غیرفعال</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">فهرست کاربران</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">مجموع {filteredUsers.length} کاربر</p>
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
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-muted-foreground">
                        کاربری با این مشخصات پیدا نشد
                      </td>
                    </tr>
                  )}
                  {filteredUsers.map((user) => (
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
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs bg-transparent"
                            onClick={() => openEdit(user)}
                          >
                            <Edit className="h-3 w-3 ml-1" />
                            ویرایش
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs text-red-600 hover:text-red-700 bg-transparent"
                            onClick={() => setDeletingUser(user)}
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

      <UserFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        user={editingUser}
        takenEmails={takenEmails}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={deletingUser !== undefined}
        onOpenChange={(open) => !open && setDeletingUser(undefined)}
        title="حذف کاربر"
        description={`آیا از حذف «${deletingUser?.name ?? ""}» مطمئن هستید؟ این کار قابل بازگشت نیست.`}
        confirmLabel="حذف"
        destructive
        onConfirm={handleDelete}
      />
    </div>
  )
}
