import { simulateViewState, type ViewState } from '../../lib/mock'

export interface CompanyProfile {
  name: string
  website: string
  supportEmail: string
  description: string
  updatedAt: string | null
}

export function createMockCompanyProfile(): CompanyProfile {
  return {
    name: 'Northwind Labs',
    website: 'https://northwind.co',
    supportEmail: 'support@northwind.co',
    description:
      'Ergonomic office furniture and standing desks for growing teams. We sell direct and through a small network of dealers.',
    updatedAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
  }
}

export function createEmptyCompanyProfile(): CompanyProfile {
  return {
    name: '',
    website: '',
    supportEmail: '',
    description: '',
    updatedAt: null,
  }
}

export async function loadCompanyProfile(viewState: ViewState | null): Promise<CompanyProfile> {
  await simulateViewState(viewState)
  return viewState === 'empty' ? createEmptyCompanyProfile() : createMockCompanyProfile()
}
