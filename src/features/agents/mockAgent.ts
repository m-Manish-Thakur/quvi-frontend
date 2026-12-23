export interface Agent {
  id: string
  name: string
  companyName: string
  role: string
}

export interface CurrentUser {
  name: string
  email: string
  initials: string
}

export const mockAgent: Agent = {
  id: 'acme-support',
  name: 'Acme Support',
  companyName: 'Northwind Labs',
  role: 'Customer support agent',
}

export const currentUser: CurrentUser = {
  name: 'Maya Chen',
  email: 'maya@northwind.co',
  initials: 'MC',
}
