import { useState, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, Delete02Icon, Globe02Icon } from '@hugeicons/core-free-icons'
import { focusById } from '../../../lib/focus'

interface AllowedDomainsPanelProps {
  domains: string[]
  onAdd: (domain: string) => void
  onRemove: (domain: string) => void
}

function normalizeDomain(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
}

function isValidDomain(domain: string): boolean {
  if (domain === 'localhost') return true
  if (domain.length > 253) return false
  return /^(?!-)[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(domain)
}

export function AllowedDomainsPanel({ domains, onAdd, onRemove }: AllowedDomainsPanelProps) {
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)

  function reject(message: string) {
    setError(message)
    focusById('install-domain')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const domain = normalizeDomain(input)

    if (domain.length === 0) {
      reject('Enter a domain such as acme.com.')
      return
    }
    if (!isValidDomain(domain)) {
      reject('Enter a host name without a path, such as acme.com or help.acme.com.')
      return
    }
    if (domains.includes(domain)) {
      reject(`${domain} is already on the list.`)
      return
    }

    setError(null)
    setInput('')
    onAdd(domain)
  }

  return (
    <section
      className="solid-panel overflow-hidden rounded-panel"
      aria-labelledby="allowed-domains-title"
    >
      <div className="flex items-start gap-3 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <span
          className="flex size-10 flex-none items-center justify-center rounded-tile bg-accent-soft text-accent"
          aria-hidden="true"
        >
          <HugeiconsIcon icon={Globe02Icon} size={19} strokeWidth={1.8} />
        </span>
        <div>
          <h2
            id="allowed-domains-title"
            className="text-[18px] font-bold tracking-[-0.02em] text-ink"
          >
            Allowed domains
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            The widget loads only on the domains listed here.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="border-b border-line px-5 py-4 sm:px-6">
        <label htmlFor="install-domain" className="text-[13.5px] font-medium text-ink">
          Add a domain
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="install-domain"
            name="domain"
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value)
              if (error) setError(null)
            }}
            placeholder="acme.com"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'install-domain-error' : 'install-domain-hint'}
            className="field min-w-0 flex-1"
          />
          <button type="submit" className="btn btn-secondary flex-none">
            <HugeiconsIcon icon={Add01Icon} size={17} strokeWidth={1.8} aria-hidden="true" />
            Add domain
          </button>
        </div>
        {error ? (
          <p
            id="install-domain-error"
            role="alert"
            className="mt-2 text-[12.5px] leading-relaxed text-danger"
          >
            {error}
          </p>
        ) : (
          <p id="install-domain-hint" className="mt-2 text-[12.5px] leading-relaxed text-ink-3">
            Host name only, such as acme.com or help.acme.com. Subdomains must be added separately.
          </p>
        )}
      </form>

      {domains.length > 0 ? (
        <ul className="divide-y divide-line">
          {domains.map((domain) => (
            <li key={domain} className="flex items-center gap-3 px-5 py-3 sm:px-6">
              <span
                className="flex size-9 flex-none items-center justify-center rounded-tile border border-accent/15 bg-accent-soft text-accent"
                aria-hidden="true"
              >
                <HugeiconsIcon icon={Globe02Icon} size={17} strokeWidth={1.8} />
              </span>
              <p className="min-w-0 flex-1 truncate font-mono text-[13px] text-ink">{domain}</p>
              <button
                type="button"
                className="icon-btn icon-btn-danger"
                onClick={() => onRemove(domain)}
                aria-label={`Remove ${domain}`}
                title={`Remove ${domain}`}
              >
                <HugeiconsIcon icon={Delete02Icon} size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="px-5 py-8 text-center sm:px-6">
          <p className="text-sm font-medium text-ink">No domains allowed yet</p>
          <p className="mx-auto mt-1 max-w-[38ch] text-[13px] leading-relaxed text-ink-2">
            Until you add one, the widget only loads on localhost for testing.
          </p>
        </div>
      )}
    </section>
  )
}
