"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Eye, Download, ArrowUpRight, ArrowDownLeft, CreditCard, Banknote } from "lucide-react"
import { toast } from "sonner"
import { DetailsDialog } from "@/components/details-dialog"
import { TransactionFormDialog, type TransactionFormValues } from "@/components/forms/transaction-form-dialog"
import { nextReferenceNumber, useData } from "@/lib/data-store"
import { downloadCsv } from "@/lib/export"
import { currentTime, todayPersian } from "@/lib/persian-date"
import type { Transaction } from "@/lib/types"

const getStatusColor = (status: string) => {
  switch (status) {
    case "موفق":
      return "bg-green-100 text-green-800"
    case "در انتظار":
      return "bg-yellow-100 text-yellow-800"
    case "ناموفق":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case "دریافت":
      return "text-green-600"
    case "پرداخت":
      return "text-red-600"
    default:
      return "text-gray-600"
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case "دریافت":
      return <ArrowDownLeft className="h-4 w-4" />
    case "پرداخت":
      return <ArrowUpRight className="h-4 w-4" />
    default:
      return null
  }
}

const getPaymentMethodIcon = (method: string) => {
  switch (method) {
    case "کارت بانکی":
      return <CreditCard className="h-3 w-3" />
    case "انتقال بانکی":
    case "کیف پول":
      return <Banknote className="h-3 w-3" />
    default:
      return null
  }
}

export default function TransactionsPage() {
  const { transactions, donations, users, addItem } = useData()
  const [formOpen, setFormOpen] = useState(false)
  const [viewingTransaction, setViewingTransaction] = useState<Transaction | undefined>()

  const handleCreate = (values: TransactionFormValues) => {
    const created = addItem("transactions", {
      ...values,
      donorAvatar: users.find((u) => u.name === values.donor)?.avatar,
      date: todayPersian(),
      time: currentTime(),
      referenceNumber: nextReferenceNumber({ donations, transactions }),
    })
    toast.success(`تراکنش ${created.referenceNumber} ثبت شد`)
    setFormOpen(false)
  }

  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [methodFilter, setMethodFilter] = useState("")

  const query = search.trim().toLowerCase()
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      !query ||
      t.donor.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query) ||
      t.referenceNumber.toLowerCase().includes(query)
    const matchesType = !typeFilter || typeFilter === "all" || t.type === typeFilter
    const matchesStatus = !statusFilter || statusFilter === "all" || t.status === statusFilter
    const matchesMethod = !methodFilter || methodFilter === "all" || t.paymentMethod === methodFilter
    return matchesSearch && matchesType && matchesStatus && matchesMethod
  })

  const totalIncome = transactions
    .filter((t) => t.type === "دریافت" && t.status === "موفق")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalOutcome = transactions
    .filter((t) => t.type === "پرداخت" && t.status === "موفق")
    .reduce((sum, t) => sum + t.amount, 0)

  const handleExport = () => {
    if (filteredTransactions.length === 0) {
      toast.error("تراکنشی برای خروجی گرفتن وجود ندارد")
      return
    }
    downloadCsv(
      `transactions-${todayPersian().replace(/\//g, "-")}`,
      ["شناسه", "نوع", "مبلغ (تومان)", "وضعیت", "کاربر", "روش پرداخت", "تاریخ", "ساعت", "توضیحات"],
      filteredTransactions.map((t) => [
        t.referenceNumber,
        t.type,
        t.amount,
        t.status,
        t.donor,
        t.paymentMethod,
        t.date,
        t.time,
        t.description,
      ]),
    )
    toast.success(`${filteredTransactions.length} تراکنش در فایل Excel ذخیره شد`)
  }

  const pendingTransactions = transactions.filter((t) => t.status === "در انتظار").length
  const failedTransactions = transactions.filter((t) => t.status === "ناموفق").length

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">تراکنش ها</h1>
              <p className="text-muted-foreground text-lg">مدیریت تراکنش‌های مالی و پرداخت‌ها</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="gap-2 bg-transparent" onClick={handleExport}>
                <Download className="h-4 w-4" />
                خروجی Excel
              </Button>
              <Button className="gap-2" onClick={() => setFormOpen(true)}>
                <Plus className="h-4 w-4" />
                تراکنش جدید
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="جستجو در تراکنش‌ها..."
                className="pr-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="نوع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="دریافت">دریافت</SelectItem>
                <SelectItem value="پرداخت">پرداخت</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="وضعیت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="موفق">موفق</SelectItem>
                <SelectItem value="در انتظار">در انتظار</SelectItem>
                <SelectItem value="ناموفق">ناموفق</SelectItem>
              </SelectContent>
            </Select>
            <Select value={methodFilter} onValueChange={setMethodFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="روش پرداخت" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه</SelectItem>
                <SelectItem value="کارت بانکی">کارت بانکی</SelectItem>
                <SelectItem value="انتقال بانکی">انتقال بانکی</SelectItem>
                <SelectItem value="کیف پول">کیف پول</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-green-600 font-medium">کل دریافتی</p>
                    <p className="text-2xl font-bold text-green-700">{totalIncome.toLocaleString()}</p>
                    <p className="text-xs text-green-600">تومان</p>
                  </div>
                  <ArrowDownLeft className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-red-600 font-medium">کل پرداختی</p>
                    <p className="text-2xl font-bold text-red-700">{totalOutcome.toLocaleString()}</p>
                    <p className="text-xs text-red-600">تومان</p>
                  </div>
                  <ArrowUpRight className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-yellow-600 font-medium">در انتظار</p>
                    <p className="text-2xl font-bold text-yellow-700">{pendingTransactions}</p>
                    <p className="text-xs text-yellow-600">تراکنش</p>
                  </div>
                  <CreditCard className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600 font-medium">ناموفق</p>
                    <p className="text-2xl font-bold text-blue-700">{failedTransactions}</p>
                    <p className="text-xs text-blue-600">تراکنش</p>
                  </div>
                  <CreditCard className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">فهرست تراکنش‌ها</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">مجموع {filteredTransactions.length} تراکنش</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right p-3 font-medium text-muted-foreground">شناسه</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">نوع</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">مبلغ</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">وضعیت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">کاربر</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">روش پرداخت</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">تاریخ</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-8 text-center text-muted-foreground">
                        تراکنشی با این مشخصات پیدا نشد
                      </td>
                    </tr>
                  )}
                  {filteredTransactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-3">
                        <div className="font-mono text-sm">{transaction.referenceNumber}</div>
                        <div className="text-xs text-muted-foreground">#{transaction.id}</div>
                      </td>
                      <td className="p-3">
                        <div className={`flex items-center gap-2 font-medium ${getTypeColor(transaction.type)}`}>
                          {getTypeIcon(transaction.type)}
                          {transaction.type}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className={`font-bold text-lg ${getTypeColor(transaction.type)}`}>
                          {transaction.type === "دریافت" ? "+" : "-"}
                          {transaction.amount.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground">تومان</div>
                      </td>
                      <td className="p-3">
                        <Badge className={`text-xs ${getStatusColor(transaction.status)}`}>{transaction.status}</Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          {transaction.donorAvatar ? (
                            <Avatar className="h-6 w-6">
                              <AvatarImage
                                src={transaction.donorAvatar || "/placeholder.svg"}
                                alt={transaction.donor}
                              />
                              <AvatarFallback className="text-xs">{transaction.donor.charAt(0)}</AvatarFallback>
                            </Avatar>
                          ) : (
                            <div className="h-6 w-6 bg-muted rounded-full flex items-center justify-center">
                              <CreditCard className="h-3 w-3 text-muted-foreground" />
                            </div>
                          )}
                          <div>
                            <div className="font-medium text-sm">{transaction.donor}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2 text-sm">
                          {getPaymentMethodIcon(transaction.paymentMethod)}
                          {transaction.paymentMethod}
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="text-sm">{transaction.date}</div>
                        <div className="text-xs text-muted-foreground">{transaction.time}</div>
                      </td>
                      <td className="p-3">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs bg-transparent"
                          onClick={() => setViewingTransaction(transaction)}
                        >
                          <Eye className="h-3 w-3 ml-1" />
                          جزئیات
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-muted-foreground">نمایش {filteredTransactions.length} از {transactions.length} نتیجه</div>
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

      <TransactionFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        donorNames={users.map((u) => u.name)}
        onSubmit={handleCreate}
      />

      <DetailsDialog
        open={viewingTransaction !== undefined}
        onOpenChange={(open) => !open && setViewingTransaction(undefined)}
        title={`جزئیات تراکنش ${viewingTransaction?.referenceNumber ?? ""}`}
        rows={
          viewingTransaction
            ? [
                ["نوع", viewingTransaction.type],
                [
                  "مبلغ",
                  `${viewingTransaction.type === "دریافت" ? "+" : "-"}${viewingTransaction.amount.toLocaleString()} تومان`,
                ],
                [
                  "وضعیت",
                  <Badge key="status" className={`text-xs ${getStatusColor(viewingTransaction.status)}`}>
                    {viewingTransaction.status}
                  </Badge>,
                ],
                [viewingTransaction.type === "دریافت" ? "پرداخت‌کننده" : "گیرنده", viewingTransaction.donor],
                ["روش پرداخت", viewingTransaction.paymentMethod],
                ["تاریخ و ساعت", `${viewingTransaction.date} - ${viewingTransaction.time}`],
                ["شماره پیگیری", viewingTransaction.referenceNumber],
                ["توضیحات", viewingTransaction.description],
              ]
            : []
        }
      />
    </div>
  )
}
