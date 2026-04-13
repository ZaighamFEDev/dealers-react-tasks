import Button from './Button.jsx'
import Spinner from './Spinner.jsx'
import { cn } from '../../lib/cn.js'

export default function StatePanel({ variant, title, message, onRetry, className }) {
  const shell =
    'border border-purple-200/60 bg-white/95 p-8 text-center shadow-sm shadow-purple-100/40 ring-1 ring-purple-100/30 sm:p-10'

  if (variant === 'loading') {
    return (
      <div className={cn(shell, 'flex flex-col items-center gap-3 rounded-2xl', className)} role="status">
        <Spinner />
        <p className="text-sm font-medium text-purple-700">{message ?? 'Loading…'}</p>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div className={cn(shell, 'space-y-3 rounded-2xl', className)} role="alert">
        {title ? <h2 className="text-base font-semibold text-purple-950 sm:text-lg">{title}</h2> : null}
        <p className="text-sm leading-relaxed text-purple-700/90">{message}</p>
        {onRetry ? (
          <Button type="button" variant="primary" className="rounded-full px-6" onClick={onRetry}>
            Try again
          </Button>
        ) : null}
      </div>
    )
  }

  return (
    <div className={cn(shell, 'rounded-2xl border-dashed border-purple-300/50', className)}>
      {title ? <h2 className="text-base font-semibold text-purple-950 sm:text-lg">{title}</h2> : null}
      <p className="mt-2 text-sm leading-relaxed text-purple-700/90">{message}</p>
    </div>
  )
}
