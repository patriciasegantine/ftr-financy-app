import { CircleAlert } from 'lucide-react'

interface FormErrorProps {
  message?: string
}

/** An error about the whole form, such as a failed login, read out as soon as it appears. */
export function FormError({ message }: FormErrorProps) {
  if (!message) return null

  return (
    <p role="alert" className="flex items-center gap-2 text-sm text-gray-700">
      <CircleAlert aria-hidden className="size-4 shrink-0 text-danger" />
      {message}
    </p>
  )
}
