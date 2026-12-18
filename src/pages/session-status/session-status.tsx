import { LoaderCircle, RotateCw } from "lucide-react";
import logo from "../../assets/logo.svg";
import { Button } from "../../components/button/button";

/** Shown while the app checks whether someone is logged in. */
export function SessionLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <LoaderCircle
        aria-hidden
        className="size-8 animate-spin text-brand-base motion-reduce:animate-none"
      />
      <span className="sr-only" role="status">
        Loading
      </span>
    </main>
  );
}

interface SessionErrorProps {
  onRetry: () => void;
}

/** The server could not be reached, which is not the same as being logged out. */
export function SessionError({ onRetry }: SessionErrorProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-100 px-4 text-center">
      <img src={logo} alt="Financy" />
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-gray-800">
          We couldn't reach the server
        </h1>
        <p className="text-gray-600">Check your connection and try again.</p>
      </div>
      <Button variant="outline" onClick={onRetry}>
        <RotateCw />
        Try again
      </Button>
    </main>
  );
}
