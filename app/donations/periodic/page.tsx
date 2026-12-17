"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Eye, Pause, Play, Calendar, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import { DetailsDialog } from "@/components/details-dialog"
import { PeriodicFormDialog, type PeriodicFormValues } from "@/components/forms/periodic-form-dialog"
import { useData } from "@/lib/data-store"
import { addPersianMonths, todayPersian } from "@/lib/persian-date"
import { MONTHS_PER_PERIOD, type PeriodicDonation } from "@/lib/types"

const getStatusColor = (status: string) => {
  switch (status) {
    case "فعال":
      return "bg-green-100 text-green-800"
    case "متوقف":
      return "bg-red-100 text-red-800"
    case "در انتظار":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function PeriodicDonationsPage() {
  const { periodicDonations, users, addItem, updateItem } = useData()
  const [formOpen, setFormOpen] = useState(false)
  const [viewingDonation, setViewingDonation] = useState<PeriodicDonation | undefined>()

  const handleCreate = (values: PeriodicFormValues) => {
    addItem("periodicDonations", {
      ...values,
      donorAvatar: users.find((u) => u.name === values.donor)?.avatar,
      status: "فعال",
      // The first payment is due on the start date
      nextPayment: values.startDate,
      totalPaid: 0,
      paymentsCount: 0,
    })
    toast.success(`حمایت دوره‌ای ${values.donor} ثبت شد`)
    setFormOpen(false)
  }

  const toggleStatus = (donation: PeriodicDonation) => {
    if (donation.status === "فعال") {
      updateItem("periodicDonations", donation.id, { status: "متوقف", nextPayment: "-" })
      toast.success(`حمایت دوره‌ای ${donation.donor} متوقف شد`)
    } else {
      const nextPayment = addPersianMonths(todayPersian(), MONTHS_PER_PERIOD[donation.frequency])
      updateItem("periodicDonations", donation.id, { status: "فعال", nextPayment })
      toast.success(`حمایت دوره‌ای ${donation.donor} فعال شد`)
    }
  }

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [frequencyFilter, setFrequencyFilter] = useState("")

  const query = search.trim().toLowerCase()
  const filteredDonations = periodicDonations.filter((d) => {
    const matchesSearch =
      !query || d.donor.toLowerCase().includes(query) || d.description.toLowerCase().includes(query)
    const matchesStatus = !statusFilter || statusFilter === "all" || d.status === statusFilter
    const matchesFrequency = !frequencyFilter || frequencyFilter === "all" || d.frequency === frequencyFilter
    return matchesSearch && matchesStatus && matchesFrequency
  })

  const activeDonations = periodicDonations.filter((d) => d.status === "فعال")
  const pausedCount = periodicDonations.filter((d) => d.status === "متوقف").length
  // Normalise each active donation to a monthly amount (e.g. bimonthly 750,000 => 375,000 per month)
  const monthlyIncome = activeDonations.reduce(
    (sum, d) => sum + d.amount / (MONTHS_PER_PERIOD[d.frequency] ?? 1),
    0,
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">حمایت دوره‌ای</h1>
              <p className="text-muted-foreground text-lg">مدیریت حمایت‌های ماهانه و دوره‌ای</p>
            </div>
            <Button className="gap-2" onClick={() => setFormOpen(true)}>
              <Plus className="h-4 w-4" />
              تنظیم حمایت دوره‌ای
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="جستجو در حمایت‌های دوره‌ای..."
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
                <SelectItem value="فعال">فعال</SelectItem>
                <SelectItem value="متوقف">متوقف</SelectItem>
                <SelectItem value="در انتظار">در انتظار</SelectItem>
              </SelectContent>
            </Select>
            <Select value={frequencyFilter} onValueChange={setFrequencyFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="دوره" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="ماهانه">ماهانه</SelectItem>
                <SelectItem value="دو ماهه">دو ماهه</SelectItem>
                <SelectItem value="سه ماهه">سه ماهه</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-600 font-medium">حمایت‌های فعال</p>
                    <p className="text-2xl font-bold text-green-700">{activeDonations.length}</p>
                  </div>
                  <Play className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-red-600 font-medium">متوقف شده</p>
                    <p className="text-2xl font-bold text-red-700">{pausedCount}</p>
                  </div>
                  <Pause className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600 font-medium">کل درآمد ماهانه</p>
                    <p className="text-2xl font-bold text-blue-700">{Math.round(monthlyIncome).toLocaleString()}</p>
                    <p className="text-xs text-blue-600">تومان</p>
                  </div>
                  <RefreshCw className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">فهرست حمایت‌های دوره‌ای</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">مجموع {filteredDonations.length} حمایت دوره‌ای</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right p-3 font-medium text-muted-foreground">خیر</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">مبلغ / دوره</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">پرداخت بعدی</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">کل پرداختی</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">توضیحات</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDonations.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-muted-foreground">
                        حمایت دوره‌ای با این مشخصات پیدا نشد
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
                            <div className="text-xs text-muted-foreground">شروع: {donation.startDate}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-green-600">{donation.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">{donation.frequency}</div>
                      </td>
                      <td className="p-3">
                        <Badge className={`text-xs ${getStatusColor(donation.status)}`}>{donation.status}</Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {donation.nextPayment}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="font-semibold text-blue-600">{donation.totalPaid.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">{donation.paymentsCount} پرداخت</div>
                      </td>
                      <td className="p-3">
                        <div className="max-w-xs truncate text-sm">{donation.description}</div>
                      </td>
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
                            className={`text-xs bg-transparent ${
                              donation.status === "فعال" ? "text-red-600" : "text-green-600"
                            }`}
                            onClick={() => toggleStatus(donation)}
                          >
                            {donation.status === "فعال" ? (
                              <>
                                <Pause className="h-3 w-3 ml-1" />
                                توقف
                              </>
                            ) : (
                              <>
                                <Play className="h-3 w-3 ml-1" />
                                فعال‌سازی
                              </>
                            )}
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

      <PeriodicFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        donorNames={users.map((u) => u.name)}
        onSubmit={handleCreate}
      />

      <DetailsDialog
        open={viewingDonation !== undefined}
        onOpenChange={(open) => !open && setViewingDonation(undefined)}
        title={`حمایت دوره‌ای ${viewingDonation?.donor ?? ""}`}
        rows={
          viewingDonation
            ? [
                ["خیر", viewingDonation.donor],
                ["مبلغ هر دوره", `${viewingDonation.amount.toLocaleString()} تومان`],
                ["دوره", viewingDonation.frequency],
                ["وضعیت", viewingDonation.status],
                ["تاریخ شروع", viewingDonation.startDate],
                ["پرداخت بعدی", viewingDonation.nextPayment],
                ["کل پرداختی", `${viewingDonation.totalPaid.toLocaleString()} تومان`],
                ["تعداد پرداخت", `${viewingDonation.paymentsCount} پرداخت`],
                ["توضیحات", viewingDonation.description],
              ]
            : []
        }
      />
    </div>
  )
}
