import type { Meta, StoryObj } from '@storybook/react-vite'
import { PasswordInput } from './password-input'

const meta = {
  component: PasswordInput,
  args: { label: 'Password', placeholder: 'Enter your password' },
} satisfies Meta<typeof PasswordInput>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Filled: Story = { args: { defaultValue: 'Financy@2026' } }

export const WithError: Story = { args: { error: 'Enter your password' } }

export const Disabled: Story = {
  args: { defaultValue: 'Financy@2026', disabled: true },
}
