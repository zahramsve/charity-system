"use client"

import { useSyncExternalStore } from "react"
import { sampleData } from "@/lib/sample-data"
import type { AppData, Profile, Settings } from "@/lib/types"

/**
 * Keeps the app's data in one place and saves it in the browser (localStorage),
 * so changes survive page reloads and stay in sync between open tabs.
 * Replace this with API calls when a backend exists.
 *
 * Built on useSyncExternalStore: the server and the first render in the browser
 * use the sample data, then React switches to the saved data. This avoids
 * hydration mismatches.
 */

const STORAGE_KEY = "charity-system-data-v1"

type CollectionKey = "users" | "donations" | "periodicDonations" | "transactions"
type ItemOf<K extends CollectionKey> = AppData[K][number]

let state: AppData = sampleData
let initialized = false
const listeners = new Set<() => void>()

function loadSavedData(): AppData | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const saved = JSON.parse(raw) as Partial<AppData>
    // Fill in anything missing from older saved data
    return {
      ...sampleData,
      ...saved,
      profile: { ...sampleData.profile, ...saved.profile },
      settings: { ...sampleData.settings, ...saved.settings },
    }
  } catch {
    return null
  }
}

function emit() {
  for (const listener of listeners) listener()
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return
  initialized = true
  state = loadSavedData() ?? sampleData
  // Another tab changed the data
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return
    state = loadSavedData() ?? sampleData
    emit()
  })
}

function subscribe(listener: () => void) {
  ensureInitialized()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): AppData {
  ensureInitialized()
  return state
}

function getServerSnapshot(): AppData {
  return sampleData
}

function commit(next: AppData) {
  state = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Storage full or blocked: keep working in memory
  }
  emit()
}

function addItem<K extends CollectionKey>(key: K, item: Omit<ItemOf<K>, "id">): ItemOf<K> {
  const list = state[key] as ItemOf<K>[]
  const nextId = list.reduce((max, existing) => Math.max(max, existing.id), 0) + 1
  const created = { ...item, id: nextId } as ItemOf<K>
  commit({ ...state, [key]: [created, ...list] })
  return created
}

function updateItem<K extends CollectionKey>(key: K, id: number, changes: Partial<ItemOf<K>>) {
  commit({
    ...state,
    [key]: (state[key] as ItemOf<K>[]).map((item) => (item.id === id ? { ...item, ...changes } : item)),
  })
}

function removeItem(key: CollectionKey, id: number) {
  commit({ ...state, [key]: (state[key] as { id: number }[]).filter((item) => item.id !== id) })
}

function updateProfile(changes: Partial<Profile>) {
  commit({ ...state, profile: { ...state.profile, ...changes } })
}

function updateSettings(changes: Partial<Settings>) {
  commit({ ...state, settings: { ...state.settings, ...changes } })
}

function resetData() {
  commit(sampleData)
}

const actions = { addItem, updateItem, removeItem, updateProfile, updateSettings, resetData }

const noopSubscribe = () => () => {}

export function useData() {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  // False on the server and during hydration, true once saved data is in use
  const loaded = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
  return { ...data, loaded, ...actions }
}

/** Next reference number like "TXN007", based on donations and transactions already saved */
export function nextReferenceNumber(data: Pick<AppData, "donations" | "transactions">): string {
  const numbers = [...data.donations, ...data.transactions].map(
    (item) => Number(item.referenceNumber.replace(/\D/g, "")) || 0,
  )
  const next = Math.max(0, ...numbers) + 1
  return `TXN${String(next).padStart(3, "0")}`
}
