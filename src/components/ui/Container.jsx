import { cn } from '../../lib/cn.js'

export default function Container({ as: Component = 'div', fluid = false, className, children, ...props }) {
  return (
    <Component
      className={cn(
        'mx-auto w-full',
        fluid ? 'max-w-none' : 'max-w-6xl px-4 sm:px-6 lg:px-8',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
