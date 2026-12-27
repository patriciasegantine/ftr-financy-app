import type { ReactNode } from "react";

interface CategoryStatCardProps {
  icon: ReactNode;
  label: string;
  value: ReactNode;
}

export function CategoryStatCard({
  icon,
  label,
  value,
}: CategoryStatCardProps) {
  // On phones and tablets, the label and the value share a line, to leave room for the
  // categories below.
  return (
    <section className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 lg:items-start lg:gap-4 lg:p-6">
      <span className="shrink-0 [&_svg]:size-5 lg:pt-0.5 lg:[&_svg]:size-8">
        {icon}
      </span>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 lg:flex-col-reverse lg:items-start lg:gap-2">
        <h2 className="text-xs font-medium tracking-wider text-gray-500 uppercase">
          {label}
        </h2>
        <p className="truncate text-lg/7 font-bold text-gray-800 lg:text-[1.75rem]/8">
          {value}
        </p>
      </div>
    </section>
  );
}
