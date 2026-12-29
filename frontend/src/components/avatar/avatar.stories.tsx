import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar } from './avatar'

const meta = {
  component: Avatar,
  args: { name: 'Ana Souza' },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {}

export const Large: Story = { args: { size: 'lg' } }
