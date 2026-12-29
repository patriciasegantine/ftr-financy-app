import { RotateCw } from "lucide-react";
import { Button } from "../button/button";

interface LoadErrorProps {
  title: string;
  onRetry: () => void;
}

export function LoadError({ title, onRetry }: LoadErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-12 text-center"
    >
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="mt-1 text-sm text-gray-600">
          Check your connection and try again.
        </p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        <RotateCw />
        Try again
      </Button>
    </div>
  );
}
