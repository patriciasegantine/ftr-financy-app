const variants = {
  primary: 'bg-brand-base text-white not-disabled:hover:bg-brand-dark',
  outline:
    'inset-ring inset-ring-gray-300 bg-white text-gray-700 not-disabled:hover:bg-gray-200',
  danger: 'bg-red-base text-white not-disabled:hover:bg-red-dark',
}

const sizes = {
  md: 'h-12 px-4 text-base [&_svg]:size-4.5',
  sm: 'h-9 px-3 text-sm [&_svg]:size-4',
}

export interface ButtonStyleProps {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  className?: string
}

/** Shared by Button and ButtonLink, so both always look the same. */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonStyleProps) {
  // "not-disabled" also matches links, which "enabled" does not.
  return `inline-flex items-center justify-center gap-2 rounded-lg font-medium not-disabled:cursor-pointer disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`
}
