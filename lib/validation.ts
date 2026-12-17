const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩"

/** Turn Persian/Arabic digits into English digits so numbers typed on a Persian keyboard still work */
export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const persian = PERSIAN_DIGITS.indexOf(digit)
    return String(persian >= 0 ? persian : ARABIC_DIGITS.indexOf(digit))
  })
}

/** Parse an amount typed by the user ("1,500,000" or "۱۵۰۰۰۰۰"); returns NaN when invalid */
export function parseAmount(value: string): number {
  const cleaned = normalizeDigits(value).replace(/[,،\s]/g, "")
  if (!/^\d+$/.test(cleaned)) return NaN
  return Number(cleaned)
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

/** Iranian mobile number: 09xxxxxxxxx */
export function isValidMobile(value: string): boolean {
  return /^09\d{9}$/.test(normalizeDigits(value.trim()))
}

/** Landline or mobile: 8 to 11 digits, optionally starting with 0 */
export function isValidPhone(value: string): boolean {
  return /^0?\d{8,10}$/.test(normalizeDigits(value.trim()))
}

/** Iranian national ID (کد ملی): 10 digits with a valid check digit */
export function isValidNationalId(value: string): boolean {
  const code = normalizeDigits(value.trim())
  if (!/^\d{10}$/.test(code) || /^(\d)\1{9}$/.test(code)) return false
  const check = Number(code[9])
  const sum = code
    .slice(0, 9)
    .split("")
    .reduce((total, digit, index) => total + Number(digit) * (10 - index), 0)
  const remainder = sum % 11
  return remainder < 2 ? check === remainder : check === 11 - remainder
}

export type FormErrors<T> = Partial<Record<keyof T, string>>
