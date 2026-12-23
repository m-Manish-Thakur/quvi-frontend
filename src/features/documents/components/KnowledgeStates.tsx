import { HugeiconsIcon } from '@hugeicons/react'
import { FileUploadIcon, Upload01Icon } from '@hugeicons/core-free-icons'
import { EmptyState, ErrorPanel } from '../../../components/StatePanels'
import { mockAgent } from '../../agents/mockAgent'

export function EmptyDocuments({ onUpload }: { onUpload: () => void }) {
  return (
    <EmptyState
      icon={FileUploadIcon}
      title="No documents yet"
      description={`Add product guides, policies or FAQs. ${mockAgent.name} answers only from what you upload here.`}
    >
      <button type="button" className="btn btn-primary" onClick={onUpload}>
        <HugeiconsIcon icon={Upload01Icon} size={17} strokeWidth={1.8} aria-hidden="true" />
        Upload documents
      </button>
      <p className="text-xs text-ink-3">PDF, DOCX, TXT or MD, up to 20 MB each</p>
    </EmptyState>
  )
}

export function DocumentsLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <ErrorPanel
      title="Documents didn't load"
      description="The request timed out before it reached your workspace. Your files are unchanged."
      onRetry={onRetry}
    />
  )
}
