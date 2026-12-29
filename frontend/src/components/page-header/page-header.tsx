import type { ReactNode } from "react";
import { Button } from "../button/button";

export interface PageAction {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

interface PageHeaderProps {
  title: string;
  description: string;
  action?: PageAction;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <>
      <div className="flex items-center justify-between gap-4 max-lg:sr-only">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-gray-600">{description}</p>
        </div>
        {action && (
          <Button
            onClick={action.onClick}
            disabled={action.disabled}
            className="shrink-0 max-lg:hidden"
          >
            {action.icon}
            {action.label}
          </Button>
        )}
      </div>

      {action && (
        <Button
          onClick={action.onClick}
          disabled={action.disabled}
          aria-label={action.label}
          // z-5 keeps it below the app header, so the open menu covers it.
          className="fixed right-4 bottom-6 z-5 shadow-lg max-lg:size-10 max-lg:rounded-full max-lg:px-0 max-lg:[&_svg]:size-5 lg:hidden"
        >
          {action.icon}
        </Button>
      )}
    </>
  );
}
