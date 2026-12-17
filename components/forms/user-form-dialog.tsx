"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SelectField, TextField } from "@/components/form-fields"
import { USER_ROLES, USER_STATUSES, type User, type UserRole, type UserStatus } from "@/lib/types"
import { isValidEmail, isValidMobile, normalizeDigits, type FormErrors } from "@/lib/validation"

export type UserFormValues = Pick<User, "name" | "email" | "phone" | "role" | "status">

interface UserFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The user being edited; leave empty to create a new one */
  user?: User
  /** Emails already in use by other users */
  takenEmails: string[]
  onSubmit: (values: UserFormValues) => void
}

export function UserFormDialog({ open, onOpenChange, user, takenEmails, onSubmit }: UserFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{user ? "ویرایش کاربر" : "افزودن کاربر جدید"}</DialogTitle>
        </DialogHeader>
        <UserForm user={user} takenEmails={takenEmails} onSubmit={onSubmit} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function UserForm({
  user,
  takenEmails,
  onSubmit,
  onCancel,
}: {
  user?: User
  takenEmails: string[]
  onSubmit: (values: UserFormValues) => void
  onCancel: () => void
}) {
  const [name, setName] = useState(user?.name ?? "")
  const [email, setEmail] = useState(user?.email ?? "")
  const [phone, setPhone] = useState(user?.phone ?? "")
  const [role, setRole] = useState<UserRole>(user?.role ?? "خیر")
  const [status, setStatus] = useState<UserStatus>(user?.status ?? "فعال")
  const [errors, setErrors] = useState<FormErrors<UserFormValues>>({})

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const next: FormErrors<UserFormValues> = {}
    const cleanEmail = email.trim().toLowerCase()
    if (!name.trim()) next.name = "نام را وارد کنید"
    if (!isValidEmail(cleanEmail)) next.email = "ایمیل معتبر نیست"
    else if (takenEmails.includes(cleanEmail)) next.email = "این ایمیل قبلاً ثبت شده است"
    if (!isValidMobile(phone)) next.phone = "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود"
    setErrors(next)
    if (Object.keys(next).length > 0) return

    onSubmit({ name: name.trim(), email: cleanEmail, phone: normalizeDigits(phone.trim()), role, status })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <TextField id="user-name" label="نام و نام خانوادگی" value={name} onChange={setName} error={errors.name} />
      <TextField
        id="user-email"
        label="ایمیل"
        type="email"
        dir="ltr"
        value={email}
        onChange={setEmail}
        error={errors.email}
      />
      <TextField
        id="user-phone"
        label="شماره موبایل"
        inputMode="tel"
        dir="ltr"
        placeholder="09123456789"
        value={phone}
        onChange={setPhone}
        error={errors.phone}
      />
      <div className="grid grid-cols-2 gap-4">
        <SelectField id="user-role" label="نقش" value={role} options={USER_ROLES} onChange={setRole} />
        <SelectField id="user-status" label="وضعیت" value={status} options={USER_STATUSES} onChange={setStatus} />
      </div>
      <DialogFooter>
        <Button type="submit">{user ? "ذخیره تغییرات" : "افزودن کاربر"}</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          انصراف
        </Button>
      </DialogFooter>
    </form>
  )
}
