import type { Meta, StoryObj } from '@storybook/react-vite'
import { Mail } from 'lucide-react'
import { Input } from './input'

const meta = {
  component: Input,
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    helper: 'Helper',
    icon: <Mail />,
  },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Filled: Story = { args: { defaultValue: 'Text' } }

export const WithError: Story = {
  args: { defaultValue: 'Text', error: 'Error message' },
}

export const Disabled: Story = { args: { defaultValue: 'Text', disabled: true } }
