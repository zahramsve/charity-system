export type UserRole = "مدیر" | "خیر"
export type UserStatus = "فعال" | "غیرفعال"

export interface User {
  id: number
  name: string
  email: string
  phone: string
  role: UserRole
  status: UserStatus
  joinDate: string
  totalDonations: number
  avatar?: string
}

export type DonationType = "یکبار" | "ماهانه"
export type DonationStatus = "تکمیل شده" | "در انتظار" | "لغو شده" | "در حال بررسی"
export type PaymentMethod = "کارت بانکی" | "انتقال بانکی" | "کیف پول"

export interface Donation {
  id: number
  donor: string
  donorAvatar?: string
  amount: number
  type: DonationType
  status: DonationStatus
  description: string
  date: string
  paymentMethod: PaymentMethod
  referenceNumber: string
}

export type Frequency = "ماهانه" | "دو ماهه" | "سه ماهه"
export type PeriodicStatus = "فعال" | "متوقف" | "در انتظار"

export interface PeriodicDonation {
  id: number
  donor: string
  donorAvatar?: string
  amount: number
  frequency: Frequency
  status: PeriodicStatus
  description: string
  startDate: string
  nextPayment: string
  totalPaid: number
  paymentsCount: number
}

export type TransactionType = "دریافت" | "پرداخت"
export type TransactionStatus = "موفق" | "در انتظار" | "ناموفق"

export interface Transaction {
  id: number
  type: TransactionType
  amount: number
  status: TransactionStatus
  description: string
  date: string
  time: string
  referenceNumber: string
  paymentMethod: PaymentMethod
  donor: string
  donorAvatar?: string
}

export interface Profile {
  name: string
  email: string
  phone: string
  role: UserRole
  status: UserStatus
  joinDate: string
  totalDonations: number
  donationsCount: number
  address: string
  nationalId: string
  avatar: string
}

export interface Settings {
  charityName: string
  contactEmail: string
  contactPhone: string
  currency: string
}

export interface AppData {
  users: User[]
  donations: Donation[]
  periodicDonations: PeriodicDonation[]
  transactions: Transaction[]
  profile: Profile
  settings: Settings
}

export const PAYMENT_METHODS: PaymentMethod[] = ["کارت بانکی", "انتقال بانکی", "کیف پول"]
export const DONATION_TYPES: DonationType[] = ["یکبار", "ماهانه"]
export const DONATION_STATUSES: DonationStatus[] = ["تکمیل شده", "در انتظار", "در حال بررسی", "لغو شده"]
export const FREQUENCIES: Frequency[] = ["ماهانه", "دو ماهه", "سه ماهه"]
export const PERIODIC_STATUSES: PeriodicStatus[] = ["فعال", "متوقف", "در انتظار"]
export const TRANSACTION_TYPES: TransactionType[] = ["دریافت", "پرداخت"]
export const TRANSACTION_STATUSES: TransactionStatus[] = ["موفق", "در انتظار", "ناموفق"]
export const USER_ROLES: UserRole[] = ["مدیر", "خیر"]
export const USER_STATUSES: UserStatus[] = ["فعال", "غیرفعال"]

/** Number of months in each recurring donation period */
export const MONTHS_PER_PERIOD: Record<Frequency, number> = {
  ماهانه: 1,
  "دو ماهه": 2,
  "سه ماهه": 3,
}
