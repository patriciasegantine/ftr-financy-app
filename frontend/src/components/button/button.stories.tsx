import type { Meta, StoryObj } from '@storybook/react-vite'
import { UserRoundPlus } from 'lucide-react'
import { Button } from './button'

const meta = {
  component: Button,
  args: {
    children: (
      <>
        <UserRoundPlus />
        Label
      </>
    ),
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Outline: Story = { args: { variant: 'outline' } }

export const Danger: Story = { args: { variant: 'danger', children: 'Delete' } }

export const Small: Story = { args: { size: 'sm' } }

export const Disabled: Story = { args: { disabled: true } }
