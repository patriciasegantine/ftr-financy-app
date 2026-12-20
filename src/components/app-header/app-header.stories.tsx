import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { AppHeader } from './app-header'

const meta = {
  component: AppHeader,
  args: { userName: 'Ana Souza' },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppHeader>

export default meta

type Story = StoryObj<typeof meta>

/** The links only work inside a router, which also says which page is open. */
function onPage(path: string): Story['decorators'] {
  return [
    (Story) => (
      <MemoryRouter initialEntries={[path]}>
        <Story />
      </MemoryRouter>
    ),
  ]
}

export const Dashboard: Story = { decorators: onPage('/') }

export const Transactions: Story = { decorators: onPage('/transactions') }

export const Profile: Story = { decorators: onPage('/profile') }
