export type ViewState = 'loading' | 'empty' | 'error'

export const MOCK_DELAY_MS = 700

export function parseViewState(value: string | null): ViewState | null {
  return value === 'loading' || value === 'empty' || value === 'error' ? value : null
}

export function mockDelay(ms = MOCK_DELAY_MS): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export async function simulateViewState(viewState: ViewState | null): Promise<void> {
  if (viewState === 'loading') {
    return new Promise<void>(() => {})
  }

  await mockDelay()

  if (viewState === 'error') {
    throw new Error('Mock request failed')
  }
}
