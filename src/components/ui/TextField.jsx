import { forwardRef, useId } from 'react'
import { cn } from '../../lib/cn.js'

const TextField = forwardRef(function TextField(
  {
    label,
    labelClassName,
    id: idProp,
    error,
    showError,
    className,
    inputClassName,
    hint,
    startIcon,
    ...inputProps
  },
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
        {startIcon ? (
          <span
            className="pointer-events-none absolute left-3.5 top-1/2 z-[1] -translate-y-1/2 text-purple-400 sm:left-4"
            aria-hidden
          >
            {startIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          id={id}
          className={cn(
            'h-11 w-full rounded-xl border bg-white/95 px-3.5 text-sm text-purple-950 shadow-sm shadow-purple-100/50 ring-0 transition-[border-color,box-shadow] placeholder:text-purple-400/80 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/25',
            startIcon && 'pl-10 sm:pl-11',
            hasError ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20' : 'border-purple-200/80',
            inputClassName,
          )}
          aria-invalid={hasError ? 'true' : undefined}
          aria-describedby={hasError ? errorId : hint ? `${id}-hint` : undefined}
          {...inputProps}
        />
      </div>
      {hint && !hasError ? (
        <p id={`${id}-hint`} className="text-xs text-purple-600/80">
          {hint}
        </p>
      ) : null}
      {hasError ? (
        <p id={errorId} className="text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
})

export default TextField
