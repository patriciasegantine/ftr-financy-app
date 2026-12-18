import type { Meta, StoryObj } from '@storybook/react-vite'
import { UserRoundPlus } from 'lucide-react'
import { MemoryRouter } from 'react-router'
import { ButtonLink } from './button-link'

const meta = {
  component: ButtonLink,
  args: {
    to: '/',
    children: (
      <>
        <UserRoundPlus />
        Label
      </>
    ),
  },
  // The router's Link only works inside a router.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof ButtonLink>

export default meta

type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Outline: Story = { args: { variant: 'outline' } }

export const Small: Story = { args: { size: 'sm' } }
