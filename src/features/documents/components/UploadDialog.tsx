import { useRef, useState, type DragEvent, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  AlertCircleIcon,
  Cancel01Icon,
  CloudUploadIcon,
  File02Icon,
} from '@hugeicons/core-free-icons'
import { Modal } from '../../../components/Modal'
import { cn } from '../../../lib/cn'
import { formatFileSize } from '../../../lib/format'
import {
  ALLOWED_FILE_TYPES_LABEL,
  MAX_FILE_SIZE_BYTES,
  isAllowedFileType,
} from '../mockDocumentsApi'

interface UploadDialogProps {
  agentName: string
  onClose: () => void
  onUpload: (files: File[]) => void
}

function isSameFile(a: File, b: File): boolean {
  return a.name === b.name && a.size === b.size && a.lastModified === b.lastModified
}

export function UploadDialog({ agentName, onClose, onUpload }: UploadDialogProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function addFiles(incoming: File[]) {
    if (incoming.length === 0) return

    const problems: string[] = []
    const accepted: File[] = []

    for (const file of incoming) {
      if (!isAllowedFileType(file.name)) {
        problems.push(`${file.name} is not a supported file type.`)
        continue
      }
      if (file.size === 0) {
        problems.push(`${file.name} is empty.`)
        continue
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        problems.push(`${file.name} is larger than 20 MB.`)
        continue
      }
      if (selectedFiles.some((existing) => isSameFile(existing, file))) continue
      if (accepted.some((existing) => isSameFile(existing, file))) continue
      accepted.push(file)
    }

    if (accepted.length > 0) {
      setSelectedFiles((current) => [...current, ...accepted])
    }
    setError(problems.length > 0 ? problems.join(' ') : null)
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault()
    setIsDragging(false)
    addFiles(Array.from(event.dataTransfer.files))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (selectedFiles.length === 0) return
    onUpload(selectedFiles)
  }

  const count = selectedFiles.length
  const submitLabel =
    count === 0
      ? 'Upload documents'
      : `Upload ${count} ${count === 1 ? 'document' : 'documents'}`

  return (
    <Modal open onClose={onClose} labelledBy="upload-dialog-title">
      <form className="modal-card" onSubmit={handleSubmit}>
        <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6 sm:px-7 sm:pt-7">
          <div>
            <h2
              id="upload-dialog-title"
              className="text-[18px] font-semibold tracking-[-0.01em] text-ink"
            >
              Upload documents
            </h2>
            <p className="mt-1 max-w-[46ch] text-sm leading-relaxed text-ink-2">
              Files join the processing queue right away. {agentName} can answer from them once
              parsing finishes.
            </p>
          </div>
          <button
            type="button"
            className="icon-btn -mr-2 -mt-1"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 px-6 pb-6 pt-4 sm:px-7">
          <input
            ref={inputRef}
            className="hidden"
            type="file"
            name="documents"
            aria-label="Choose files to upload"
            multiple
            accept=".pdf,.docx,.txt,.md"
            tabIndex={-1}
            onChange={(event) => {
              addFiles(Array.from(event.target.files ?? []))
              event.target.value = ''
            }}
          />

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragEnter={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragOver={(event) => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(event) => {
              event.preventDefault()
              if (event.currentTarget.contains(event.relatedTarget as Node | null)) return
              setIsDragging(false)
            }}
            onDrop={handleDrop}
            className={cn(
              'flex w-full flex-col items-center rounded-control border border-dashed px-6 py-8 text-center transition-colors duration-150',
              isDragging
                ? 'border-accent bg-accent-soft'
                : 'border-line-strong bg-surface-2 hover:border-accent hover:bg-accent-soft',
            )}
          >
            <span
              className={cn(
                'flex size-12 items-center justify-center rounded-tile transition-colors duration-150',
                isDragging ? 'bg-accent text-accent-contrast' : 'bg-accent-soft text-accent',
              )}
            >
              <HugeiconsIcon icon={CloudUploadIcon} size={23} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <span className="mt-4 text-sm font-medium text-ink">
              Drop files here, or <span className="text-accent">browse files</span>
            </span>
            <span className="mt-1.5 text-[13px] text-ink-3">
              {ALLOWED_FILE_TYPES_LABEL}, up to 20 MB each
            </span>
          </button>

          {error && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-control bg-danger-soft px-3.5 py-3 text-[13px] leading-relaxed text-danger"
            >
              <HugeiconsIcon
                icon={AlertCircleIcon}
                size={16}
                strokeWidth={1.9}
                className="mt-0.5 flex-none"
                aria-hidden="true"
              />
              <span>{error}</span>
            </p>
          )}

          {count > 0 && (
            <div>
              <p className="mb-2 text-[13px] font-medium text-ink-2">
                {count} {count === 1 ? 'file' : 'files'} ready to upload
              </p>
              <ul className="max-h-48 divide-y divide-line overflow-y-auto overscroll-contain rounded-control border border-line bg-surface">
                {selectedFiles.map((file, index) => (
                  <li
                    key={`${file.name}-${file.size}-${file.lastModified}`}
                    className="flex items-center gap-2.5 py-1.5 pl-3 pr-1.5"
                  >
                    <HugeiconsIcon
                      icon={File02Icon}
                      size={18}
                      strokeWidth={1.6}
                      className="flex-none text-ink-3"
                      aria-hidden="true"
                    />
                    <span
                      className="min-w-0 flex-1 truncate text-[13.5px] text-ink"
                      title={file.name}
                    >
                      {file.name}
                    </span>
                    <span className="flex-none text-xs tabular-nums text-ink-3">
                      {formatFileSize(file.size)}
                    </span>
                    <button
                      type="button"
                      className="icon-btn icon-btn-danger"
                      onClick={() =>
                        setSelectedFiles((current) => current.filter((_, i) => i !== index))
                      }
                      aria-label={`Remove ${file.name}`}
                    >
                      <HugeiconsIcon
                        icon={Cancel01Icon}
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-line bg-surface-2 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={count === 0}>
            <HugeiconsIcon icon={CloudUploadIcon} size={17} strokeWidth={1.8} aria-hidden="true" />
            {submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  )
}
