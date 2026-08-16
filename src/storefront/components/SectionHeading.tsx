import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const SectionHeading = ({
  eyebrow,
  title,
  copy,
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  action?: ReactNode;
  className?: string;
}) => (
  <div className={cn("flex flex-col gap-5 md:flex-row md:items-end md:justify-between", className)}>
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">{eyebrow}</p>
      <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.025em] sm:text-5xl">{title}</h2>
      {copy && <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{copy}</p>}
    </div>
    {action}
  </div>
);
