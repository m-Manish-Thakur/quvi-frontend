import { useState, type FormEvent } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { InformationCircleIcon, Loading03Icon, Login03Icon } from '@hugeicons/core-free-icons'
import { Link, useNavigate } from 'react-router-dom'
import { FormField } from '../../components/FormField'
import { focusById } from '../../lib/focus'
import { mockDelay } from '../../lib/mock'
import { AuthShell } from './AuthShell'
import { PasswordField } from './PasswordField'
import { isValidEmail } from './validation'

interface LoginErrors {
  email?: string
  password?: string
}

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const nextErrors: LoginErrors = {}
    if (!isValidEmail(email)) nextErrors.email = 'Enter a valid work email.'
    if (password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      focusById(nextErrors.email ? 'login-email' : nextErrors.password ? 'login-password' : null)
      return
    }

    setSubmitting(true)
    await mockDelay(700)
    navigate('/')
  }

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to manage your agent, its documents and the conversations it has answered."
      footer={
        <p>
          New to Quvi?{' '}
          <Link to="/signup" className="font-medium text-accent hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate aria-busy={submitting} className="space-y-5">
        <FormField id="login-email" label="Work email" error={errors.email}>
          <input
            id="login-email"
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
            aria-describedby={errors.email ? 'login-email-error' : undefined}
            className="field"
          />
        </FormField>

        <FormField id="login-password" label="Password" error={errors.password}>
          <PasswordField
            id="login-password"
            name="password"
            required
            value={password}
            onChange={(value) => {
              setPassword(value)
              if (errors.password) setErrors((current) => ({ ...current, password: undefined }))
            }}
            error={errors.password}
            autoComplete="current-password"
            placeholder="At least 8 characters"
          />
        </FormField>

        <p className="flex items-start gap-2.5 rounded-control border border-accent/20 bg-accent-soft px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-2">
          <HugeiconsIcon
            icon={InformationCircleIcon}
            size={16}
            strokeWidth={1.8}
            className="mt-0.5 flex-none text-accent"
            aria-hidden="true"
          />
          <span>
            Preview build: use any email and a password of 8 or more characters. Nothing is sent to
            a server.
          </span>
        </p>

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
              Signing in…
            </>
          ) : (
            <>
              <HugeiconsIcon icon={Login03Icon} size={17} strokeWidth={1.9} aria-hidden="true" />
              Sign in
            </>
          )}
        </button>
      </form>
    </AuthShell>
  )
}
