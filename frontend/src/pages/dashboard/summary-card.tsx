import type { ReactNode } from "react";
import { formatMoney } from "../../lib/format/money";

interface SummaryCardProps {
  title: string;
  icon: ReactNode;
  amountInCents: number;
}

export function SummaryCard({ title, icon, amountInCents }: SummaryCardProps) {
  // On phones, the title and the amount share a line, to leave room for the
  // lists below. A very long amount wraps to its own line.
  return (
    <section className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-gray-200 bg-white px-4 py-3 md:flex-col md:items-start md:gap-4 md:p-6 [&_svg]:size-5">
      <div className="flex items-center gap-2 md:gap-3">
        {icon}
        <h2 className="text-xs font-medium tracking-wider text-gray-500 uppercase">
          {title}
        </h2>
      </div>
      <p className="ml-auto text-lg/7 font-bold text-gray-800 md:ml-0 md:text-2xl/8 lg:text-[1.75rem]/8">
        {formatMoney(amountInCents)}
      </p>
    </section>
  );
}
