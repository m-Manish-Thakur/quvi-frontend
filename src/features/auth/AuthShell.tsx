import { useEffect, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../../components/BrandLogo'

interface AuthShellProps {
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
}

const HIGHLIGHTS = [
  'Every answer cites the document and page it came from.',
  'Agents answer only from the documents you upload.',
  'One snippet installs the widget on your website.',
]

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  useEffect(() => {
    document.title = `${title} · Quvi`
  }, [title])

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-8 sm:px-6">
      <div className="grid w-full max-w-[1040px] gap-6 lg:grid-cols-[0.95fr_1fr]">
        <aside className="solid-panel hidden flex-col justify-between rounded-panel p-8 lg:flex xl:p-10">
          <Link
            to="/"
            className="inline-flex w-fit items-center rounded-control"
            aria-label="Quvi — open the dashboard"
          >
            <BrandLogo />
          </Link>

          <div>
            <h2 className="max-w-[24ch] text-pretty text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
              Answers your customers can trace to your documents.
            </h2>
            <p className="mt-3 max-w-[46ch] text-pretty text-sm leading-relaxed text-ink-2">
              Quvi turns your policies, guides and FAQs into an AI support agent that cites the
              source of every answer.
            </p>

            <ul className="mt-6 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-ink-2">
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={16}
                    strokeWidth={1.8}
                    className="mt-0.5 flex-none text-gold-ink"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-ink-3">Northwind Labs workspace preview</p>
        </aside>

        <main className="solid-panel rounded-panel p-6 sm:p-8 lg:p-9">
          <Link
            to="/"
            className="mb-7 inline-flex w-fit items-center rounded-control lg:hidden"
            aria-label="Quvi — open the dashboard"
          >
            <BrandLogo />
          </Link>

          <h1 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
            {title}
          </h1>
          <p className="mt-2 max-w-[46ch] text-pretty text-sm leading-relaxed text-ink-2">
            {description}
          </p>

          <div className="mt-6">{children}</div>
          <div className="mt-6 border-t border-line pt-5 text-sm text-ink-2">{footer}</div>
        </main>
      </div>
    </div>
  )
}
