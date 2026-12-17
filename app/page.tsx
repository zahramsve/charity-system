"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts"
import { TrendingUp, Users, Heart, DollarSign } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { DetailsDialog } from "@/components/details-dialog"
import { useData } from "@/lib/data-store"
import { comparePersianDatesDesc } from "@/lib/persian-date"
import type { Donation } from "@/lib/types"

// Sample data for charts
const monthlyData = [
  { month: "فروردین", donations: 2400000, donors: 24 },
  { month: "اردیبهشت", donations: 1398000, donors: 18 },
  { month: "خرداد", donations: 9800000, donors: 45 },
  { month: "تیر", donations: 3908000, donors: 32 },
  { month: "مرداد", donations: 4800000, donors: 38 },
  { month: "شهریور", donations: 3800000, donors: 28 },
]

export default function Dashboard() {
  const { donations } = useData()
  const [viewingDonation, setViewingDonation] = useState<Donation | undefined>()

  const recentDonations = [...donations].sort((a, b) => comparePersianDatesDesc(a.date, b.date)).slice(0, 4)
  const totalDonationsCount = donations.length
  const newDonationsCount = donations.filter((d) => d.status === "در انتظار").length
  const totalAmount = donations.filter((d) => d.status === "تکمیل شده").reduce((sum, d) => sum + d.amount, 0)
  const activeDonorsCount = new Set(donations.filter((d) => d.status !== "لغو شده").map((d) => d.donor)).size

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">داشبورد</h1>
          <p className="text-muted-foreground text-lg">مرور کلی فعالیت‌های خیریه و آمار کمک‌ها</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium opacity-90">کل کمک‌ها</CardTitle>
                <Heart className="h-5 w-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">{totalDonationsCount}</div>
              <p className="text-xs opacity-80 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +20% از ماه قبل
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium opacity-90">کمک‌های جدید</CardTitle>
                <TrendingUp className="h-5 w-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">{newDonationsCount}</div>
              <p className="text-xs opacity-80 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +5% از ماه قبل
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium opacity-90">مبلغ کل</CardTitle>
                <DollarSign className="h-5 w-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">{totalAmount.toLocaleString()}</div>
              <p className="text-xs opacity-80">تومان</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium opacity-90">خیرین فعال</CardTitle>
                <Users className="h-5 w-5 opacity-80" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1">{activeDonorsCount}</div>
              <p className="text-xs opacity-80 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +2 نفر جدید
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold">آمار ماهانه کمک‌ها</CardTitle>
              <p className="text-sm text-muted-foreground">روند کمک‌های دریافتی در 6 ماه اخیر</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    stroke="#64748b"
                    tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    formatter={(value) => [`${Number(value).toLocaleString()} تومان`, "مبلغ کمک"]}
                    labelStyle={{ color: "#1f2937" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="donations"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: "#3b82f6", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-semibold">روند خیرین</CardTitle>
              <p className="text-sm text-muted-foreground">تعداد خیرین فعال در هر ماه</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                  <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                  <Tooltip formatter={(value) => [`${value} نفر`, "تعداد خیرین"]} labelStyle={{ color: "#1f2937" }} />
                  <Area
                    type="monotone"
                    dataKey="donors"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold">آخرین کمک‌ها</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">فهرست جدیدترین کمک‌های دریافتی</p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/donations">مشاهده همه</Link>
              </Button>
            </div>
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
                    <th className="text-right p-3 font-medium text-muted-foreground">تاریخ</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDonations.map((donation) => (
                    <tr key={donation.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-3 font-medium">{donation.donor}</td>
                      <td className="p-3 font-semibold text-green-600">{donation.amount.toLocaleString()} تومان</td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-xs">
                          {donation.type}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge
                          variant={donation.status === "تکمیل شده" ? "default" : "secondary"}
                          className={donation.status === "تکمیل شده" ? "bg-green-100 text-green-800" : ""}
                        >
                          {donation.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-muted-foreground">{donation.date}</td>
                      <td className="p-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs bg-transparent"
                          onClick={() => setViewingDonation(donation)}
                        >
                          جزئیات
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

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
                ["وضعیت", viewingDonation.status],
                ["روش پرداخت", viewingDonation.paymentMethod],
                ["تاریخ", viewingDonation.date],
                ["توضیحات", viewingDonation.description],
              ]
            : []
        }
        actions={
          <Button asChild>
            <Link href="/donations">رفتن به حمایت‌ها</Link>
          </Button>
        }
      />
    </div>
  )
}
