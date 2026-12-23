import { createSeedDocuments } from './mockDocuments'
import {
  DOCUMENT_FILE_TYPES,
  type DocumentFileType,
  type KnowledgeDocument,
  type SimulatedViewState,
} from './types'

export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024
export const ALLOWED_FILE_TYPES_LABEL = 'PDF, DOCX, TXT or MD'

const LOAD_DELAY_MS = 900

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export async function fetchDocuments(
  viewState: SimulatedViewState | null,
): Promise<KnowledgeDocument[]> {
  if (viewState === 'loading') {
    return new Promise<KnowledgeDocument[]>(() => {})
  }

  await wait(LOAD_DELAY_MS)

  if (viewState === 'error') {
    throw new Error('The documents request timed out.')
  }

  if (viewState === 'empty') {
    return []
  }

  return createSeedDocuments()
}

export function getFileExtension(filename: string): string {
  const dot = filename.lastIndexOf('.')
  return dot === -1 ? '' : filename.slice(dot + 1).toLowerCase()
}

export function isAllowedFileType(filename: string): boolean {
  const extension = getFileExtension(filename)
  return DOCUMENT_FILE_TYPES.some((type) => type === extension)
}

export function resolveFileType(filename: string): DocumentFileType {
  const extension = getFileExtension(filename)
  return DOCUMENT_FILE_TYPES.find((type) => type === extension) ?? 'txt'
}

export function shouldSimulateFailure(filename: string): boolean {
  return /scan|encrypted/i.test(filename)
}
