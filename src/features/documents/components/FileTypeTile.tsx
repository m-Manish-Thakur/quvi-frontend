import { cn } from '../../../lib/cn'
import type { DocumentFileType } from '../types'

const FILE_TYPE_STYLES: Record<DocumentFileType, string> = {
  pdf: 'border-accent/20 bg-accent-soft text-accent',
  docx: 'border-line bg-surface-2 text-ink-2',
  md: 'border-line bg-surface-2 text-ink-2',
  txt: 'border-line bg-surface-2 text-ink-2',
}

export function FileTypeTile({ fileType }: { fileType: DocumentFileType }) {
  return (
    <span
      className={cn(
        'flex size-9 flex-none items-center justify-center rounded-tile border text-[11px] font-bold uppercase tracking-[0.04em] sm:size-10',
        FILE_TYPE_STYLES[fileType],
      )}
      aria-hidden="true"
    >
      {fileType}
    </span>
  )
}
