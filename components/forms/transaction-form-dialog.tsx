"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SelectField, TextField } from "@/components/form-fields"
import {
  PAYMENT_METHODS,
  TRANSACTION_STATUSES,
  TRANSACTION_TYPES,
  type PaymentMethod,
  type Transaction,
  type TransactionStatus,
  type TransactionType,
} from "@/lib/types"
import { parseAmount, type FormErrors } from "@/lib/validation"

export type TransactionFormValues = Pick<
  Transaction,
  "type" | "donor" | "amount" | "status" | "paymentMethod" | "description"
>

interface TransactionFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  donorNames: string[]
  onSubmit: (values: TransactionFormValues) => void
}

export function TransactionFormDialog({ open, onOpenChange, donorNames, onSubmit }: TransactionFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>تراکنش جدید</DialogTitle>
        </DialogHeader>
        <TransactionForm donorNames={donorNames} onSubmit={onSubmit} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function TransactionForm({
  donorNames,
  onSubmit,
  onCancel,
}: {
  donorNames: string[]
  onSubmit: (values: TransactionFormValues) => void
  onCancel: () => void
}) {
  const [type, setType] = useState<TransactionType>("دریافت")
  const [donor, setDonor] = useState("")
  const [amount, setAmount] = useState("")
  const [status, setStatus] = useState<TransactionStatus>("موفق")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("کارت بانکی")
  const [description, setDescription] = useState("")
  const [errors, setErrors] = useState<FormErrors<TransactionFormValues>>({})

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const parsedAmount = parseAmount(amount)
    const next: FormErrors<TransactionFormValues> = {}
    if (!donor.trim()) next.donor = type === "دریافت" ? "نام پرداخت‌کننده را وارد کنید" : "نام گیرنده را وارد کنید"
    if (!(parsedAmount > 0)) next.amount = "مبلغ باید یک عدد بزرگ‌تر از صفر باشد"
    if (!description.trim()) next.description = "توضیحات را وارد کنید"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({
      type,
      donor: donor.trim(),
      amount: parsedAmount,
      status,
      paymentMethod,
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SelectField id="transaction-type" label="نوع" value={type} options={TRANSACTION_TYPES} onChange={setType} />
        <SelectField
          id="transaction-status"
          label="وضعیت"
          value={status}
          options={TRANSACTION_STATUSES}
          onChange={setStatus}
        />
        <SelectField
          id="transaction-method"
          label="روش پرداخت"
          value={paymentMethod}
          options={PAYMENT_METHODS}
          onChange={setPaymentMethod}
        />
      </div>
      <TextField
        id="transaction-donor"
        label={type === "دریافت" ? "پرداخت‌کننده" : "گیرنده"}
        list="transaction-donor-options"
        autoComplete="off"
        value={donor}
        onChange={setDonor}
        error={errors.donor}
      />
      <datalist id="transaction-donor-options">
        {donorNames.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <TextField
        id="transaction-amount"
        label="مبلغ (تومان)"
        inputMode="numeric"
        dir="ltr"
        placeholder="500000"
        value={amount}
        onChange={setAmount}
        error={errors.amount}
      />
      <TextField
        id="transaction-description"
        label="توضیحات"
        value={description}
        onChange={setDescription}
        error={errors.description}
      />
      <DialogFooter>
        <Button type="submit">ثبت تراکنش</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          انصراف
        </Button>
      </DialogFooter>
    </form>
  )
}
