import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ViewIcon, ViewOffIcon } from '@hugeicons/core-free-icons'

interface PasswordFieldProps {
  id: string
  name: string
  required?: boolean
  value: string
  onChange: (value: string) => void
  error?: string
  autoComplete: string
  placeholder?: string
}

export function PasswordField({
  id,
  name,
  required,
  value,
  onChange,
  error,
  autoComplete,
  placeholder,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field pr-11"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-control text-ink-3 transition-colors duration-150 hover:bg-accent-soft hover:text-accent"
      >
        <HugeiconsIcon
          icon={visible ? ViewOffIcon : ViewIcon}
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </button>
    </div>
  )
}
