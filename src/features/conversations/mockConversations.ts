import { simulateViewState, type ViewState } from '../../lib/mock'
import {
  addressChangeChunk,
  bulkPricingChunk,
  delayedParcelChunk,
  refundTimingChunk,
  refundWindowChunk,
  trackingChunk,
  warrantyClaimChunk,
  warrantyRefurbishedChunk,
  type SourceChunk,
} from '../chat/mockChatData'

export type ConversationChannel = 'widget' | 'playground'
export type ConversationStatus = 'resolved' | 'needs-review'

export interface ChatMessage {
  id: string
  sender: 'visitor' | 'agent'
  content: string
  sources?: SourceChunk[]
}

export interface Conversation {
  id: string
  visitorName: string
  visitorEmail: string
  subject: string
  channel: ConversationChannel
  status: ConversationStatus
  createdAt: string
  updatedAt: string
  messageCount: number
  messages: ChatMessage[]
}

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()
}

export function createMockConversations(): Conversation[] {
  return [
    {
      id: 'conv-return-window',
      visitorName: 'Priya Sharma',
      visitorEmail: 'priya.sharma@example.com',
      subject: 'Return window for opened items',
      channel: 'widget',
      status: 'resolved',
      createdAt: hoursAgo(2.2),
      updatedAt: hoursAgo(2),
      messageCount: 4,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content: 'Hi, I opened a desk lamp we bought last week. Can I still return it?',
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'Yes. Opened items can be returned within 14 days of delivery, as long as they are in resalable condition with the original packaging [1].',
          sources: [refundWindowChunk],
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: 'How long does the refund take once you have it?',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content:
            'Refunds are issued to the original payment method within 5 business days after inspection. Your bank can take another 2 to 3 days to post it [2].',
          sources: [refundTimingChunk],
        },
      ],
    },
    {
      id: 'conv-order-tracking',
      visitorName: 'Daniel Okafor',
      visitorEmail: 'daniel.okafor@example.com',
      subject: 'Where is order NW-48213?',
      channel: 'widget',
      status: 'resolved',
      createdAt: hoursAgo(5.2),
      updatedAt: hoursAgo(5),
      messageCount: 6,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content:
            "My order NW-48213 was meant to arrive yesterday. The tracking page hasn't changed in four days.",
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'When tracking has not moved for 3 business days, the parcel is treated as delayed [1]. I can ask the team to open a carrier trace.',
          sources: [delayedParcelChunk],
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: 'Please open the trace.',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content:
            'Done. The support team will email you within one business day with the carrier’s update. If the parcel is confirmed lost, a replacement ships at no cost [2].',
          sources: [delayedParcelChunk, trackingChunk],
        },
        {
          id: 'msg-5',
          sender: 'visitor',
          content: 'Thanks!',
        },
        {
          id: 'msg-6',
          sender: 'agent',
          content: "You're welcome. Anything else I can check for you?",
        },
      ],
    },
    {
      id: 'conv-bulk-pricing',
      visitorName: 'Lena Fischer',
      visitorEmail: 'lena.fischer@example.com',
      subject: 'Bulk pricing for 40 desks',
      channel: 'widget',
      status: 'needs-review',
      createdAt: hoursAgo(26.4),
      updatedAt: hoursAgo(26),
      messageCount: 4,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content: "We're furnishing an office and need 40 standing desks. Is there bulk pricing?",
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'Volume discounts start at 20 units, and orders of 40 units or more qualify for tier-two pricing with a dedicated account manager [1].',
          sources: [bulkPricingChunk],
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: 'Can you send an exact quote to procurement@lena-fischer.example?',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content:
            "I can't prepare quotes myself. I've flagged this conversation so the sales team can send pricing to procurement@lena-fischer.example.",
        },
      ],
    },
    {
      id: 'conv-warranty',
      visitorName: 'Tom Becker',
      visitorEmail: 'tom.becker@example.com',
      subject: 'Warranty cover on refurbished units',
      channel: 'widget',
      status: 'resolved',
      createdAt: hoursAgo(50.3),
      updatedAt: hoursAgo(50),
      messageCount: 4,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content: 'Does the 12-month warranty apply to refurbished standing desks?',
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'Yes. Refurbished units carry a 12-month limited warranty covering hardware faults under normal use [1]. Accidental damage and consumable parts are excluded.',
          sources: [warrantyRefurbishedChunk],
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: 'What do I need if the motor fails?',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content:
            'Claims need the order number and a short description of the fault [2]. Approved repairs are booked within 2 business days.',
          sources: [warrantyClaimChunk],
        },
      ],
    },
    {
      id: 'conv-address',
      visitorName: 'Aiko Tanaka',
      visitorEmail: 'aiko.tanaka@example.com',
      subject: 'Change delivery address after dispatch',
      channel: 'widget',
      status: 'resolved',
      createdAt: hoursAgo(75.5),
      updatedAt: hoursAgo(75),
      messageCount: 4,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content:
            'I moved offices and need to change the delivery address for an order that shipped this morning.',
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            'Once a parcel has been handed to the carrier, the address can no longer be changed through us [1]. Contact the carrier directly with your tracking number; they can sometimes redirect it in transit.',
          sources: [addressChangeChunk],
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: "Okay, I'll call them. Thanks.",
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content:
            "You're welcome. If the carrier can't redirect it, reply here and we'll look at the options in the shipping guide.",
        },
      ],
    },
    {
      id: 'conv-sap',
      visitorName: 'Marcus Reed',
      visitorEmail: 'marcus.reed@example.com',
      subject: 'Do you integrate with SAP?',
      channel: 'widget',
      status: 'needs-review',
      createdAt: hoursAgo(99.2),
      updatedAt: hoursAgo(99),
      messageCount: 4,
      messages: [
        {
          id: 'msg-1',
          sender: 'visitor',
          content: 'Do your agents integrate with SAP or ServiceNow?',
        },
        {
          id: 'msg-2',
          sender: 'agent',
          content:
            "I don't know. None of the documents here mention SAP or ServiceNow, so I won't guess. I've passed this question to the team.",
        },
        {
          id: 'msg-3',
          sender: 'visitor',
          content: 'Please have someone email me at marcus.reed@example.com.',
        },
        {
          id: 'msg-4',
          sender: 'agent',
          content: 'Noted. The team will follow up at marcus.reed@example.com.',
        },
      ],
    },
  ]
}

export async function loadConversations(viewState: ViewState | null): Promise<Conversation[]> {
  await simulateViewState(viewState)
  return viewState === 'empty' ? [] : createMockConversations()
}
