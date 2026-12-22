import { LogOut, Mail, UserRound } from "lucide-react";
import { Avatar } from "../../components/avatar/avatar";
import { Button } from "../../components/button/button";
import { Input } from "../../components/input/input";
import type { User } from "../../auth/current-user";
import { useSession } from "../../auth/session";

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
        <form onSubmit={(event) => event.preventDefault()}>
          {/* The API cannot update the profile yet, so the form stays disabled. */}
          <fieldset disabled className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <Input
                label="Full name"
                icon={<UserRound />}
                defaultValue={user.name}
              />
              <Input
                label="Email"
                type="email"
                icon={<Mail />}
                defaultValue={user.email}
                helper="Email cannot be changed"
              />
            </div>
            <Button type="submit">Save changes</Button>
          </fieldset>
        </form>

        <Button variant="outline" onClick={() => session.end()}>
          <LogOut className="text-danger" />
          Log out
        </Button>
      </div>
    </section>
  );
}
