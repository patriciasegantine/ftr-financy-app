import { LoaderCircle } from "lucide-react";

interface SpinnerProps {
  label: string;
}

export function Spinner({ label }: SpinnerProps) {
  return (
    <>
      <LoaderCircle
        aria-hidden
        className="size-8 animate-spin text-brand-base motion-reduce:animate-none"
      />
      <span className="sr-only" role="status">
        {label}
      </span>
    </>
  );
}
