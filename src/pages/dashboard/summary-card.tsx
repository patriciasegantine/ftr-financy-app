import type { ReactNode } from "react";
import { formatMoney } from "../../lib/format/money";

interface SummaryCardProps {
  title: string;
  icon: ReactNode;
  amountInCents: number;
}

export function SummaryCard({ title, icon, amountInCents }: SummaryCardProps) {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 [&_svg]:size-5">
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="text-xs font-medium tracking-wider text-gray-500 uppercase">
          {title}
        </h2>
      </div>
      <p className="text-2xl/8 font-bold text-gray-800 lg:text-[1.75rem]/8">
        {formatMoney(amountInCents)}
      </p>
    </section>
  );
}
