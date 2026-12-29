import type { ReactNode } from "react";
import logo from "../../assets/logo.svg";

interface AuthLayoutProps {
  titleId: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footerText: string;
  footerLink: ReactNode;
}

/** Frame of the screens for people who are not logged in. */
export function AuthLayout({
  titleId,
  title,
  subtitle,
  children,
  footerText,
  footerLink,
}: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-gray-100 px-4 py-12">
      <img src={logo} alt="Financy" />

      <div className="flex w-full max-w-112 flex-col gap-8 rounded-xl border border-gray-200 bg-white p-8">
        <header className="flex flex-col gap-1 text-center">
          <h1 id={titleId} className="text-xl font-bold text-gray-800">
            {title}
          </h1>
          <p className="text-gray-600">{subtitle}</p>
        </header>

        <div className="flex flex-col gap-6">
          {children}

          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="h-px flex-1 bg-gray-300" />
            or
            <span className="h-px flex-1 bg-gray-300" />
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-center text-sm text-gray-600">{footerText}</p>
            {footerLink}
          </div>
        </div>
      </div>
    </main>
  );
}
