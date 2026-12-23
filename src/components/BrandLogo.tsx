import { cn } from '../lib/cn'

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <>
      <img
        src="/logo-dark-sm.png"
        alt=""
        aria-hidden="true"
        className={cn('h-8 w-auto dark:hidden', className)}
      />
      <img
        src="/logo-light-sm.png"
        alt=""
        aria-hidden="true"
        className={cn('hidden h-8 w-auto mix-blend-lighten dark:block', className)}
      />
    </>
  )
}
