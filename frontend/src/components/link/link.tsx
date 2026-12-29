import {
  Link as RouterLink,
  type LinkProps as RouterLinkProps,
} from 'react-router'

export function Link({ className = '', ...props }: RouterLinkProps) {
  return (
    <RouterLink
      className={`text-sm font-medium text-brand-base underline-offset-4 hover:underline ${className}`}
      {...props}
    />
  )
}
