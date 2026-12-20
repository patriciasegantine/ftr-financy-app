import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import logo from '../../assets/logo.svg'
import { getInitials } from '../../lib/initials'
import { Container } from '../container/container'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/categories', label: 'Categories' },
]

const MOBILE_MENU_ID = 'mobile-menu'

interface AppHeaderProps {
  userName: string
}

export function AppHeader({ userName }: AppHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-200 bg-white">
      {/* From tablets up, three columns keep the menu centered whatever the logo and avatar widths. */}
      <Container className="flex items-center justify-between py-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link to="/" className="justify-self-start">
          <img src={logo} alt="Financy" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-5">
            {links.map(({ to, label }) => (
              <li key={to}>
                {/* "end" stops "/" from matching every page. */}
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    `text-sm ${isActive ? 'font-semibold text-brand-base' : 'text-gray-600 hover:text-gray-800'}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <Link
            to="/profile"
            aria-label="Profile"
            className="flex size-9 items-center justify-center rounded-full bg-gray-300 text-sm font-medium text-gray-800"
          >
            {getInitials(userName)}
          </Link>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-700 hover:bg-gray-200 md:hidden"
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <nav
          id={MOBILE_MENU_ID}
          aria-label="Main"
          className="border-t border-gray-200 md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    // The menu covers the page, so it closes once a page is chosen.
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 ${isActive ? 'font-semibold text-brand-base' : 'text-gray-600'}`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  )
}
