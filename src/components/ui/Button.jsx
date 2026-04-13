import { forwardRef } from 'react'
import { cn } from '../../lib/cn.js'

const variants = {
  primary:
    'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-md shadow-purple-400/30 hover:from-purple-600 hover:to-fuchsia-600 active:from-purple-700 active:to-fuchsia-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500',
  secondary:
    'border border-purple-200/90 bg-white/90 text-purple-900 shadow-sm shadow-purple-200/40 hover:border-purple-300 hover:bg-purple-50/90 active:bg-purple-100/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400',
  ghost:
    'text-purple-700 hover:bg-purple-100/70 hover:text-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm',
  md: 'h-11 px-5 text-sm',
}

const Button = forwardRef(function Button(
  { className, variant = 'secondary', size = 'md', fullWidth, type = 'button', disabled, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-45',
        variants[variant] ?? variants.secondary,
        sizes[size] ?? sizes.md,
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  )
})

export default Button
