import { useState } from 'react'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  Alert02Icon,
  MessageMultiple01Icon,
  Notification02Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { cn } from '../lib/cn'
import { usePopover } from '../lib/usePopover'

interface NotificationItem {
  id: string
  title: string
  body: string
  time: string
  tone: 'warning' | 'info' | 'success'
  icon: IconSvgElement
  read: boolean
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'parse-failed',
    title: 'Document needs attention',
    body: 'Q3 Pricing Sheet.pdf failed to parse. Check the file and retry the upload.',
    time: '10m ago',
    tone: 'warning',
    icon: Alert02Icon,
    read: false,
  },
  {
    id: 'review-flagged',
    title: 'Conversation flagged for review',
    body: 'An answer needs a source check before it is marked resolved.',
    time: '1h ago',
    tone: 'info',
    icon: MessageMultiple01Icon,
    read: false,
  },
  {
    id: 'docs-ready',
    title: 'Documents ready',
    body: '6 documents are parsed and ready to answer questions.',
    time: '3h ago',
    tone: 'success',
    icon: Tick02Icon,
    read: true,
  },
]

const TONE_CLASSES: Record<NotificationItem['tone'], string> = {
  warning: 'bg-warning-soft text-warning',
  info: 'bg-gold-soft text-gold-ink',
  success: 'bg-success-soft text-success',
}

export function NotificationsMenu() {
  const { open, setOpen, containerRef, handleMenuKeyDown } = usePopover()
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const unreadCount = notifications.filter((notification) => !notification.read).length

  function markRead(id: string) {
    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
  }

  function markAllRead() {
    setNotifications((items) => items.map((item) => ({ ...item, read: true })))
  }

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleMenuKeyDown}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={
          unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'
        }
        className="relative flex size-10 flex-none items-center justify-center rounded-control border border-line bg-surface text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink"
      >
        <HugeiconsIcon icon={Notification02Icon} size={18} strokeWidth={1.8} aria-hidden="true" />
        {unreadCount > 0 ? (
          <span className="absolute -right-1.5 -top-1.5 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold leading-none text-accent-contrast">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Notifications"
          className="popover-panel absolute -right-24 top-full z-50 mt-2 w-[min(20rem,calc(100vw-2rem))] rounded-panel p-1.5 sm:right-0"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-2.5 pb-2.5 pt-2">
            <p className="text-[13px] font-semibold text-ink">Notifications</p>
            <button
              type="button"
              onClick={markAllRead}
              disabled={unreadCount === 0}
              className="rounded-control px-2 py-1 text-[12px] font-medium text-ink-2 transition-colors duration-150 hover:bg-surface-2 hover:text-ink disabled:cursor-default disabled:opacity-50"
            >
              Mark all read
            </button>
          </div>

          <ul className="mt-1 space-y-0.5">
            {notifications.map((notification) => {
              const Icon = notification.icon
              return (
                <li key={notification.id}>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => markRead(notification.id)}
                    className={cn(
                      'flex w-full items-start gap-2.5 rounded-control px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-surface-2',
                      notification.read && 'opacity-70',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-8 flex-none items-center justify-center rounded-tile',
                        TONE_CLASSES[notification.tone],
                      )}
                      aria-hidden="true"
                    >
                      <HugeiconsIcon icon={Icon} size={16} strokeWidth={1.8} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-[13px] font-semibold leading-snug text-ink">
                          {notification.title}
                        </span>
                        {!notification.read ? (
                          <span
                            className="mt-1 size-1.5 flex-none rounded-full bg-gold-strong"
                            aria-label="Unread"
                          />
                        ) : null}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-2">
                        {notification.body}
                      </span>
                      <span className="mt-1 block text-[11px] text-ink-3">{notification.time}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
