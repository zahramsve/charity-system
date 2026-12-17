"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SelectField, TextField } from "@/components/form-fields"
import {
  DONATION_STATUSES,
  DONATION_TYPES,
  PAYMENT_METHODS,
  type Donation,
  type DonationStatus,
  type DonationType,
  type PaymentMethod,
} from "@/lib/types"
import { parseAmount, type FormErrors } from "@/lib/validation"

export type DonationFormValues = Pick<
  Donation,
  "donor" | "amount" | "type" | "status" | "paymentMethod" | "description"
>

interface DonationFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  donation?: Donation
  /** Names suggested in the donor field */
  donorNames: string[]
  onSubmit: (values: DonationFormValues) => void
}

export function DonationFormDialog({ open, onOpenChange, donation, donorNames, onSubmit }: DonationFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{donation ? `ویرایش حمایت ${donation.referenceNumber}` : "ثبت حمایت جدید"}</DialogTitle>
        </DialogHeader>
        <DonationForm
          donation={donation}
          donorNames={donorNames}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

function DonationForm({
  donation,
  donorNames,
  onSubmit,
  onCancel,
}: {
  donation?: Donation
  donorNames: string[]
  onSubmit: (values: DonationFormValues) => void
  onCancel: () => void
}) {
  const [donor, setDonor] = useState(donation?.donor ?? "")
  const [amount, setAmount] = useState(donation ? String(donation.amount) : "")
  const [type, setType] = useState<DonationType>(donation?.type ?? "یکبار")
  const [status, setStatus] = useState<DonationStatus>(donation?.status ?? "در انتظار")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(donation?.paymentMethod ?? "کارت بانکی")
  const [description, setDescription] = useState(donation?.description ?? "")
  const [errors, setErrors] = useState<FormErrors<DonationFormValues>>({})

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const parsedAmount = parseAmount(amount)
    const next: FormErrors<DonationFormValues> = {}
    if (!donor.trim()) next.donor = "نام خیر را وارد کنید"
    if (!(parsedAmount > 0)) next.amount = "مبلغ باید یک عدد بزرگ‌تر از صفر باشد"
    if (!description.trim()) next.description = "توضیحات را وارد کنید"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({
      donor: donor.trim(),
      amount: parsedAmount,
      type,
      status,
      paymentMethod,
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <TextField
        id="donation-donor"
        label="نام خیر"
        list="donation-donor-options"
        autoComplete="off"
        value={donor}
        onChange={setDonor}
        error={errors.donor}
      />
      <datalist id="donation-donor-options">
        {donorNames.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <TextField
        id="donation-amount"
        label="مبلغ (تومان)"
        inputMode="numeric"
        dir="ltr"
        placeholder="500000"
        value={amount}
        onChange={setAmount}
        error={errors.amount}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SelectField id="donation-type" label="نوع" value={type} options={DONATION_TYPES} onChange={setType} />
        <SelectField
          id="donation-status"
          label="وضعیت"
          value={status}
          options={DONATION_STATUSES}
          onChange={setStatus}
        />
        <SelectField
          id="donation-method"
          label="روش پرداخت"
          value={paymentMethod}
          options={PAYMENT_METHODS}
          onChange={setPaymentMethod}
        />
      </div>
      <TextField
        id="donation-description"
        label="توضیحات"
        value={description}
        onChange={setDescription}
        error={errors.description}
      />
      <DialogFooter>
        <Button type="submit">{donation ? "ذخیره تغییرات" : "ثبت حمایت"}</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          انصراف
        </Button>
      </DialogFooter>
    </form>
  )
}
