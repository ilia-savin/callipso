import { useSyncExternalStore } from 'react'
import { localizedPath, type Lang } from './i18n'

/**
 * The client's shortlist: tour ids only (not copies of tour data), so prices and
 * availability are always fresh. Stored in localStorage, kept in memory as well,
 * so the shortlist still works for the session if storage is blocked.
 */

const KEY = 'callipso.shortlist.v1'
const MAX_ITEMS = 50
const ID_PATTERN = /^[a-z0-9-]{1,64}$/

/** Accepts anything (localStorage, URL) and returns a clean, de-duplicated id list. */
export function sanitizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const ids = value.filter((x): x is string => typeof x === 'string' && ID_PATTERN.test(x))
  return [...new Set(ids)].slice(0, MAX_ITEMS)
}

function readStorage(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? sanitizeIds(JSON.parse(raw)) : []
  } catch {
    return []
  }
}

let ids: string[] = readStorage()
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function save(next: string[]) {
  ids = sanitizeIds(next)
  try {
    localStorage.setItem(KEY, JSON.stringify(ids))
  } catch {
    // Private mode or full storage: keep the in-memory copy.
  }
  notify()
}

// Keep several open tabs in sync.
window.addEventListener('storage', (event) => {
  if (event.key === KEY) {
    ids = readStorage()
    notify()
  }
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const shortlist = {
  toggle: (id: string) => save(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]),
  remove: (id: string) => save(ids.filter((x) => x !== id)),
  addAll: (newIds: string[]) => save([...ids, ...newIds]),
}

export function useShortlist() {
  const current = useSyncExternalStore(subscribe, () => ids)
  return { ids: current, has: (id: string) => current.includes(id) }
}

/** Link that opens the shortlist on any device. Contains tour ids only, no personal data. */
export function shareUrl(list: string[], lang: Lang) {
  return `${window.location.origin}${localizedPath(lang, '/shortlist')}?ids=${list.join(',')}`
}

export function idsFromQuery(value: string | null) {
  return value ? sanitizeIds(value.split(',')) : []
}
