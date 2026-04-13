import { cn } from '../../lib/cn.js'

export default function PageHeader({ title, subtitle, className, children }) {
  return (
    <header
      className={cn(
        'mb-8 flex flex-col gap-4 border-b border-purple-200/70 pb-8 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-6',
        className,
      )}
    >
      <div className="min-w-0 max-w-2xl space-y-2">
        {title ? (
          <h1 className="text-2xl font-semibold tracking-tight text-purple-950 sm:text-3xl">{title}</h1>
        ) : null}
        {subtitle ? (
          <div className="text-sm leading-relaxed text-purple-800/85 sm:text-base [&_a]:font-semibold [&_a]:text-purple-600 [&_a]:underline [&_a]:decoration-purple-400/50 [&_a]:underline-offset-[3px] [&_a]:transition-colors hover:[&_a]:text-fuchsia-600">
            {subtitle}
          </div>
        ) : null}
      </div>
      {children ? <div className="flex shrink-0 flex-wrap gap-2">{children}</div> : null}
    </header>
  )
}
