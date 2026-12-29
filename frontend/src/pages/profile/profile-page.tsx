import { LogOut } from "lucide-react";
import { Avatar } from "../../components/avatar/avatar";
import { Button } from "../../components/button/button";
import type { User } from "../../auth/current-user";
import { useSession } from "../../auth/session";
import { ProfileForm } from "./profile-form";

interface ProfilePageProps {
  user: User;
}

export function ProfilePage({ user }: ProfilePageProps) {
  const session = useSession();

  return (
    <section
      aria-labelledby="profile-title"
      className="mx-auto flex w-full max-w-112 flex-col gap-8 rounded-xl border border-gray-200 bg-white p-8"
    >
      <header className="flex flex-col items-center gap-4 text-center">
        <Avatar name={user.name} size="lg" />
        <div className="flex flex-col gap-1">
          <h1 id="profile-title" className="text-xl font-bold text-gray-800">
            {user.name}
          </h1>
          <p className="text-gray-500">{user.email}</p>
        </div>
      </header>

      <hr className="border-gray-200" />

      <div className="flex flex-col gap-4">
        <ProfileForm user={user} />

        <Button variant="outline" onClick={() => session.end()}>
          <LogOut className="text-danger" />
          Log out
        </Button>
      </div>
    </section>
  );
}
