import { useMemo, useState } from 'react'
import Surface from '../components/ui/Surface.jsx'
import TextField from '../components/ui/TextField.jsx'
import Button from '../components/ui/Button.jsx'

const initialValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
}

function validate(values) {
  const errors = {}
  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }
  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else {
    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10) {
      errors.phone = 'Enter at least 10 digits.'
    }
  }
  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  return errors
}

const FIELD_CONFIG = [
  {
    name: 'fullName',
    label: 'Full name',
    type: 'text',
    autoComplete: 'name',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'phone',
    label: 'Phone number',
    type: 'tel',
    autoComplete: 'tel',
    placeholder: 'e.g. (555) 123-4567',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
  },
]

export default function RegistrationFormPage() {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [success, setSuccess] = useState(false)

  const errors = useMemo(() => validate(values), [values])

  const showError = (field) => (touched[field] || submitted) && errors[field]

  function handleChange(field) {
    return (e) => {
      setValues((v) => ({ ...v, [field]: e.target.value }))
      setSuccess(false)
    }
  }

  function handleBlur(field) {
    return () => setTouched((t) => ({ ...t, [field]: true }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const next = validate(values)
    if (Object.keys(next).length > 0) {
      setSuccess(false)
      return
    }
    setSuccess(true)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <Surface
        as="form"
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 px-6 pb-6 pt-6 sm:gap-6 sm:px-8 sm:pb-8 sm:pt-8"
      >
        <h1 className="text-2xl font-semibold tracking-tight text-purple-950 sm:text-3xl">Create an account</h1>

        {FIELD_CONFIG.map((field) => (
          <TextField
            key={field.name}
            id={field.name}
            name={field.name}
            label={field.label}
            inputMode={field.name === 'phone' ? 'tel' : undefined}
            type={field.type}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={handleChange(field.name)}
            onBlur={handleBlur(field.name)}
            error={errors[field.name]}
            showError={showError(field.name)}
          />
        ))}

        <Button type="submit" variant="primary" size="md" fullWidth>
          Submit
        </Button>

        {success ? (
          <p
            className="rounded-xl border border-purple-300/70 bg-gradient-to-r from-purple-100/90 to-fuchsia-100/80 px-4 py-3 text-sm font-semibold text-purple-900"
            role="status"
          >
            Form is valid. No data was submitted anywhere.
          </p>
        ) : null}
      </Surface>
    </div>
  )
}
