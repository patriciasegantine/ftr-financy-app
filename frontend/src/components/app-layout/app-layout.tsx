import { Outlet } from 'react-router'
import type { User } from '../../auth/current-user'
import { AppHeader } from '../app-header/app-header'
import { Container } from '../container/container'

interface AppLayoutProps {
  user: User
}

/** Frame of the screens for people who are logged in. */
export function AppLayout({ user }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <AppHeader userName={user.name} />
      <main>
        <Container className="py-6 md:py-12">
          <Outlet />
        </Container>
      </main>
    </div>
  )
}
