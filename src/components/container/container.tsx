import type { ComponentProps } from 'react'

/** Keeps the header and the page content aligned to the same width. */
export function Container({ className = '', ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12 ${className}`}
      {...props}
    />
  )
}
