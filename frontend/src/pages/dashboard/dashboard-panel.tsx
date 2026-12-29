import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "../../components/link/link";

interface DashboardPanelProps {
  title: string;
  linkTo: string;
  linkText: string;
  className?: string;
  children: ReactNode;
}

/** Card with a title and a link to the page that has the full list. */
export function DashboardPanel({
  title,
  linkTo,
  linkText,
  className = "",
  children,
}: DashboardPanelProps) {
  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white ${className}`}
    >
      <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-5 sm:px-6">
        <h2 className="text-xs font-medium tracking-wider text-gray-500 uppercase">
          {title}
        </h2>
        <Link to={linkTo} className="flex items-center gap-1">
          {linkText}
          <ChevronRight className="size-5" />
        </Link>
      </header>
      {children}
    </section>
  );
}
