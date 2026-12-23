import { useState, type FormEvent } from 'react'
import { FormActionBar } from '../../components/FormActionBar'
import { FormField } from '../../components/FormField'
import { UnsavedChangesGuard } from '../../components/UnsavedChangesGuard'
import { focusById } from '../../lib/focus'
import { getInitials } from '../../lib/format'
import { mockDelay } from '../../lib/mock'
import { clearFormDraft, readFormDraft, useFormDraft } from '../../lib/useFormDraft'
import { isValidEmail } from '../auth/validation'
import type { CompanyProfile } from './mockSettings'

interface CompanyProfileFormProps {
  profile: CompanyProfile
  onSave: (profile: CompanyProfile) => void
}

interface CompanyProfileErrors {
  name?: string
  website?: string
  supportEmail?: string
}

interface CompanyProfileDraft {
  name: string
  website: string
  supportEmail: string
  description: string
}

function normalizeWebsite(value: string): string {
  const trimmed = value.trim()
  if (trimmed.length === 0) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

function isValidWebsite(value: string): boolean {
  const normalized = normalizeWebsite(value)
  if (normalized.length === 0) return true
  try {
    const url = new URL(normalized)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
    const hostname = url.hostname
    return (
      hostname.includes('.') &&
      !hostname.startsWith('.') &&
      !hostname.endsWith('.') &&
      !hostname.includes('..')
    )
  } catch {
    return false
  }
}

export function CompanyProfileForm({ profile, onSave }: CompanyProfileFormProps) {
  const draftKey = 'quvi:draft:company-profile'
  const [draft] = useState(() => readFormDraft<CompanyProfileDraft>(draftKey))
  const [name, setName] = useState(draft?.name ?? profile.name)
  const [website, setWebsite] = useState(draft?.website ?? profile.website)
  const [supportEmail, setSupportEmail] = useState(draft?.supportEmail ?? profile.supportEmail)
  const [description, setDescription] = useState(draft?.description ?? profile.description)
  const [errors, setErrors] = useState<CompanyProfileErrors>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const dirty =
    name !== profile.name ||
    website !== profile.website ||
    supportEmail !== profile.supportEmail ||
    description !== profile.description
  const initials = getInitials(name.trim()) || 'Q'
  const autosaved = useFormDraft(
    draftKey,
    JSON.stringify({ name, website, supportEmail, description }),
    dirty && !saving,
  )

  function handleChange(field: keyof CompanyProfileErrors | 'description') {
    if (field !== 'description' && errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (saved) setSaved(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving || !dirty) return

    const nextErrors: CompanyProfileErrors = {}
    if (name.trim().length < 2) nextErrors.name = 'Enter your company name.'
    if (!isValidWebsite(website)) {
      nextErrors.website = 'Enter a website such as northwind.co.'
    }
    if (!isValidEmail(supportEmail)) {
      nextErrors.supportEmail = 'Enter a valid support email address.'
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) {
      focusById(
        nextErrors.name
          ? 'settings-company-name'
          : nextErrors.website
            ? 'settings-website'
            : nextErrors.supportEmail
              ? 'settings-support-email'
              : null,
      )
      return
    }

    const nextProfile: CompanyProfile = {
      ...profile,
      name: name.trim(),
      website: normalizeWebsite(website),
      supportEmail: supportEmail.trim(),
      description: description.trim(),
      updatedAt: new Date().toISOString(),
    }

    setSaving(true)
    await mockDelay(700)

    setName(nextProfile.name)
    setWebsite(nextProfile.website)
    setSupportEmail(nextProfile.supportEmail)
    setDescription(nextProfile.description)
    onSave(nextProfile)
    clearFormDraft(draftKey)
    setSaving(false)
    setSaved(true)
  }

  function handleDiscard() {
    if (saving) return
    setName(profile.name)
    setWebsite(profile.website)
    setSupportEmail(profile.supportEmail)
    setDescription(profile.description)
    setErrors({})
    setSaved(false)
    clearFormDraft(draftKey)
  }

  return (
    <>
      <form
        className="solid-panel rounded-panel"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={saving}
      >
      <div className="flex items-start gap-3.5 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
        <span
          className="brand-tile flex size-11 flex-none items-center justify-center rounded-tile text-[18px] font-bold leading-none"
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">
            Company profile
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            Used across the workspace, in agent introductions and in visitor handoffs.
          </p>
        </div>
      </div>

      <div className="space-y-5 px-5 py-6 sm:px-6 sm:py-7">
        <FormField id="settings-company-name" label="Company name" error={errors.name}>
          <input
            id="settings-company-name"
            name="companyName"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              handleChange('name')
            }}
            autoComplete="organization"
            placeholder="Northwind Labs"
            required
            disabled={saving}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'settings-company-name-error' : undefined}
            className="field"
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            id="settings-website"
            label="Website"
            error={errors.website}
            hint="We add https:// if you leave it out."
            optional
          >
            <input
              id="settings-website"
              name="website"
              type="url"
              value={website}
              onChange={(event) => {
                setWebsite(event.target.value)
                handleChange('website')
              }}
              autoComplete="url"
              spellCheck={false}
              placeholder="https://northwind.co"
              disabled={saving}
              aria-invalid={errors.website ? true : undefined}
              aria-describedby={
                errors.website ? 'settings-website-error' : 'settings-website-hint'
              }
              className="field"
            />
          </FormField>

          <FormField
            id="settings-support-email"
            label="Support email"
            error={errors.supportEmail}
            hint="Handoff notes are sent here."
          >
            <input
              id="settings-support-email"
              name="supportEmail"
              type="email"
              value={supportEmail}
              onChange={(event) => {
                setSupportEmail(event.target.value)
                handleChange('supportEmail')
              }}
              autoComplete="email"
              spellCheck={false}
              placeholder="support@northwind.co"
              required
              disabled={saving}
              aria-invalid={errors.supportEmail ? true : undefined}
              aria-describedby={
                errors.supportEmail
                  ? 'settings-support-email-error'
                  : 'settings-support-email-hint'
              }
              className="field"
            />
          </FormField>
        </div>

        <FormField
          id="settings-description"
          label="Company description"
          hint="One or two sentences about what the company does. Agents can use this as background."
          optional
        >
          <textarea
            id="settings-description"
            name="description"
            value={description}
            onChange={(event) => {
              setDescription(event.target.value)
              handleChange('description')
            }}
            rows={3}
            placeholder="What does your company sell or do?"
            disabled={saving}
            aria-describedby="settings-description-hint"
            className="textarea"
          />
        </FormField>
      </div>

      <FormActionBar
        dirty={dirty}
        saving={saving}
        saved={saved}
        updatedAt={profile.updatedAt}
        autosaved={autosaved}
        onDiscard={handleDiscard}
      />
      </form>
      <UnsavedChangesGuard when={dirty && !saving} onDiscardDraft={() => clearFormDraft(draftKey)} />
    </>
  )
}
