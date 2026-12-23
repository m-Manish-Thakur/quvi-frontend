import { useCallback, useEffect, useRef, useState } from 'react'
import {
  fetchDocuments,
  resolveFileType,
  shouldSimulateFailure,
} from './mockDocumentsApi'
import type { KnowledgeDocument, SimulatedViewState } from './types'

export type DocumentsLoadStatus = 'loading' | 'ready' | 'error'

interface UseDocumentsResult {
  status: DocumentsLoadStatus
  documents: KnowledgeDocument[]
  retry: () => void
  addUploads: (files: File[]) => void
  removeDocument: (id: string) => void
}

const QUEUED_DURATION_MS = 1400
const PROCESSING_DURATION_MS = 2200
const UPLOAD_STAGGER_MS = 450

export function useDocuments(viewState: SimulatedViewState | null): UseDocumentsResult {
  const [status, setStatus] = useState<DocumentsLoadStatus>('loading')
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([])
  const [reloadKey, setReloadKey] = useState(0)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    let cancelled = false
    setStatus('loading')

    fetchDocuments(viewState)
      .then((loaded) => {
        if (cancelled) return
        setDocuments(loaded)
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [viewState, reloadKey])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.length = 0
    }
  }, [])

  const retry = useCallback(() => {
    setReloadKey((current) => current + 1)
  }, [])

  const addUploads = useCallback((files: File[]) => {
    if (files.length === 0) return

    const now = Date.now()
    const uploaded: KnowledgeDocument[] = files.map((file, index) => ({
      id: `doc-${now}-${index}-${Math.random().toString(36).slice(2, 7)}`,
      filename: file.name,
      fileType: resolveFileType(file.name),
      sizeBytes: file.size,
      status: 'queued',
      chunks: 0,
      addedAt: new Date(now + index).toISOString(),
    }))

    setDocuments((current) => [...uploaded, ...current])

    uploaded.forEach((document, index) => {
      const stagger = index * UPLOAD_STAGGER_MS

      const processingTimer = window.setTimeout(() => {
        setDocuments((current) =>
          current.map((item): KnowledgeDocument =>
            item.id === document.id ? { ...item, status: 'processing' } : item,
          ),
        )
      }, QUEUED_DURATION_MS + stagger)

      const finishedTimer = window.setTimeout(
        () => {
          const failed = shouldSimulateFailure(document.filename)
          const estimatedChunks = Math.max(
            3,
            Math.min(90, Math.round(document.sizeBytes / 48000)),
          )
          const patch: Partial<KnowledgeDocument> = failed
            ? {
                status: 'failed',
                failureReason: 'Could not read the file. Try exporting it again.',
              }
            : { status: 'ready', chunks: estimatedChunks }

          setDocuments((current) =>
            current.map((item): KnowledgeDocument =>
              item.id === document.id ? { ...item, ...patch } : item,
            ),
          )
        },
        QUEUED_DURATION_MS + PROCESSING_DURATION_MS + stagger,
      )

      timersRef.current.push(processingTimer, finishedTimer)
    })
  }, [])

  const removeDocument = useCallback((id: string) => {
    setDocuments((current) => current.filter((document) => document.id !== id))
  }, [])

  return { status, documents, retry, addUploads, removeDocument }
}
