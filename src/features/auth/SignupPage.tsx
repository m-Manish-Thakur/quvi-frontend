import { useState, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Loading03Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { Link, useNavigate } from 'react-router-dom'
import { FormField } from '../../components/FormField'
import { focusById } from '../../lib/focus'
import { mockDelay } from '../../lib/mock'
import { AuthShell } from './AuthShell'
import { PasswordField } from './PasswordField'
import { isValidEmail } from './validation'

interface SignupErrors {
  company?: string
  email?: string
  password?: string
}

export function SignupPage() {
  const navigate = useNavigate()
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<SignupErrors>({})
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors: SignupErrors = {}
    if (company.trim().length < 2) nextErrors.company = 'Enter your company name.'
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid work email.'
    if (password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      focusById(
        nextErrors.company
          ? 'signup-company'
          : nextErrors.email
            ? 'signup-email'
            : nextErrors.password
              ? 'signup-password'
              : null,
      )
      return
    }

    setSubmitting(true)
    await mockDelay(800)
    navigate('/')
  }

  return (
    <AuthShell
      title="Create your workspace"
      description="Start with your company name. Next you'll set up an agent, add documents and install the widget."
      footer={
        <p>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-accent hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="space-y-5">
        <FormField id="signup-company" label="Company name" error={errors.company}>
          <input
            id="signup-company"
            name="organization"
            type="text"
            value={company}
            onChange={(event) => {
              setCompany(event.target.value)
              if (errors.company) setErrors((current) => ({ ...current, company: undefined }))
            }}
            autoComplete="organization"
            placeholder="Northwind Labs"
            required
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={errors.company ? 'signup-company-error' : undefined}
            className="field"
          />
        </FormField>

        <FormField id="signup-email" label="Work email" error={errors.email}>
          <input
            id="signup-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (errors.email) setErrors((current) => ({ ...current, email: undefined }))
            }}
            autoComplete="email"
            spellCheck={false}
            placeholder="maya@northwind.co"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'signup-email-error' : undefined}
            className="field"
          />
        </FormField>

        <FormField
          id="signup-password"
          label="Password"
          error={errors.password}
          hint="At least 8 characters. This preview build does not send data to a server."
        >
          <PasswordField
            id="signup-password"
            name="password"
            required
            value={password}
            onChange={(value) => {
              setPassword(value)
              if (errors.password) setErrors((current) => ({ ...current, password: undefined }))
            }}
            error={errors.password}
            autoComplete="new-password"
            placeholder="Create a password"
          />
        </FormField>

        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
          {submitting ? (
            <>
              <HugeiconsIcon
                icon={Loading03Icon}
                size={17}
                strokeWidth={1.9}
                className="animate-[spin_0.9s_linear_infinite]"
                aria-hidden="true"
              />
              Creating workspace…
            </>
          ) : (
            <>
              <HugeiconsIcon icon={UserAdd01Icon} size={17} strokeWidth={1.9} aria-hidden="true" />
              Create account
            </>
          )}
        </button>
      </form>
    </AuthShell>
  )
}
