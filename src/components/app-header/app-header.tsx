import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../../assets/logo.svg";
import { Avatar } from "../avatar/avatar";
import { Container } from "../container/container";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/transactions", label: "Transactions" },
  { to: "/categories", label: "Categories" },
];

const MOBILE_MENU_ID = "mobile-menu";

interface AppHeaderProps {
  userName: string;
}

export function AppHeader({ userName }: AppHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-10 md:static">
      <div className="border-b border-gray-200 bg-white">
        <Container className="flex items-center justify-between py-4 md:grid md:grid-cols-[1fr_auto_1fr]">
          <Link to="/" onClick={closeMenu} className="justify-self-start">
            <img src={logo} alt="Financy" />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-5">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    className={({ isActive }) =>
                      `text-sm ${isActive ? "font-semibold text-brand-base" : "text-gray-600 hover:text-gray-800"}`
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
              onClick={closeMenu}
              className="rounded-full"
            >
              <Avatar name={userName} />
            </Link>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-gray-700 hover:bg-gray-200 md:hidden"
            >
              {isMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </Container>
      </div>

      <nav
        id={MOBILE_MENU_ID}
        aria-label="Main"
        data-open={isMenuOpen}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-white/60 backdrop-blur-lg transition-[opacity,visibility] duration-300 motion-reduce:transition-none md:hidden ${isMenuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <Container>
          <ul
            className={`flex flex-col py-6 transition-transform duration-300 ease-out motion-reduce:transition-none ${isMenuOpen ? "translate-y-0" : "-translate-y-4"}`}
          >
            {links.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block py-4 text-center text-lg ${isActive ? "font-semibold text-brand-base" : "text-gray-700"}`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  );
}
