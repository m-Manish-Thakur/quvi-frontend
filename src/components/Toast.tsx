import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AlertCircleIcon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'

type ToastTone = 'success' | 'danger'

interface ToastItem {
  id: number
  message: string
  tone: ToastTone
}

interface ToastContextValue {
  showToast: (message: string, tone?: ToastTone) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null)

  useEffect(() => {
    if (!toast) return
    const duration = toast.tone === 'danger' ? 6000 : 3500
    const timer = window.setTimeout(() => setToast(null), duration)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message: string, tone: ToastTone = 'success') => {
    setToast({ id: Date.now(), message, tone })
  }, [])

  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <div className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center sm:inset-x-auto sm:bottom-6 sm:right-6 sm:justify-end">
          <div
            key={toast.id}
            role={toast.tone === 'danger' ? 'alert' : 'status'}
            aria-live={toast.tone === 'danger' ? 'assertive' : 'polite'}
            className="toast flex max-w-md items-center gap-3 px-4 py-3 text-sm font-medium text-ink"
          >
            <span
              className={
                toast.tone === 'danger'
                  ? 'flex size-8 flex-none items-center justify-center rounded-control bg-danger-soft text-danger'
                  : 'flex size-8 flex-none items-center justify-center rounded-control bg-success-soft text-success'
              }
              aria-hidden="true"
            >
              <HugeiconsIcon
                icon={toast.tone === 'danger' ? AlertCircleIcon : CheckmarkCircle02Icon}
                size={17}
                strokeWidth={1.9}
              />
            </span>
            {toast.message}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
