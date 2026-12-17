const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Asia/Tehran",
})

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Tehran",
})

const pad = (n: number) => String(n).padStart(2, "0")

/** Today's date in the Persian (Solar Hijri) calendar, e.g. "1405/09/26" */
export function todayPersian(date: Date = new Date()): string {
  const parts = persianFormatter.formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  return `${get("year")}/${get("month")}/${get("day")}`
}

/** Current time in Tehran, e.g. "14:30" */
export function currentTime(date: Date = new Date()): string {
  return timeFormatter.format(date)
}

/** Last valid day of a Persian month (leap years are ignored for Esfand) */
function daysInPersianMonth(month: number): number {
  if (month <= 6) return 31
  if (month <= 11) return 30
  return 29
}

/** Add whole months to a Persian date string ("1403/06/15" + 2 => "1403/08/15") */
export function addPersianMonths(dateString: string, months: number): string {
  const [year, month, day] = dateString.split("/").map(Number)
  if (!year || !month || !day) return dateString
  const totalMonths = year * 12 + (month - 1) + months
  const newYear = Math.floor(totalMonths / 12)
  const newMonth = (totalMonths % 12) + 1
  const newDay = Math.min(day, daysInPersianMonth(newMonth))
  return `${newYear}/${pad(newMonth)}/${pad(newDay)}`
}

/** Compare two Persian date strings in yyyy/mm/dd form (newest first when used in sort) */
export function comparePersianDatesDesc(a: string, b: string): number {
  return b.localeCompare(a)
}
