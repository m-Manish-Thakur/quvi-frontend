import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { InformationCircleIcon, Upload01Icon } from '@hugeicons/core-free-icons'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '../../components/PageHeader'
import { useToast } from '../../components/Toast'
import { cn } from '../../lib/cn'
import { parseViewState } from '../../lib/mock'
import { mockAgent } from '../agents/mockAgent'
import { DeleteDialog } from './components/DeleteDialog'
import { BulkDeleteDialog } from './components/BulkDeleteDialog'
import { DocumentsPanel, type DocumentFilter } from './components/DocumentsPanel'
import { DocumentsSkeleton } from './components/DocumentsSkeleton'
import { DocumentsSummary } from './components/DocumentsSummary'
import { DocumentsLoadError } from './components/KnowledgeStates'
import { UploadDialog } from './components/UploadDialog'
import type { KnowledgeDocument } from './types'
import { useDocuments } from './useDocuments'

export function KnowledgeBasePage() {
  const { showToast } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const viewState = parseViewState(searchParams.get('state'))
  const { status, documents, retry, addUploads, removeDocument } = useDocuments(viewState)

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<DocumentFilter>('all')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<KnowledgeDocument | null>(null)
  const [bulkDeleteTargets, setBulkDeleteTargets] = useState<KnowledgeDocument[] | null>(null)

  function handleUpload(files: File[]) {
    addUploads(files)
    setUploadOpen(false)
    const count = files.length
    showToast(`${count} ${count === 1 ? 'document' : 'documents'} queued for processing`)
  }

  function handleDeleteConfirm(document: KnowledgeDocument) {
    removeDocument(document.id)
    setDeleteTarget(null)
    showToast('Document deleted')
  }

  function handleBulkDeleteConfirm(targets: KnowledgeDocument[]) {
    targets.forEach((document) => removeDocument(document.id))
    setBulkDeleteTargets(null)
    showToast(`${targets.length} ${targets.length === 1 ? 'document' : 'documents'} deleted`)
  }

  function handleRetry() {
    if (viewState === 'error') {
      setSearchParams({}, { replace: true })
    } else {
      retry()
    }
  }

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Knowledge base"
        description={`The documents ${mockAgent.name} reads before it answers. Upload policies, guides and FAQs, and every reply cites the files it used.`}
        actions={
          <button
            type="button"
            className="btn btn-primary w-full sm:w-auto"
            onClick={() => setUploadOpen(true)}
            disabled={status !== 'ready'}
          >
            <HugeiconsIcon icon={Upload01Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
            Upload documents
          </button>
        }
      />

      {status === 'loading' && <DocumentsSkeleton />}

      {status === 'error' && (
        <div className="mt-6">
          <DocumentsLoadError onRetry={handleRetry} />
        </div>
      )}

      {status === 'ready' && (
        <div className={cn('mt-6', documents.length > 0 && 'space-y-5')}>
          {documents.length > 0 && <DocumentsSummary documents={documents} />}
          <DocumentsPanel
            documents={documents}
            query={query}
            filter={filter}
            onQueryChange={setQuery}
            onFilterChange={setFilter}
            onDelete={setDeleteTarget}
            onBulkDelete={setBulkDeleteTargets}
            onUpload={() => setUploadOpen(true)}
          />
          {documents.length > 0 && (
            <p className="flex items-start gap-2 px-1 text-[12.5px] leading-relaxed text-ink-3">
              <HugeiconsIcon
                icon={InformationCircleIcon}
                size={15}
                strokeWidth={1.7}
                className="mt-0.5 flex-none"
                aria-hidden="true"
              />
              <span>
                {mockAgent.name} answers only from documents marked Ready. New uploads are usually
                parsed and searchable within a minute.
              </span>
            </p>
          )}
        </div>
      )}

      {uploadOpen && (
        <UploadDialog
          agentName={mockAgent.name}
          onClose={() => setUploadOpen(false)}
          onUpload={handleUpload}
        />
      )}

      {deleteTarget && (
        <DeleteDialog
          document={deleteTarget}
          agentName={mockAgent.name}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
        />
      )}

      {bulkDeleteTargets && (
        <BulkDeleteDialog
          documents={bulkDeleteTargets}
          agentName={mockAgent.name}
          onClose={() => setBulkDeleteTargets(null)}
          onConfirm={handleBulkDeleteConfirm}
        />
      )}
    </div>
  )
}
