import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-brand-base text-white enabled:hover:bg-brand-dark',
  outline:
    'inset-ring inset-ring-gray-300 bg-white text-gray-700 enabled:hover:bg-gray-200',
}

const sizes = {
  md: 'h-12 px-4 text-base [&_svg]:size-4.5',
  sm: 'h-9 px-3 text-sm [&_svg]:size-4',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium enabled:cursor-pointer disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
