"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SelectField, TextField } from "@/components/form-fields"
import { todayPersian } from "@/lib/persian-date"
import { FREQUENCIES, type Frequency, type PeriodicDonation } from "@/lib/types"
import { normalizeDigits, parseAmount, type FormErrors } from "@/lib/validation"

export type PeriodicFormValues = Pick<PeriodicDonation, "donor" | "amount" | "frequency" | "startDate" | "description">

interface PeriodicFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  donorNames: string[]
  onSubmit: (values: PeriodicFormValues) => void
}

export function PeriodicFormDialog({ open, onOpenChange, donorNames, onSubmit }: PeriodicFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>تنظیم حمایت دوره‌ای</DialogTitle>
        </DialogHeader>
        <PeriodicForm donorNames={donorNames} onSubmit={onSubmit} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function PeriodicForm({
  donorNames,
  onSubmit,
  onCancel,
}: {
  donorNames: string[]
  onSubmit: (values: PeriodicFormValues) => void
  onCancel: () => void
}) {
  const [donor, setDonor] = useState("")
  const [amount, setAmount] = useState("")
  const [frequency, setFrequency] = useState<Frequency>("ماهانه")
  const [startDate, setStartDate] = useState(todayPersian())
  const [description, setDescription] = useState("")
  const [errors, setErrors] = useState<FormErrors<PeriodicFormValues>>({})

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const parsedAmount = parseAmount(amount)
    const cleanDate = normalizeDigits(startDate.trim())
    const next: FormErrors<PeriodicFormValues> = {}
    if (!donor.trim()) next.donor = "نام خیر را وارد کنید"
    if (!(parsedAmount > 0)) next.amount = "مبلغ باید یک عدد بزرگ‌تر از صفر باشد"
    if (!/^1[34]\d{2}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/.test(cleanDate))
      next.startDate = "تاریخ را به شکل 1405/01/15 وارد کنید"
    if (!description.trim()) next.description = "توضیحات را وارد کنید"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({
      donor: donor.trim(),
      amount: parsedAmount,
      frequency,
      startDate: cleanDate,
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <TextField
        id="periodic-donor"
        label="نام خیر"
        list="periodic-donor-options"
        autoComplete="off"
        value={donor}
        onChange={setDonor}
        error={errors.donor}
      />
      <datalist id="periodic-donor-options">
        {donorNames.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          id="periodic-amount"
          label="مبلغ هر دوره (تومان)"
          inputMode="numeric"
          dir="ltr"
          placeholder="500000"
          value={amount}
          onChange={setAmount}
          error={errors.amount}
        />
        <SelectField
          id="periodic-frequency"
          label="دوره پرداخت"
          value={frequency}
          options={FREQUENCIES}
          onChange={setFrequency}
        />
      </div>
      <TextField
        id="periodic-start"
        label="تاریخ شروع"
        dir="ltr"
        placeholder="1405/01/15"
        value={startDate}
        onChange={setStartDate}
        error={errors.startDate}
      />
      <TextField
        id="periodic-description"
        label="توضیحات"
        value={description}
        onChange={setDescription}
        error={errors.description}
      />
      <DialogFooter>
        <Button type="submit">ثبت حمایت دوره‌ای</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          انصراف
        </Button>
      </DialogFooter>
    </form>
  )
}
