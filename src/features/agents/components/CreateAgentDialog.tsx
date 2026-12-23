import { useState, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  Add01Icon,
  Cancel01Icon,
  ChevronDownIcon,
  Loading03Icon,
} from '@hugeicons/core-free-icons'
import { FormField } from '../../../components/FormField'
import { Modal } from '../../../components/Modal'
import { focusById } from '../../../lib/focus'
import { mockDelay } from '../../../lib/mock'
import { AGENT_MODELS } from '../mockAgents'

export interface CreateAgentInput {
  name: string
  role: string
  model: string
}

interface CreateAgentDialogProps {
  onClose: () => void
  onCreate: (input: CreateAgentInput) => void
}

interface CreateAgentErrors {
  name?: string
  role?: string
}

export function CreateAgentDialog({ onClose, onCreate }: CreateAgentDialogProps) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [model, setModel] = useState(AGENT_MODELS[0]?.id ?? '')
  const [errors, setErrors] = useState<CreateAgentErrors>({})
  const [submitting, setSubmitting] = useState(false)

  const selectedModel = AGENT_MODELS.find((option) => option.id === model)

  function handleClose() {
    if (!submitting) onClose()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors: CreateAgentErrors = {}
    if (name.trim().length < 2) nextErrors.name = 'Enter an agent name.'
    if (role.trim().length < 2) nextErrors.role = 'Describe what this agent helps with.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      focusById(nextErrors.name ? 'agent-name' : nextErrors.role ? 'agent-role' : null)
      return
    }

    setSubmitting(true)
    await mockDelay(600)
    onCreate({ name, role, model })
  }

  return (
    <Modal open onClose={handleClose} labelledBy="create-agent-title">
      <form className="modal-card" onSubmit={handleSubmit} noValidate aria-busy={submitting}>
        <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6 sm:px-7 sm:pt-7">
          <div>
            <h2
              id="create-agent-title"
              className="text-[18px] font-semibold tracking-[-0.01em] text-ink"
            >
              Create agent
            </h2>
            <p className="mt-1 max-w-[48ch] text-sm leading-relaxed text-ink-2">
              Give the agent a name and a role. You can refine its instructions, model and welcome
              message after it is created.
            </p>
          </div>
          <button
            type="button"
            className="icon-btn -mr-2 -mt-1"
            onClick={handleClose}
            disabled={submitting}
            aria-label="Close dialog"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={20} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 px-6 pb-6 pt-4 sm:px-7">
          <FormField id="agent-name" label="Agent name" error={errors.name}>
            <input
              id="agent-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                if (errors.name) setErrors((current) => ({ ...current, name: undefined }))
              }}
              placeholder="Billing Assistant"
              autoComplete="off"
              data-autofocus
              required
              disabled={submitting}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'agent-name-error' : undefined}
              className="field"
            />
          </FormField>

          <FormField
            id="agent-role"
            label="Role"
            error={errors.role}
            hint="A short description of who this agent helps and with what."
          >
            <input
              id="agent-role"
              name="role"
              type="text"
              value={role}
              onChange={(event) => {
                setRole(event.target.value)
                if (errors.role) setErrors((current) => ({ ...current, role: undefined }))
              }}
              placeholder="Customer support agent"
              autoComplete="off"
              required
              disabled={submitting}
              aria-invalid={errors.role ? true : undefined}
              aria-describedby={errors.role ? 'agent-role-error' : 'agent-role-hint'}
              className="field"
            />
          </FormField>

          <FormField
            id="agent-model"
            label="Model"
            hint={selectedModel?.note ?? 'Choose the model that writes the answers.'}
          >
            <div className="relative">
              <select
                id="agent-model"
                name="model"
                value={model}
                onChange={(event) => setModel(event.target.value)}
                disabled={submitting}
                aria-describedby="agent-model-hint"
                className="field appearance-none pr-10"
              >
                {AGENT_MODELS.map((option) => (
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
        </div>

          <div className="flex flex-col-reverse gap-2 border-t border-line bg-surface-2 px-6 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? (
              <>
                <HugeiconsIcon
                  icon={Loading03Icon}
                  size={17}
                  strokeWidth={1.9}
                  className="animate-[spin_0.9s_linear_infinite]"
                  aria-hidden="true"
                />
                Creating…
              </>
            ) : (
              <>
                <HugeiconsIcon
                  icon={Add01Icon}
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Create agent
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  )
}
