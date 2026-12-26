import { LoaderCircle } from "lucide-react";

interface SpinnerProps {
  /** Read by screen readers in place of the animation. */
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
