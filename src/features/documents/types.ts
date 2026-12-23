export const DOCUMENT_FILE_TYPES = ['pdf', 'docx', 'txt', 'md'] as const

export type DocumentFileType = (typeof DOCUMENT_FILE_TYPES)[number]

export type DocumentStatus = 'queued' | 'processing' | 'ready' | 'failed'

export type SimulatedViewState = 'loading' | 'empty' | 'error'

export interface KnowledgeDocument {
  id: string
  filename: string
  fileType: DocumentFileType
  sizeBytes: number
  status: DocumentStatus
  chunks: number
  pageCount?: number
  addedAt: string
  failureReason?: string
}
