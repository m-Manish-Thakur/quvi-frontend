import { Component, type ErrorInfo, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { AlertCircleIcon } from '@hugeicons/core-free-icons'

interface AppErrorBoundaryProps {
  children: ReactNode
}

interface AppErrorBoundaryState {
  hasError: boolean
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-10">
        <section className="solid-panel w-full max-w-lg rounded-panel px-6 py-10 text-center sm:px-8">
          <span className="mx-auto flex size-12 items-center justify-center rounded-tile border border-danger/20 bg-danger-soft text-danger">
            <HugeiconsIcon icon={AlertCircleIcon} size={24} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-ink">
            Something went wrong
          </h1>
          <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-ink-2">
            This screen hit an unexpected interface error. Your workspace data has not been changed.
          </p>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => window.location.reload()}
          >
            Reload workspace
          </button>
        </section>
      </div>
    )
  }
}
