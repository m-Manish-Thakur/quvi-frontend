const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const relativeFormatter = new Intl.RelativeTimeFormat('en', {
  numeric: 'auto',
  style: 'narrow',
})

const numberFormatter = new Intl.NumberFormat('en-GB')

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kilobytes = bytes / 1024
  if (kilobytes < 1024) return `${Math.round(kilobytes)} KB`
  return `${(kilobytes / 1024).toFixed(1)} MB`
}

export function formatAddedDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}

export function formatRelativeTime(isoDate: string): string {
  const differenceInSeconds = Math.round((new Date(isoDate).getTime() - Date.now()) / 1000)
  const absoluteSeconds = Math.abs(differenceInSeconds)

  if (absoluteSeconds < 60) return 'just now'
  if (absoluteSeconds < 3600) {
    return relativeFormatter.format(Math.round(differenceInSeconds / 60), 'minute')
  }
  if (absoluteSeconds < 86400) {
    return relativeFormatter.format(Math.round(differenceInSeconds / 3600), 'hour')
  }
  return relativeFormatter.format(Math.round(differenceInSeconds / 86400), 'day')
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}
