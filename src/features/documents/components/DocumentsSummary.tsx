import {
  CheckmarkCircle02Icon,
  DatabaseIcon,
  File02Icon,
  Loading03Icon,
} from '@hugeicons/core-free-icons'
import { StatStrip } from '../../../components/Stats'
import { formatFileSize, formatNumber } from '../../../lib/format'
import type { KnowledgeDocument } from '../types'

interface DocumentsSummaryProps {
  documents: KnowledgeDocument[]
  className?: string
}

export function DocumentsSummary({ documents, className }: DocumentsSummaryProps) {
  const readyCount = documents.filter((document) => document.status === 'ready').length
  const inProgressCount = documents.filter(
    (document) => document.status === 'queued' || document.status === 'processing',
  ).length
  const totalBytes = documents.reduce((sum, document) => sum + document.sizeBytes, 0)

  return (
    <StatStrip
      label="Document summary"
      className={className}
      items={[
        { label: 'Documents', value: formatNumber(documents.length), icon: File02Icon },
        { label: 'Ready', value: formatNumber(readyCount), icon: CheckmarkCircle02Icon },
        { label: 'In progress', value: formatNumber(inProgressCount), icon: Loading03Icon },
        { label: 'Storage used', value: formatFileSize(totalBytes), icon: DatabaseIcon },
      ]}
    />
  )
}
