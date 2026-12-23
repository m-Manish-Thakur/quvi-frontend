import { useState } from 'react'
import { getInitials } from '../lib/format'
import { cn } from '../lib/cn'

interface UserAvatarProps {
  seed: string
  name: string
  className?: string
  loading?: 'lazy' | 'eager'
}

export function UserAvatar({ seed, name, className, loading = 'lazy' }: UserAvatarProps) {
  const [failed, setFailed] = useState(false)
  const src = `https://api.dicebear.com/11.x/glass/svg?seed=${encodeURIComponent(seed)}`

  return (
    <span
      className={cn(
        'inline-flex flex-none items-center justify-center overflow-hidden rounded-full border border-line bg-surface-2 text-[11px] font-semibold text-ink-2',
        className,
      )}
      aria-hidden="true"
    >
      {failed ? (
        getInitials(name)
      ) : (
        <img
          src={src}
          alt=""
          loading={loading}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </span>
  )
}
