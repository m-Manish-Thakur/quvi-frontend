import { simulateViewState, type ViewState } from '../../lib/mock'
import { createMockConversations, type Conversation } from '../conversations/mockConversations'
import { createSeedDocuments } from '../documents/mockDocuments'
import type { KnowledgeDocument } from '../documents/types'

export interface OverviewData {
  documents: KnowledgeDocument[]
  conversations: Conversation[]
  totalConversations: number
  answeredFromDocsPercent: number
}

export async function loadOverview(viewState: ViewState | null): Promise<OverviewData> {
  await simulateViewState(viewState)
  const empty = viewState === 'empty'

  return {
    documents: empty ? [] : createSeedDocuments(),
    conversations: empty ? [] : createMockConversations(),
    totalConversations: empty ? 0 : 148,
    answeredFromDocsPercent: empty ? 0 : 96,
  }
}
