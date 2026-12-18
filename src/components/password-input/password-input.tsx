import { useState } from 'react'
import { Eye, EyeClosed, Lock } from 'lucide-react'
import { Input, type InputProps } from '../input/input'

type PasswordInputProps = Omit<InputProps, 'type' | 'icon' | 'endContent'>

export function PasswordInput({ disabled, ...props }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ToggleIcon = isVisible ? Eye : EyeClosed

  return (
    <Input
      {...props}
      disabled={disabled}
      type={isVisible ? 'text' : 'password'}
      icon={<Lock />}
      endContent={
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsVisible(!isVisible)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="flex size-6 items-center justify-center rounded text-gray-700 enabled:cursor-pointer disabled:opacity-50"
        >
          <ToggleIcon className="size-4" />
        </button>
      }
    />
  )
}
