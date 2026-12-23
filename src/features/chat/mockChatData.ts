export interface SourceChunk {
  id: string
  documentId: string
  filename: string
  page: number
  excerpt: string
  score: number
}

export const refundWindowChunk: SourceChunk = {
  id: 'chunk-refund-window',
  documentId: 'doc-refund-policy',
  filename: 'Return & Refund Policy 2026.pdf',
  page: 2,
  excerpt:
    'Opened items can be returned within 14 days of delivery, provided they are in resalable condition and include the original packaging. Proof of purchase is required.',
  score: 0.91,
}

export const refundTimingChunk: SourceChunk = {
  id: 'chunk-refund-timing',
  documentId: 'doc-refund-policy',
  filename: 'Return & Refund Policy 2026.pdf',
  page: 3,
  excerpt:
    'Refunds are issued to the original payment method within 5 business days after the returned item passes inspection. Bank processing can add another 2 to 3 days.',
  score: 0.84,
}

export const trackingChunk: SourceChunk = {
  id: 'chunk-tracking',
  documentId: 'doc-shipping-guide',
  filename: 'Shipping Guide v4.pdf',
  page: 4,
  excerpt:
    'A tracking link is emailed as soon as the carrier scans the parcel. Tracking can take up to 12 hours to show the first movement after dispatch.',
  score: 0.88,
}

export const delayedParcelChunk: SourceChunk = {
  id: 'chunk-delayed-parcel',
  documentId: 'doc-shipping-guide',
  filename: 'Shipping Guide v4.pdf',
  page: 6,
  excerpt:
    'If tracking has not moved for 3 business days, the parcel is treated as delayed. Support can open a carrier trace and send a replacement if the trace closes without delivery.',
  score: 0.83,
}

export const addressChangeChunk: SourceChunk = {
  id: 'chunk-address-change',
  documentId: 'doc-shipping-guide',
  filename: 'Shipping Guide v4.pdf',
  page: 7,
  excerpt:
    'Delivery addresses can be changed until the parcel is handed to the carrier. Once dispatched, the carrier must be contacted directly.',
  score: 0.85,
}

export const warrantyRefurbishedChunk: SourceChunk = {
  id: 'chunk-warranty-refurbished',
  documentId: 'doc-warranty-terms',
  filename: 'Warranty Terms.docx',
  page: 2,
  excerpt:
    'Refurbished units carry a 12-month limited warranty covering hardware faults that appear under normal use. Accidental damage and consumable parts are excluded.',
  score: 0.9,
}

export const warrantyClaimChunk: SourceChunk = {
  id: 'chunk-warranty-claim',
  documentId: 'doc-warranty-terms',
  filename: 'Warranty Terms.docx',
  page: 3,
  excerpt:
    'Claims need the order number and a short description of the fault. Approved repairs are booked within 2 business days.',
  score: 0.78,
}

export const bulkPricingChunk: SourceChunk = {
  id: 'chunk-bulk-pricing',
  documentId: 'doc-pricing-faq',
  filename: 'Pricing FAQ.pdf',
  page: 2,
  excerpt:
    'Volume discounts start at 20 units. Orders of 40 units or more qualify for tier-two pricing and a dedicated account manager.',
  score: 0.86,
}

export const securityReviewChunk: SourceChunk = {
  id: 'chunk-security-review',
  documentId: 'doc-support-macros',
  filename: 'Support Macros.txt',
  page: 1,
  excerpt:
    'Enterprise security reviews are handled by the sales team. Share the company name and contact email in the handoff.',
  score: 0.72,
}

export interface MockReply {
  content: string
  sources: SourceChunk[]
}

export function createMockReply(question: string): MockReply {
  const normalized = question.toLowerCase()

  if (/(return|refund|opened|money back)/.test(normalized)) {
    return {
      content:
        'Customers can return an opened item within 14 days of delivery, as long as it is in resalable condition with the original packaging [1]. Refunds go back to the original payment method within 5 business days after inspection [2].',
      sources: [refundWindowChunk, refundTimingChunk],
    }
  }

  if (/(address|redirect|reroute|moved)/.test(normalized)) {
    return {
      content:
        'A delivery address can be changed until the parcel is handed to the carrier [1]. Once it has been dispatched, the carrier has to be contacted directly with the tracking number.',
      sources: [addressChangeChunk],
    }
  }

  if (/(track|shipping|ship|deliver|parcel|late|lost|delay)/.test(normalized)) {
    return {
      content:
        'If tracking has not moved for 3 business days, the parcel is treated as delayed [1]. Support can open a carrier trace and send a replacement if the trace closes without delivery [2]. Tracking can also take up to 12 hours to show the first movement after dispatch.',
      sources: [delayedParcelChunk, trackingChunk],
    }
  }

  if (/(warrant|refurbish|repair|fault|broken)/.test(normalized)) {
    return {
      content:
        'Refurbished units carry a 12-month limited warranty covering hardware faults under normal use [1]. Accidental damage and consumable parts are excluded. Claims need the order number and a short description of the fault [2].',
      sources: [warrantyRefurbishedChunk, warrantyClaimChunk],
    }
  }

  if (/(discount|price|pricing|bulk|quote|cost|desk|unit)/.test(normalized)) {
    return {
      content:
        'Volume discounts start at 20 units, and orders of 40 units or more qualify for tier-two pricing with a dedicated account manager [1]. A teammate can follow up with a quote if you share a contact email.',
      sources: [bulkPricingChunk],
    }
  }

  return {
    content:
      "I don't know. None of the documents in this knowledge base cover that, so I won't guess. Try asking about returns, shipping, warranty or pricing.",
    sources: [],
  }
}

export const PLAYGROUND_SUGGESTIONS = [
  'How long do customers have to return an opened item?',
  'My tracking has not updated for four days. What should I do?',
  'What does the warranty cover on refurbished units?',
  'Do you offer volume discounts for 40 desks?',
]
