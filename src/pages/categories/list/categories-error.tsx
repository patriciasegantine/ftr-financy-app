import { RotateCw } from "lucide-react";
import { Button } from "../../../components/button/button";

interface CategoriesErrorProps {
  onRetry: () => void;
}

export function CategoriesError({ onRetry }: CategoriesErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-xl border border-gray-200 bg-white px-6 py-12 text-center lg:mt-6"
    >
      <div>
        <p className="font-semibold text-gray-800">
          We couldn't load your categories
        </p>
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
