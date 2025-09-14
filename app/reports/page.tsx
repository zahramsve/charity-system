import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Download, FileText, BarChart3, TrendingUp, Calendar, Filter } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts"

const monthlyReports = [
  {
    id: 1,
    title: "گزارش ماهانه خرداد",
    type: "ماهانه",
    status: "آماده",
    date: "1403/06/30",
    totalDonations: 2500000,
    donorsCount: 15,
    transactionsCount: 25,
  },
  {
    id: 2,
    title: "گزارش ماهانه اردیبهشت",
    type: "ماهانه",
    status: "آماده",
    date: "1403/05/31",
    totalDonations: 1800000,
    donorsCount: 12,
    transactionsCount: 18,
  },
  {
    id: 3,
    title: "گزارش سالانه 1403",
    type: "سالانه",
    status: "در حال تهیه",
    date: "1403/12/29",
    totalDonations: 15000000,
    donorsCount: 85,
    transactionsCount: 150,
  },
]

const donationsByCategory = [
  { name: "کمک به کودکان", value: 4500000, color: "#3b82f6" },
  { name: "حمایت از خانواده‌ها", value: 3200000, color: "#10b981" },
  { name: "پروژه‌های آموزشی", value: 2800000, color: "#f59e0b" },
  { name: "کمک‌های اضطراری", value: 1500000, color: "#ef4444" },
]

const monthlyTrends = [
  { month: "فروردین", donations: 2400000, donors: 24, expenses: 800000 },
  { month: "اردیبهشت", donations: 1800000, donors: 18, expenses: 600000 },
  { month: "خرداد", donations: 2500000, donors: 25, expenses: 900000 },
  { month: "تیر", donations: 3200000, donors: 32, expenses: 1100000 },
  { month: "مرداد", donations: 2800000, donors: 28, expenses: 950000 },
  { month: "شهریور", donations: 3500000, donors: 35, expenses: 1200000 },
]

const topDonors = [
  { name: "احمد محمدی", amount: 2500000, donations: 8 },
  { name: "فاطمه احمدی", amount: 1800000, donations: 6 },
  { name: "علی رضایی", amount: 1200000, donations: 4 },
  { name: "مریم حسینی", amount: 950000, donations: 3 },
  { name: "حسن کریمی", amount: 750000, donations: 2 },
]

export default function ReportsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">گزارش ها</h1>
              <p className="text-muted-foreground text-lg">مشاهده و تحلیل گزارش‌های مالی و عملکرد</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Filter className="h-4 w-4" />
                فیلتر پیشرفته
              </Button>
              <Button className="gap-2">
                <Download className="h-4 w-4" />
                خروجی گزارش
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="جستجو در گزارش‌ها..." className="pr-10" />
            </div>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="نوع گزارش" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="monthly">ماهانه</SelectItem>
                <SelectItem value="yearly">سالانه</SelectItem>
                <SelectItem value="custom">سفارشی</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="بازه زمانی" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">ماه جاری</SelectItem>
                <SelectItem value="last-month">ماه گذشته</SelectItem>
                <SelectItem value="current-year">سال جاری</SelectItem>
                <SelectItem value="last-year">سال گذشته</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">نمای کلی</TabsTrigger>
            <TabsTrigger value="financial">گزارش مالی</TabsTrigger>
            <TabsTrigger value="donors">گزارش خیرین</TabsTrigger>
            <TabsTrigger value="generated">گزارش‌های تولید شده</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-600 font-medium">کل دریافتی</p>
                      <p className="text-2xl font-bold text-blue-700">18.2M</p>
                      <p className="text-xs text-blue-600">تومان</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-green-600 font-medium">تعداد خیرین</p>
                      <p className="text-2xl font-bold text-green-700">142</p>
                      <p className="text-xs text-green-600">نفر</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-yellow-50 border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-yellow-600 font-medium">تراکنش‌ها</p>
                      <p className="text-2xl font-bold text-yellow-700">286</p>
                      <p className="text-xs text-yellow-600">تراکنش</p>
                    </div>
                    <FileText className="h-8 w-8 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-600 font-medium">میانگین کمک</p>
                      <p className="text-2xl font-bold text-purple-700">128K</p>
                      <p className="text-xs text-purple-600">تومان</p>
                    </div>
                    <Calendar className="h-8 w-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>روند ماهانه کمک‌ها</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                      <Tooltip formatter={(value) => [`${Number(value).toLocaleString()} تومان`, "مبلغ"]} />
                      <Bar dataKey="donations" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>توزیع کمک‌ها بر اساس دسته‌بندی</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={donationsByCategory}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {donationsByCategory.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${Number(value).toLocaleString()} تومان`, "مبلغ"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="financial" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>گزارش مالی تفصیلی</CardTitle>
                <p className="text-sm text-muted-foreground">تحلیل درآمد و هزینه‌های 6 ماه اخیر</p>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                    <Tooltip formatter={(value) => [`${Number(value).toLocaleString()} تومان`, ""]} />
                    <Bar dataKey="donations" fill="#10b981" name="درآمد" />
                    <Bar dataKey="expenses" fill="#ef4444" name="هزینه" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="donors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>برترین خیرین</CardTitle>
                <p className="text-sm text-muted-foreground">فهرست خیرین با بیشترین مبلغ کمک</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-right p-3 font-medium text-muted-foreground">رتبه</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">نام خیر</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">کل مبلغ</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">تعداد کمک</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">میانگین</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topDonors.map((donor, index) => (
                        <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="p-3">
                            <Badge variant="outline" className="w-8 h-8 rounded-full flex items-center justify-center">
                              {index + 1}
                            </Badge>
                          </td>
                          <td className="p-3 font-medium">{donor.name}</td>
                          <td className="p-3 font-semibold text-green-600">{donor.amount.toLocaleString()} تومان</td>
                          <td className="p-3">{donor.donations} کمک</td>
                          <td className="p-3 text-muted-foreground">
                            {Math.round(donor.amount / donor.donations).toLocaleString()} تومان
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="generated" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>گزارش‌های تولید شده</CardTitle>
                <p className="text-sm text-muted-foreground">فهرست گزارش‌های آماده و در حال تهیه</p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-right p-3 font-medium text-muted-foreground">عنوان گزارش</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">نوع</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">وضعیت</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">تاریخ</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">آمار</th>
                        <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyReports.map((report) => (
                        <tr key={report.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="p-3 font-medium">{report.title}</td>
                          <td className="p-3">
                            <Badge variant="outline">{report.type}</Badge>
                          </td>
                          <td className="p-3">
                            <Badge
                              className={
                                report.status === "آماده"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-yellow-100 text-yellow-800"
                              }
                            >
                              {report.status}
                            </Badge>
                          </td>
                          <td className="p-3 text-muted-foreground">{report.date}</td>
                          <td className="p-3">
                            <div className="text-sm">
                              <div>{report.totalDonations.toLocaleString()} تومان</div>
                              <div className="text-muted-foreground">{report.donorsCount} خیر</div>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                                <Download className="h-3 w-3 ml-1" />
                                دانلود
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs bg-transparent">
                                <FileText className="h-3 w-3 ml-1" />
                                مشاهده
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
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
