import { LogOut } from "lucide-react";
import { Button } from "../../components/button/button";
import type { User } from "../../lib/current-user";
import { useSession } from "../../lib/session";

interface ProfilePageProps {
  user: User;
}

// Placeholder with the logout button, until the profile card is built.
export function ProfilePage({ user }: ProfilePageProps) {
  const session = useSession();

  return (
    <div className="flex flex-col items-start gap-6">
      <h1 className="text-xl font-bold text-gray-800">{user.name}</h1>
      <Button variant="outline" onClick={() => session.end()}>
        <LogOut />
        Log out
      </Button>
    </div>
  );
}
