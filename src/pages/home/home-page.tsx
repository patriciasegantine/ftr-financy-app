import { LogOut } from "lucide-react";
import logo from "../../assets/logo.svg";
import { Button } from "../../components/button/button";
import type { User } from "../../lib/current-user";
import { useSession } from "../../lib/session";

interface HomePageProps {
  user: User;
}

// Temporary page to try out login and logout, until the dashboard is built.
export function HomePage({ user }: HomePageProps) {
  const session = useSession();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-100 px-4 text-center">
      <img src={logo} alt="Financy" />
      <h1 className="text-xl font-bold text-gray-800">Hello, {user.name}</h1>
      <Button variant="outline" onClick={() => session.end()}>
        <LogOut />
        Log out
      </Button>
    </main>
  );
}
