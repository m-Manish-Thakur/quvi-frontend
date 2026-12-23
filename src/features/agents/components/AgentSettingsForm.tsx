import { useState, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ChevronDownIcon } from '@hugeicons/core-free-icons'
import { FormActionBar } from '../../../components/FormActionBar'
import { FormField } from '../../../components/FormField'
import { TonePill } from '../../../components/TonePill'
import { UnsavedChangesGuard } from '../../../components/UnsavedChangesGuard'
import { focusById } from '../../../lib/focus'
import { mockDelay } from '../../../lib/mock'
import { clearFormDraft, readFormDraft, useFormDraft } from '../../../lib/useFormDraft'
import type { AgentModelOption, AgentRecord } from '../mockAgents'

interface AgentSettingsFormProps {
  agent: AgentRecord
  models: AgentModelOption[]
  onSave: (agent: AgentRecord) => void
}

interface AgentSettingsErrors {
  name?: string
  role?: string
  instructions?: string
  welcomeMessage?: string
}

interface AgentSettingsDraft {
  name: string
  role: string
  model: string
  instructions: string
  welcomeMessage: string
}

export function AgentSettingsForm({ agent, models, onSave }: AgentSettingsFormProps) {
  const draftKey = `quvi:draft:agent:${agent.id}`
  const [draft] = useState(() => readFormDraft<AgentSettingsDraft>(draftKey))
  const [name, setName] = useState(draft?.name ?? agent.name)
  const [role, setRole] = useState(draft?.role ?? agent.role)
  const [model, setModel] = useState(draft?.model ?? agent.model)
  const [instructions, setInstructions] = useState(draft?.instructions ?? agent.instructions)
  const [welcomeMessage, setWelcomeMessage] = useState(
    draft?.welcomeMessage ?? agent.welcomeMessage,
  )
  const [errors, setErrors] = useState<AgentSettingsErrors>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const dirty =
    name !== agent.name ||
    role !== agent.role ||
    model !== agent.model ||
    instructions !== agent.instructions ||
    welcomeMessage !== agent.welcomeMessage

  const autosaved = useFormDraft(
    draftKey,
    JSON.stringify({ name, role, model, instructions, welcomeMessage }),
    dirty && !saving,
  )

  const selectedModel = models.find((option) => option.id === model)

  function clearError(field: keyof AgentSettingsErrors) {
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (saved) setSaved(false)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving || !dirty) return

    const nextErrors: AgentSettingsErrors = {}
    if (name.trim().length < 2) nextErrors.name = 'Enter an agent name.'
    if (role.trim().length < 2) nextErrors.role = 'Describe what this agent helps with.'
    if (instructions.trim().length < 20) {
      nextErrors.instructions = 'Write at least a couple of sentences so the agent knows how to answer.'
    }
    if (welcomeMessage.trim().length < 2) {
      nextErrors.welcomeMessage = 'Add a welcome message visitors will see first.'
    }
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) {
      focusById(
        nextErrors.name
          ? 'settings-name'
          : nextErrors.role
            ? 'settings-role'
            : nextErrors.instructions
              ? 'settings-instructions'
              : nextErrors.welcomeMessage
                ? 'settings-welcome'
                : null,
      )
      return
    }

    const trimmedName = name.trim()
    const trimmedRole = role.trim()
    const trimmedInstructions = instructions.trim()
    const trimmedWelcome = welcomeMessage.trim()

    setSaving(true)
    await mockDelay(700)

    setName(trimmedName)
    setRole(trimmedRole)
    setInstructions(trimmedInstructions)
    setWelcomeMessage(trimmedWelcome)
    onSave({
      ...agent,
      name: trimmedName,
      role: trimmedRole,
      model,
      instructions: trimmedInstructions,
      welcomeMessage: trimmedWelcome,
      updatedAt: new Date().toISOString(),
    })
    clearFormDraft(draftKey)
    setSaving(false)
    setSaved(true)
  }

  function handleDiscard() {
    if (saving) return
    setName(agent.name)
    setRole(agent.role)
    setModel(agent.model)
    setInstructions(agent.instructions)
    setWelcomeMessage(agent.welcomeMessage)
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
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div>
          <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">Profile</h2>
          <p className="mt-1 text-sm text-ink-2">
            What visitors see, and how the agent frames every answer.
          </p>
        </div>
        <TonePill tone={agent.status === 'live' ? 'success' : 'neutral'}>
          <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
          {agent.status === 'live' ? 'Live' : 'Draft'}
        </TonePill>
      </div>

      <div className="space-y-8 px-5 py-6 sm:px-6 sm:py-7">
        <section aria-labelledby="identity-title">
          <h3 id="identity-title" className="text-[15px] font-bold text-ink">
            Identity
          </h3>
          <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">
            The name and role shown across the workspace and in the widget header.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <FormField id="settings-name" label="Agent name" error={errors.name}>
              <input
                id="settings-name"
                name="agentName"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  clearError('name')
                }}
                autoComplete="off"
                required
                disabled={saving}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'settings-name-error' : undefined}
                className="field"
              />
            </FormField>

            <FormField id="settings-role" label="Role" error={errors.role}>
              <input
                id="settings-role"
                name="agentRole"
                type="text"
                value={role}
                onChange={(event) => {
                  setRole(event.target.value)
                  clearError('role')
                }}
                autoComplete="off"
                required
                disabled={saving}
                aria-invalid={errors.role ? true : undefined}
                aria-describedby={errors.role ? 'settings-role-error' : undefined}
                className="field"
              />
            </FormField>
          </div>
        </section>

        <div className="h-px bg-line" aria-hidden="true" />

        <section aria-labelledby="behaviour-title" className="space-y-5">
          <div>
            <h3 id="behaviour-title" className="text-[15px] font-bold text-ink">
              Behaviour
            </h3>
            <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">
              The model that writes replies, the rules it follows and the first thing visitors read.
            </p>
          </div>

          <FormField
            id="settings-model"
            label="Model"
            hint={selectedModel?.note ?? 'Choose the model that writes the answers.'}
          >
            <div className="relative sm:max-w-md">
              <select
                id="settings-model"
                name="model"
                value={model}
                onChange={(event) => {
                  setModel(event.target.value)
                  if (saved) setSaved(false)
                }}
                disabled={saving}
                aria-describedby="settings-model-hint"
                className="field appearance-none pr-10"
              >
                {models.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label} ({option.provider})
                  </option>
                ))}
              </select>
              <HugeiconsIcon
                icon={ChevronDownIcon}
                size={17}
                strokeWidth={1.7}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-3"
                aria-hidden="true"
              />
            </div>
          </FormField>

          <FormField
            id="settings-instructions"
            label="Instructions"
            error={errors.instructions}
            hint={`${instructions.trim().length} characters. Answers still come only from documents marked Ready.`}
          >
            <textarea
              id="settings-instructions"
              name="instructions"
              value={instructions}
              onChange={(event) => {
                setInstructions(event.target.value)
                clearError('instructions')
              }}
              rows={8}
              required
              disabled={saving}
              aria-invalid={errors.instructions ? true : undefined}
              aria-describedby={
                errors.instructions ? 'settings-instructions-error' : 'settings-instructions-hint'
              }
              className="textarea"
            />
          </FormField>

          <FormField
            id="settings-welcome"
            label="Welcome message"
            error={errors.welcomeMessage}
            hint="Shown at the top of the chat window before the visitor sends anything."
          >
            <textarea
              id="settings-welcome"
              name="welcomeMessage"
              value={welcomeMessage}
              onChange={(event) => {
                setWelcomeMessage(event.target.value)
                clearError('welcomeMessage')
              }}
              rows={3}
              required
              disabled={saving}
              aria-invalid={errors.welcomeMessage ? true : undefined}
              aria-describedby={
                errors.welcomeMessage ? 'settings-welcome-error' : 'settings-welcome-hint'
              }
              className="textarea"
            />
          </FormField>
        </section>
      </div>

      <FormActionBar
        dirty={dirty}
        saving={saving}
        saved={saved}
        updatedAt={agent.updatedAt}
        autosaved={autosaved}
        onDiscard={handleDiscard}
      />
      </form>
      <UnsavedChangesGuard when={dirty && !saving} onDiscardDraft={() => clearFormDraft(draftKey)} />
    </>
  )
}
