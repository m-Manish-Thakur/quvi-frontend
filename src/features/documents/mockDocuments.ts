import type { KnowledgeDocument } from './types'

const KB = 1024
const MB = 1024 * 1024

function daysAgo(days: number, hours = 0): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  date.setHours(date.getHours() - hours)
  return date.toISOString()
}

export function createSeedDocuments(): KnowledgeDocument[] {
  return [
    {
      id: 'doc-internal-faq',
      filename: 'Internal FAQ draft.md',
      fileType: 'md',
      sizeBytes: 24 * KB,
      status: 'queued',
      chunks: 0,
      addedAt: daysAgo(0, 2),
    },
    {
      id: 'doc-refund-policy',
      filename: 'Return & Refund Policy 2026.pdf',
      fileType: 'pdf',
      sizeBytes: Math.round(1.8 * MB),
      status: 'ready',
      chunks: 46,
      pageCount: 6,
      addedAt: daysAgo(3),
    },
    {
      id: 'doc-escalation-matrix',
      filename: 'Escalation Matrix.docx',
      fileType: 'docx',
      sizeBytes: 286 * KB,
      status: 'failed',
      chunks: 0,
      pageCount: 4,
      addedAt: daysAgo(4),
      failureReason: 'File is password-protected',
    },
    {
      id: 'doc-catalogue',
      filename: 'Product Catalogue Winter 2026.pdf',
      fileType: 'pdf',
      sizeBytes: Math.round(8.4 * MB),
      status: 'processing',
      chunks: 0,
      pageCount: 14,
      addedAt: daysAgo(5),
    },
    {
      id: 'doc-shipping-guide',
      filename: 'Shipping Guide v4.pdf',
      fileType: 'pdf',
      sizeBytes: Math.round(3.2 * MB),
      status: 'ready',
      chunks: 71,
      pageCount: 11,
      addedAt: daysAgo(7),
    },
    {
      id: 'doc-warranty-terms',
      filename: 'Warranty Terms.docx',
      fileType: 'docx',
      sizeBytes: 412 * KB,
      status: 'ready',
      chunks: 18,
      pageCount: 4,
      addedAt: daysAgo(10),
    },
    {
      id: 'doc-support-macros',
      filename: 'Support Macros.txt',
      fileType: 'txt',
      sizeBytes: 96 * KB,
      status: 'ready',
      chunks: 31,
      addedAt: daysAgo(13),
    },
    {
      id: 'doc-pricing-faq',
      filename: 'Pricing FAQ.pdf',
      fileType: 'pdf',
      sizeBytes: 640 * KB,
      status: 'ready',
      chunks: 22,
      pageCount: 3,
      addedAt: daysAgo(16),
    },
    {
      id: 'doc-onboarding-checklist',
      filename: 'Onboarding Checklist.md',
      fileType: 'md',
      sizeBytes: 18 * KB,
      status: 'ready',
      chunks: 5,
      addedAt: daysAgo(21),
    },
  ]
}
