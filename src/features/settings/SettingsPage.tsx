import { HugeiconsIcon } from '@hugeicons/react'
import { Robot01Icon } from '@hugeicons/core-free-icons'
import { PageHeader } from '../../components/PageHeader'
import { ErrorPanel, FormSkeleton } from '../../components/StatePanels'
import { UserAvatar } from '../../components/UserAvatar'
import { TonePill } from '../../components/TonePill'
import { useToast } from '../../components/Toast'
import { useMockResource } from '../../lib/useMockResource'
import { currentUser, mockAgent } from '../agents/mockAgent'
import { CompanyProfileForm } from './CompanyProfileForm'
import { loadCompanyProfile, type CompanyProfile } from './mockSettings'

const PROFILE_USES = [
  {
    title: 'Agent introductions',
    description: 'The company name is used when agents introduce themselves to visitors.',
  },
  {
    title: 'Support handoffs',
    description: 'When a visitor asks for a person, handoff notes go to the support email.',
  },
  {
    title: 'Website reference',
    description: 'Your team can check the site before allowing domains on the Install page.',
  },
]

export function SettingsPage() {
  const { showToast } = useToast()
  const { status, data, retry, updateData } = useMockResource(loadCompanyProfile)

  function handleSave(nextProfile: CompanyProfile) {
    updateData(nextProfile)
    showToast('Company profile saved')
  }

  return (
    <div className="page-enter pt-7 lg:pt-9">
      <PageHeader
        title="Settings"
        description="Your company profile and the details agents use when they introduce themselves or hand a chat to your team."
      />

      {status === 'loading' && (
        <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
          <FormSkeleton fields={4} />
          <div className="solid-panel h-fit rounded-panel p-5 sm:p-6" aria-hidden="true">
            <div className="skeleton h-4 w-28" />
            <div className="skeleton mt-2.5 h-3 w-44" />
            <div className="mt-5 flex items-center gap-3">
              <div className="skeleton size-9 flex-none rounded-full" />
              <div className="flex-1">
                <div className="skeleton h-3.5 w-32" />
                <div className="skeleton mt-2 h-3 w-40" />
              </div>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-6">
          <ErrorPanel
            title="Settings didn't load"
            description="The request timed out before it reached your workspace. Nothing was changed."
            onRetry={retry}
          />
        </div>
      )}

      {status === 'ready' && data && (
        <>
          {!data.name && !data.updatedAt ? (
            <p
              role="status"
              className="solid-panel mt-6 rounded-panel px-4 py-3 text-sm leading-relaxed text-ink-2"
            >
              No company profile saved yet. Fill in the details below to set up agent introductions
              and support handoffs.
            </p>
          ) : null}
          <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
            <CompanyProfileForm profile={data} onSave={handleSave} />

          <aside
            className="solid-panel h-fit overflow-hidden rounded-panel"
            aria-labelledby="workspace-panel-title"
          >
            <div className="border-b border-line px-5 py-4">
              <h2
                id="workspace-panel-title"
                className="text-[16px] font-bold tracking-[-0.02em] text-ink"
              >
                Workspace
              </h2>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
                The account that owns this workspace and the active agent in it.
              </p>
            </div>

            <div className="px-5 py-5">
              <div className="flex items-center gap-3">
                <UserAvatar
                  seed={currentUser.email}
                  name={currentUser.name}
                  loading="eager"
                  className="size-10"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium leading-snug text-ink">
                    {currentUser.name}
                  </p>
                  <p className="truncate text-xs leading-snug text-ink-3">
                    {currentUser.email}
                  </p>
                </div>
                <TonePill tone="neutral">Owner</TonePill>
              </div>

              <div className="mt-5 h-px bg-line" aria-hidden="true" />

              <div className="mt-5 flex items-center gap-2.5">
                <span
                  className="flex size-7 flex-none items-center justify-center rounded-lg bg-accent-soft text-accent"
                  aria-hidden="true"
                >
                  <HugeiconsIcon icon={Robot01Icon} size={15} strokeWidth={1.7} />
                </span>
                <p className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">
                  {mockAgent.name}
                </p>
                <TonePill tone="success">
                  <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                  Live
                </TonePill>
              </div>

              <div className="mt-5 h-px bg-line" aria-hidden="true" />

              <h3 className="mt-5 text-[12.5px] font-medium text-ink-3">
                Where this profile is used
              </h3>
              <ul className="mt-3 space-y-3.5">
                {PROFILE_USES.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <span
                      className="mt-[7px] size-1.5 flex-none rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[13px] font-medium leading-snug text-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-2">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            </aside>
          </div>
        </>
      )}
    </div>
  )
}
