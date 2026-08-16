import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export const QuantityControl = ({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) => (
  <div className="inline-flex items-center rounded-full border border-foreground/15 bg-background p-1" aria-label={`${label} quantity`}>
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-8 rounded-full"
      onClick={() => onChange(value - 1)}
      aria-label={`Decrease ${label} quantity`}
    >
      <Minus className="size-3.5" aria-hidden="true" />
    </Button>
    <span className="min-w-8 text-center text-sm font-bold" aria-live="polite">{value}</span>
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-8 rounded-full"
      onClick={() => onChange(value + 1)}
      aria-label={`Increase ${label} quantity`}
    >
      <Plus className="size-3.5" aria-hidden="true" />
    </Button>
  </div>
);
