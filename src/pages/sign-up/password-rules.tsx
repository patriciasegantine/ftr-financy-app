import { Check, Circle } from "lucide-react";
import { passwordRules } from "./sign-up-schema";

interface PasswordRulesProps {
  id: string;
  password: string;
}

/**
 * Ticks each password rule as the user types. On large screens it sits beside
 * the card, so it never covers the form; on small ones it goes under the field.
 */
export function PasswordRules({ id, password }: PasswordRulesProps) {
  const isOpen = password.length > 0;

  return (
    <div
      id={id}
      className={`mt-3 rounded-lg border border-gray-200 bg-white p-4 transition-all transition-discrete duration-200 ease-out starting:translate-x-2 starting:opacity-0 motion-reduce:transition-none lg:absolute lg:top-0 lg:left-full lg:mt-0 lg:ml-12 lg:w-60 lg:shadow-lg ${isOpen ? "block" : "hidden translate-x-2 opacity-0"}`}
    >
      <span
        aria-hidden
        className="absolute top-11.5 -left-1.5 hidden size-3 rotate-45 border-b border-l border-gray-200 bg-white lg:block"
      />
      <p className="mb-2 text-xs font-medium text-gray-700">
        Your password needs
      </p>
      <ul className="flex flex-col gap-1.5">
        {passwordRules.map(({ pattern, label }) => {
          const isMet = pattern.test(password);
          const Icon = isMet ? Check : Circle;

          return (
            <li
              key={label}
              className={`flex items-center gap-2 text-xs transition-colors duration-200 motion-reduce:transition-none ${isMet ? "text-brand-base" : "text-gray-500"}`}
            >
              <Icon aria-hidden className="size-3.5 shrink-0" />
              {label}
              <span className="sr-only">{isMet ? "(met)" : "(not met)"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
