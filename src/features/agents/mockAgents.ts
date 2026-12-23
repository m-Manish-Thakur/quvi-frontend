import { simulateViewState, type ViewState } from '../../lib/mock'

export interface AgentModelOption {
  id: string
  label: string
  provider: string
  note: string
}

export const AGENT_MODELS: AgentModelOption[] = [
  {
    id: 'openai/gpt-4o-mini',
    label: 'GPT-4o mini',
    provider: 'OpenAI',
    note: 'Fast and affordable. A good default for support answers.',
  },
  {
    id: 'anthropic/claude-3.5-haiku',
    label: 'Claude 3.5 Haiku',
    provider: 'Anthropic',
    note: 'Careful, concise answers with strong instruction following.',
  },
  {
    id: 'google/gemini-2.0-flash-001',
    label: 'Gemini 2.0 Flash',
    provider: 'Google',
    note: 'Low latency for high-volume widget chats.',
  },
]

export type AgentStatus = 'live' | 'draft'

export interface AgentRecord {
  id: string
  name: string
  companyName: string
  role: string
  status: AgentStatus
  model: string
  instructions: string
  welcomeMessage: string
  allowedDomains: string[]
  documentCount: number
  readyDocumentCount: number
  conversationCount: number
  updatedAt: string
  lastTestedAt: string
}

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()
}

export function getModelOption(modelId: string): AgentModelOption | undefined {
  return AGENT_MODELS.find((option) => option.id === modelId)
}

export function getModelLabel(modelId: string): string {
  const model = getModelOption(modelId)
  return model ? `${model.label} (${model.provider})` : modelId
}

export function createMockAgents(): AgentRecord[] {
  return [
    {
      id: 'acme-support',
      name: 'Acme Support',
      companyName: 'Northwind Labs',
      role: 'Customer support agent',
      status: 'live',
      model: 'openai/gpt-4o-mini',
      instructions:
        "You answer customer questions for Northwind Labs using only the documents in this workspace.\n\nLead with the answer, then add the one detail that matters. Cite the document you used by name. If the documents do not cover the question, say you don't know and offer to pass it to the support team. Never promise refunds, discounts or delivery dates that are not written in a policy.",
      welcomeMessage:
        "Hi, I'm Acme Support. Ask me about returns, shipping, warranty or pricing, and I'll answer from Northwind Labs' own documents.",
      allowedDomains: ['acme.com', 'help.acme.com'],
      documentCount: 9,
      readyDocumentCount: 6,
      conversationCount: 148,
      updatedAt: hoursAgo(2),
      lastTestedAt: hoursAgo(52),
    },
    {
      id: 'sales-assistant',
      name: 'Sales Assistant',
      companyName: 'Northwind Labs',
      role: 'Pre-sales product guide',
      status: 'draft',
      model: 'anthropic/claude-3.5-haiku',
      instructions:
        'You help prospective buyers understand the product range. Use the catalogue and pricing FAQ to answer questions. Do not invent lead times or discounts. When a visitor asks for a quote, collect their company name, email and unit count for the sales team.',
      welcomeMessage:
        'Hi! I can help you compare desks, storage and accessories. What kind of workspace are you furnishing?',
      allowedDomains: ['northwind.co'],
      documentCount: 4,
      readyDocumentCount: 4,
      conversationCount: 23,
      updatedAt: hoursAgo(72),
      lastTestedAt: hoursAgo(30),
    },
    {
      id: 'it-helpdesk',
      name: 'IT Helpdesk',
      companyName: 'Northwind Labs',
      role: 'Employee IT support',
      status: 'draft',
      model: 'google/gemini-2.0-flash-001',
      instructions:
        'You answer internal IT questions for Northwind Labs employees using the IT handbook and device guides. Always point people to the service desk when a request needs a human or admin access.',
      welcomeMessage:
        'Hi! Ask me about laptops, VPN access, printers or software requests.',
      allowedDomains: [],
      documentCount: 0,
      readyDocumentCount: 0,
      conversationCount: 0,
      updatedAt: hoursAgo(144),
      lastTestedAt: hoursAgo(144),
    },
  ]
}

let agentStore: AgentRecord[] | null = null

function getAgentStore(): AgentRecord[] {
  if (!agentStore) agentStore = createMockAgents()
  return agentStore
}

export function saveAgentRecord(agent: AgentRecord): void {
  const store = getAgentStore()
  const index = store.findIndex((record) => record.id === agent.id)
  if (index >= 0) {
    store[index] = agent
  } else {
    store.unshift(agent)
  }
}

export function getAgentRecord(agentId: string): AgentRecord | null {
  return getAgentStore().find((agent) => agent.id === agentId) ?? null
}

export async function loadAgents(viewState: ViewState | null): Promise<AgentRecord[]> {
  await simulateViewState(viewState)
  return viewState === 'empty' ? [] : [...getAgentStore()]
}

export interface AgentSettingsData {
  agent: AgentRecord | null
  models: AgentModelOption[]
}

export async function loadAgentSettings(
  viewState: ViewState | null,
  agentId: string,
): Promise<AgentSettingsData> {
  await simulateViewState(viewState)
  if (viewState === 'empty') {
    return { agent: null, models: AGENT_MODELS }
  }
  return { agent: getAgentRecord(agentId), models: AGENT_MODELS }
}
