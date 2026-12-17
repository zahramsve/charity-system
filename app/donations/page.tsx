"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Eye, Edit, Check, X, Clock, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import { DetailsDialog } from "@/components/details-dialog"
import { DonationFormDialog, type DonationFormValues } from "@/components/forms/donation-form-dialog"
import { nextReferenceNumber, useData } from "@/lib/data-store"
import { todayPersian } from "@/lib/persian-date"
import type { Donation } from "@/lib/types"

const getStatusColor = (status: string) => {
  switch (status) {
    case "تکمیل شده":
      return "bg-green-100 text-green-800"
    case "در انتظار":
      return "bg-yellow-100 text-yellow-800"
    case "لغو شده":
      return "bg-red-100 text-red-800"
    case "در حال بررسی":
      return "bg-blue-100 text-blue-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "تکمیل شده":
      return <Check className="h-3 w-3" />
    case "در انتظار":
      return <Clock className="h-3 w-3" />
    case "لغو شده":
      return <X className="h-3 w-3" />
    case "در حال بررسی":
      return <AlertCircle className="h-3 w-3" />
    default:
      return null
  }
}

export default function DonationsPage() {
  const { donations, transactions, users, addItem, updateItem } = useData()
  const [formOpen, setFormOpen] = useState(false)
  const [editingDonation, setEditingDonation] = useState<Donation | undefined>()
  const [viewingDonation, setViewingDonation] = useState<Donation | undefined>()

  const openCreate = () => {
    setEditingDonation(undefined)
    setFormOpen(true)
  }

  const openEdit = (donation: Donation) => {
    setViewingDonation(undefined)
    setEditingDonation(donation)
    setFormOpen(true)
  }

  const handleSubmit = (values: DonationFormValues) => {
    const donorAvatar = users.find((u) => u.name === values.donor)?.avatar
    if (editingDonation) {
      updateItem("donations", editingDonation.id, { ...values, donorAvatar })
      toast.success(`حمایت ${editingDonation.referenceNumber} ویرایش شد`)
    } else {
      const created = addItem("donations", {
        ...values,
        donorAvatar,
        date: todayPersian(),
        referenceNumber: nextReferenceNumber({ donations, transactions }),
      })
      toast.success(`حمایت ${created.referenceNumber} ثبت شد`)
    }
    setFormOpen(false)
  }

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [typeFilter, setTypeFilter] = useState("")

  const countByStatus = (status: string) => donations.filter((d) => d.status === status).length

  const query = search.trim().toLowerCase()
  const filteredDonations = donations.filter((d) => {
    const matchesSearch =
      !query ||
      d.donor.toLowerCase().includes(query) ||
      d.description.toLowerCase().includes(query) ||
      d.referenceNumber.toLowerCase().includes(query) ||
      d.paymentMethod.toLowerCase().includes(query)
    const matchesStatus = !statusFilter || statusFilter === "all" || d.status === statusFilter
    const matchesType = !typeFilter || typeFilter === "all" || d.type === typeFilter
    return matchesSearch && matchesStatus && matchesType
  })

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">حمایت ها</h1>
              <p className="text-muted-foreground text-lg">مدیریت کمک‌ها و حمایت‌های مالی</p>
            </div>
            <Button className="gap-2" onClick={openCreate}>
              <Plus className="h-4 w-4" />
              ثبت حمایت جدید
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="جستجو در حمایت‌ها..."
                className="pr-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="تکمیل شده">تکمیل شده</SelectItem>
                <SelectItem value="در انتظار">در انتظار</SelectItem>
                <SelectItem value="لغو شده">لغو شده</SelectItem>
                <SelectItem value="در حال بررسی">در حال بررسی</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="نوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="یکبار">یکبار</SelectItem>
                <SelectItem value="ماهانه">ماهانه</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-600 font-medium">تکمیل شده</p>
                    <p className="text-2xl font-bold text-green-700">{countByStatus("تکمیل شده")}</p>
                  </div>
                  <Check className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-yellow-600 font-medium">در انتظار</p>
                    <p className="text-2xl font-bold text-yellow-700">{countByStatus("در انتظار")}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600 font-medium">در حال بررسی</p>
                    <p className="text-2xl font-bold text-blue-700">{countByStatus("در حال بررسی")}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-red-600 font-medium">لغو شده</p>
                    <p className="text-2xl font-bold text-red-700">{countByStatus("لغو شده")}</p>
                  </div>
                  <X className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">فهرست حمایت‌ها</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">مجموع {filteredDonations.length} حمایت</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right p-3 font-medium text-muted-foreground">خیر</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">مبلغ</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">نوع</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">توضیحات</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">تاریخ</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDonations.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-muted-foreground">
                        حمایتی با این مشخصات پیدا نشد
                      </td>
                    </tr>
                  )}
                  {filteredDonations.map((donation) => (
                    <tr key={donation.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={donation.donorAvatar || "/placeholder.svg"} alt={donation.donor} />
                            <AvatarFallback>{donation.donor.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-sm">{donation.donor}</div>
                            <div className="text-xs text-muted-foreground">{donation.paymentMethod}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-green-600">{donation.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">تومان</div>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-xs">
                          {donation.type}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge className={`text-xs gap-1 ${getStatusColor(donation.status)}`}>
                          {getStatusIcon(donation.status)}
                          {donation.status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="max-w-xs truncate text-sm">{donation.description}</div>
                        <div className="text-xs text-muted-foreground">{donation.referenceNumber}</div>
                      </td>
                      <td className="p-3 text-muted-foreground text-sm">{donation.date}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs bg-transparent"
                            onClick={() => setViewingDonation(donation)}
                          >
                            <Eye className="h-3 w-3 ml-1" />
                            مشاهده
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs bg-transparent"
                            onClick={() => openEdit(donation)}
                          >
                            <Edit className="h-3 w-3 ml-1" />
                            ویرایش
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-foreground">نمایش {filteredDonations.length} از {donations.length} نتیجه</div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  قبلی
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline" size="sm" disabled>
                  بعدی
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <DonationFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        donation={editingDonation}
        donorNames={users.map((u) => u.name)}
        onSubmit={handleSubmit}
      />

      <DetailsDialog
        open={viewingDonation !== undefined}
        onOpenChange={(open) => !open && setViewingDonation(undefined)}
        title={`جزئیات حمایت ${viewingDonation?.referenceNumber ?? ""}`}
        rows={
          viewingDonation
            ? [
                ["خیر", viewingDonation.donor],
                ["مبلغ", `${viewingDonation.amount.toLocaleString()} تومان`],
                ["نوع", viewingDonation.type],
                [
                  "وضعیت",
                  <Badge key="status" className={`text-xs ${getStatusColor(viewingDonation.status)}`}>
                    {viewingDonation.status}
                  </Badge>,
                ],
                ["روش پرداخت", viewingDonation.paymentMethod],
                ["تاریخ", viewingDonation.date],
                ["شماره پیگیری", viewingDonation.referenceNumber],
                ["توضیحات", viewingDonation.description],
              ]
            : []
        }
        actions={
          viewingDonation && (
            <Button className="gap-2" onClick={() => openEdit(viewingDonation)}>
              <Edit className="h-4 w-4" />
              ویرایش
            </Button>
          )
        }
      />
    </div>
  )
}
