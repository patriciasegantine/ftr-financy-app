import { getInitials } from "../../lib/initials/initials";

const sizes = {
  sm: "size-9 text-sm",
  lg: "size-16 text-2xl",
};

interface AvatarProps {
  name: string;
  size?: keyof typeof sizes;
}

export function Avatar({ name, size = "sm" }: AvatarProps) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-gray-300 font-medium text-gray-800 ${sizes[size]}`}
    >
      {getInitials(name)}
    </span>
  );
}
