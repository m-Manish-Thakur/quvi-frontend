import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, FilterRemoveIcon, Search01Icon } from '@hugeicons/core-free-icons'
import { FilterChips } from '../../../components/FilterChips'
import { SearchField } from '../../../components/SearchField'
import { cn } from '../../../lib/cn'
import { formatAddedDate, formatFileSize } from '../../../lib/format'
import type { KnowledgeDocument } from '../types'
import { FileTypeTile } from './FileTypeTile'
import { EmptyDocuments } from './KnowledgeStates'
import { StatusPill } from './StatusPill'

export type DocumentFilter = 'all' | 'ready' | 'in_progress' | 'failed'

interface DocumentsPanelProps {
  documents: KnowledgeDocument[]
  query: string
  filter: DocumentFilter
  onQueryChange: (value: string) => void
  onFilterChange: (filter: DocumentFilter) => void
  onDelete: (document: KnowledgeDocument) => void
  onBulkDelete: (documents: KnowledgeDocument[]) => void
  onUpload: () => void
}

const FILTERS: Array<{ value: DocumentFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'ready', label: 'Ready' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'failed', label: 'Failed' },
]

const ROW_COLUMNS =
  'grid-cols-[20px_minmax(0,1fr)_auto_40px] gap-x-3 sm:gap-x-4 md:grid-cols-[20px_minmax(0,1fr)_140px_84px_40px] lg:grid-cols-[20px_minmax(0,1fr)_148px_84px_112px_40px]'

const CHECKBOX_CLASS =
  'size-4 cursor-pointer rounded border-line-strong accent-[var(--accent)] align-middle'

function matchesFilter(document: KnowledgeDocument, filter: DocumentFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'in_progress') {
    return document.status === 'queued' || document.status === 'processing'
  }
  return document.status === filter
}

export function DocumentsPanel({
  documents,
  query,
  filter,
  onQueryChange,
  onFilterChange,
  onDelete,
  onBulkDelete,
  onUpload,
}: DocumentsPanelProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    setSelectedIds((current) => {
      const next = new Set([...current].filter((id) => documents.some((doc) => doc.id === id)))
      return next.size === current.size ? current : next
    })
  }, [documents])

  const counts: Record<DocumentFilter, number> = {
    all: documents.length,
    ready: documents.filter((document) => document.status === 'ready').length,
    in_progress: documents.filter(
      (document) => document.status === 'queued' || document.status === 'processing',
    ).length,
    failed: documents.filter((document) => document.status === 'failed').length,
  }

  const normalizedQuery = query.trim().toLowerCase()
  const visibleDocuments = documents.filter(
    (document) =>
      matchesFilter(document, filter) &&
      (normalizedQuery.length === 0 ||
        document.filename.toLowerCase().includes(normalizedQuery)),
  )

  if (documents.length === 0) {
    return (
      <section className="solid-panel overflow-hidden rounded-panel" aria-label="Documents">
        <EmptyDocuments onUpload={onUpload} />
      </section>
    )
  }

  function clearFilters() {
    onQueryChange('')
    onFilterChange('all')
  }

  const selectedDocuments = documents.filter((document) => selectedIds.has(document.id))
  const allVisibleSelected =
    visibleDocuments.length > 0 &&
    visibleDocuments.every((document) => selectedIds.has(document.id))

  function toggleSelect(id: string) {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleAllVisible() {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (allVisibleSelected) {
        visibleDocuments.forEach((document) => next.delete(document.id))
      } else {
        visibleDocuments.forEach((document) => next.add(document.id))
      }
      return next
    })
  }

  return (
    <section className="solid-panel rounded-panel" aria-label="Documents">
      <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <SearchField
          value={query}
          onChange={onQueryChange}
          placeholder="Search documents…"
          ariaLabel="Search documents"
          className="lg:max-w-xs"
        />

        <FilterChips
          ariaLabel="Filter by status"
          value={filter}
          onChange={onFilterChange}
          options={FILTERS.map((option) => ({ ...option, count: counts[option.value] }))}
        />
      </div>

      {selectedDocuments.length > 0 ? (
        <div className="flex flex-col gap-2 border-b border-line bg-gold-soft px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-[13px] font-medium text-ink" role="status">
            {selectedDocuments.length} selected
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-secondary h-9 px-3 text-[13px]"
              onClick={() => setSelectedIds(new Set())}
            >
              Clear selection
            </button>
            <button
              type="button"
              className="btn btn-danger h-9 px-3 text-[13px]"
              onClick={() => onBulkDelete(selectedDocuments)}
            >
              <HugeiconsIcon icon={Delete02Icon} size={15} strokeWidth={1.8} aria-hidden="true" />
              Delete selected
            </button>
          </div>
        </div>
      ) : null}

      <div
        className={cn(
          'hidden items-center border-b border-line bg-surface-2 px-4 py-2.5 text-[12px] font-semibold text-ink-3 sm:px-5 md:sticky md:top-14 md:z-20 md:grid',
          ROW_COLUMNS,
        )}
      >
        <input
          type="checkbox"
          checked={allVisibleSelected}
          onChange={toggleAllVisible}
          aria-label="Select all visible documents"
          className={CHECKBOX_CLASS}
        />
        <span>Document</span>
        <span>Status</span>
        <span>Chunks</span>
        <span className="hidden lg:block">Added</span>
        <span />
      </div>

      {visibleDocuments.length > 0 ? (
        <ul className="divide-y divide-line">
          {visibleDocuments.map((document) => (
              <li
                key={document.id}
                className={cn(
                  'grid items-center px-4 py-3.5 transition-colors duration-150 hover:bg-surface-2 sm:px-5',
                  ROW_COLUMNS,
                  selectedIds.has(document.id) && 'bg-gold-soft/60',
                )}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(document.id)}
                  onChange={() => toggleSelect(document.id)}
                  aria-label={`Select ${document.filename}`}
                  className={CHECKBOX_CLASS}
                />
                <div className="flex min-w-0 items-center gap-3">
                <FileTypeTile fileType={document.fileType} />
                <div className="min-w-0">
                  <p
                    className="truncate text-[14.5px] font-medium leading-snug text-ink"
                    title={document.filename}
                  >
                    {document.filename}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-ink-3">
                    {formatFileSize(document.sizeBytes)}
                    {document.pageCount ? `, ${document.pageCount} pages` : ''}
                  </p>
                </div>
              </div>

              <div className="min-w-0 max-w-[132px] sm:max-w-[160px] md:max-w-none">
                <StatusPill status={document.status} />
                {document.status === 'failed' && document.failureReason && (
                  <p
                    className="mt-1.5 line-clamp-2 text-xs leading-snug text-ink-3 md:line-clamp-1"
                    title={document.failureReason}
                  >
                    {document.failureReason}
                  </p>
                )}
              </div>

              <div className="hidden text-[13.5px] tabular-nums text-ink-2 md:block">
                {document.status === 'ready' ? (
                  <>
                    <span className="sr-only">Chunks: </span>
                    {document.chunks}
                  </>
                ) : (
                  <>
                    <span aria-hidden="true" className="text-ink-3">
                      —
                    </span>
                    <span className="sr-only">No chunks yet</span>
                  </>
                )}
              </div>

              <div className="hidden text-[13.5px] tabular-nums text-ink-2 lg:block">
                <span className="sr-only">Added </span>
                <time dateTime={document.addedAt}>{formatAddedDate(document.addedAt)}</time>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="icon-btn icon-btn-danger"
                  onClick={() => onDelete(document)}
                  aria-label={`Delete ${document.filename}`}
                  title="Delete document"
                >
                  <HugeiconsIcon
                    icon={Delete02Icon}
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="px-6 py-14 text-center sm:py-16">
                <span className="mx-auto flex size-12 items-center justify-center rounded-tile border border-gold/40 bg-gold-soft text-gold-ink">
            <HugeiconsIcon icon={Search01Icon} size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <p className="mt-4 text-[15px] font-medium text-ink">
            {normalizedQuery
              ? `No documents match “${query.trim()}”`
              : 'No documents in this view'}
          </p>
          <p className="mx-auto mt-1.5 max-w-[42ch] text-[13.5px] leading-relaxed text-ink-2">
            {normalizedQuery
              ? 'Try a shorter filename or clear the status filter.'
              : 'Choose another status, or clear the filters to see every document.'}
          </p>
          <button type="button" className="btn btn-secondary mt-5" onClick={clearFilters}>
            <HugeiconsIcon icon={FilterRemoveIcon} size={16} strokeWidth={1.8} aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}
