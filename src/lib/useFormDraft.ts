import { useEffect, useState } from 'react'

export function useFormDraft(key: string, snapshot: string, active: boolean) {
  const [autosaved, setAutosaved] = useState(false)

  useEffect(() => {
    if (!active) {
      setAutosaved(false)
      return
    }

    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(key, snapshot)
        setAutosaved(true)
      } catch {
        setAutosaved(false)
      }
    }, 500)

    return () => window.clearTimeout(timer)
  }, [key, snapshot, active])

  return autosaved
}

export function readFormDraft<T>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function clearFormDraft(key: string) {
  try {
    window.sessionStorage.removeItem(key)
  } catch {
    // Storage can be unavailable in private or embedded contexts.
  }
}
