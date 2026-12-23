import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, Delete02Icon } from '@hugeicons/core-free-icons'
import { Modal } from '../../../components/Modal'
import type { KnowledgeDocument } from '../types'

interface BulkDeleteDialogProps {
  documents: KnowledgeDocument[]
  agentName: string
  onClose: () => void
  onConfirm: (documents: KnowledgeDocument[]) => void
}

export function BulkDeleteDialog({
  documents,
  agentName,
  onClose,
  onConfirm,
}: BulkDeleteDialogProps) {
  const count = documents.length
  const names = documents.slice(0, 3).map((document) => document.filename)
  const preview = count > 3 ? `${names.join(', ')} and ${count - 3} more` : names.join(', ')

  return (
    <Modal open onClose={onClose} labelledBy="bulk-delete-dialog-title">
      <div className="modal-card">
        <div className="px-6 pb-6 pt-6 sm:px-7 sm:pt-7">
          <div className="flex items-start justify-between gap-4">
            <span className="flex size-11 items-center justify-center rounded-tile bg-danger-soft text-danger">
              <HugeiconsIcon icon={Delete02Icon} size={21} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <button
              type="button"
              className="icon-btn -mr-2 -mt-1"
              onClick={onClose}
              aria-label="Close dialog"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
          <h2
            id="bulk-delete-dialog-title"
            className="mt-4 text-[18px] font-semibold tracking-[-0.01em] text-ink"
          >
            Delete {count} {count === 1 ? 'document' : 'documents'}?
          </h2>
          <p className="mt-2 break-words text-sm leading-relaxed text-ink-2">
            <span className="font-medium text-ink">{preview}</span> and the indexed chunks for
            {count === 1 ? ' it' : ' them'} will be removed from {agentName}. Visitors will no
            longer get answers from {count === 1 ? 'it' : 'them'}. This can't be undone.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-line bg-surface-2 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onConfirm(documents)}
          >
            <HugeiconsIcon icon={Delete02Icon} size={17} strokeWidth={1.7} aria-hidden="true" />
            Delete {count === 1 ? 'document' : `${count} documents`}
          </button>
        </div>
      </div>
    </Modal>
  )
}
