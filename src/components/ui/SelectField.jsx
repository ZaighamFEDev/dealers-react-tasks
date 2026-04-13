import { forwardRef, useId } from 'react'
import { cn } from '../../lib/cn.js'

function Chevron({ className }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const SelectField = forwardRef(function SelectField(
  { label, labelClassName, id: idProp, error, showError, className, selectClassName, children, ...selectProps },
  ref,
) {
  const uid = useId()
  const id = idProp ?? uid
  const errorId = `${id}-error`
  const hasError = Boolean(showError && error)

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {label ? (
        <label htmlFor={id} className={cn('text-sm font-medium text-purple-900', labelClassName)}>
          {label}
        </label>
      ) : null}
      <div className="relative">
        <select
          ref={ref}
          id={id}
          className={cn(
            'h-11 w-full cursor-pointer appearance-none rounded-xl border bg-white/95 py-2 pl-3.5 pr-10 text-sm text-purple-950 shadow-sm shadow-purple-100/50 transition-[border-color,box-shadow] focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/25',
            hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-purple-200/80',
            selectClassName,
          )}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={hasError ? errorId : undefined}
          {...selectProps}
        >
          {children}
        </select>
        <Chevron className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-purple-400" />
      </div>
      {hasError ? (
        <p id={errorId} className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
})

export default SelectField
