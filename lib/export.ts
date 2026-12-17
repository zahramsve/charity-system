type Cell = string | number | null | undefined

function escapeCell(value: Cell): string {
  if (value === null || value === undefined) return ""
  let text = String(value)
  // Stop spreadsheet apps from running cell text as a formula
  if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`
  if (/[",\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`
  return text
}

/**
 * Download rows as a CSV file that opens in Excel.
 * The UTF-8 BOM makes Excel read the Persian text correctly.
 */
export function downloadCsv(fileName: string, headers: string[], rows: Cell[][]) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(","))
  const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = fileName.endsWith(".csv") ? fileName : `${fileName}.csv`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
