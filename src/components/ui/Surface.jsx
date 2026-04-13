import { cn } from '../../lib/cn.js'

export default function Surface({ as: Component = 'div', elevated = true, className, children, ...props }) {
  return (
    <Component
      className={cn(
        'rounded-3xl border border-purple-200/70 bg-white/90 ring-1 ring-purple-100/40',
        elevated && 'shadow-md shadow-purple-200/30',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
