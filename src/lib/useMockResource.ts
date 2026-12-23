import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { parseViewState, type ViewState } from './mock'

export type LoadStatus = 'loading' | 'ready' | 'error'

interface UseMockResourceResult<T> {
  status: LoadStatus
  data: T | null
  simulated: ViewState | null
  retry: () => void
  updateData: (updater: T | ((current: T) => T)) => void
}

export function useMockResource<T>(
  load: (viewState: ViewState | null) => Promise<T>,
): UseMockResourceResult<T> {
  const [searchParams, setSearchParams] = useSearchParams()
  const simulated = parseViewState(searchParams.get('state'))
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [data, setData] = useState<T | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    load(simulated)
      .then((result) => {
        if (cancelled) return
        setData(result)
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [load, simulated, reloadKey])

  const retry = useCallback(() => {
    if (simulated === 'error') {
      setSearchParams({}, { replace: true })
    } else {
      setReloadKey((current) => current + 1)
    }
  }, [simulated, setSearchParams])

  const updateData = useCallback((updater: T | ((current: T) => T)) => {
    setData((current) => {
      if (current === null) return current
      return typeof updater === 'function' ? (updater as (value: T) => T)(current) : updater
    })
  }, [])

  return { status, data, simulated, retry, updateData }
}
