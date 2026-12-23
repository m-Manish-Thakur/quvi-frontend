import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, Delete02Icon } from '@hugeicons/core-free-icons'
import { Modal } from '../../../components/Modal'
import type { KnowledgeDocument } from '../types'

interface DeleteDialogProps {
  document: KnowledgeDocument
  agentName: string
  onClose: () => void
  onConfirm: (document: KnowledgeDocument) => void
}

export function DeleteDialog({ document, agentName, onClose, onConfirm }: DeleteDialogProps) {
  return (
    <Modal open onClose={onClose} labelledBy="delete-dialog-title">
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
            id="delete-dialog-title"
            className="mt-4 text-[18px] font-semibold tracking-[-0.01em] text-ink"
          >
            Delete this document?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-2">
            <span className="font-medium break-words text-ink">{document.filename}</span> and its
            indexed chunks will be removed from {agentName}. Visitors will no longer get answers
            from it. This can't be undone.
          </p>
        </div>
        <div className="flex flex-col-reverse gap-2 border-t border-line bg-surface-2 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={() => onConfirm(document)}>
            <HugeiconsIcon icon={Delete02Icon} size={17} strokeWidth={1.7} aria-hidden="true" />
            Delete document
          </button>
        </div>
      </div>
    </Modal>
  )
}
