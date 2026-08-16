import { Check, PackageCheck, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import boxesImage from "@/assets/subscription-boxes.jpg";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

import { useStore } from "../useStore";
import { boxOptions } from "../data";
import { buildBoxLine, formatPrice } from "../store-utils";
import type { BoxFrequency, BoxSize } from "../types";

const preferences = ["Leafy greens", "Root vegetables", "Seasonal fruit", "No mushrooms"];

export const BoxesPage = () => {
  const [size, setSize] = useState<BoxSize>("seasonal");
  const [frequency, setFrequency] = useState<BoxFrequency>("weekly");
  const [selectedPreferences, setSelectedPreferences] = useState<string[]>([]);
  const { addLine } = useStore();
  const selected = boxOptions[size];

  const togglePreference = (preference: string) => {
    setSelectedPreferences((current) => current.includes(preference)
      ? current.filter((item) => item !== preference)
      : [...current, preference]);
  };

  const addBox = () => {
    addLine(buildBoxLine({ size, frequency, preferences: selectedPreferences }));
    toast.success(`${selected.name} added to your basket`);
  };

  return (
    <>
      <section className="bg-primary px-4 py-14 text-primary-foreground sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3aa88]">Flexible produce subscriptions</p>
            <h1 className="mt-4 max-w-2xl font-display text-5xl font-semibold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-7xl">A weekly box with room to be surprised.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/72">Start with a size, share a few preferences and let our growers fill in the delicious details.</p>
          </div>
          <div className="overflow-hidden rounded-[2rem]"><img src={boxesImage} alt="Three sizes of seasonal vegetable boxes ready for weekly delivery" className="aspect-[4/3] h-full w-full object-cover" /></div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1fr_420px]">
          <div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Step 1</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Choose your box size</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {(Object.keys(boxOptions) as BoxSize[]).map((optionId) => {
                  const option = boxOptions[optionId];
                  const active = size === optionId;
                  return (
                    <button
                      type="button"
                      key={optionId}
                      onClick={() => setSize(optionId)}
                      aria-pressed={active}
                      className={cn(
                        "relative rounded-2xl border p-5 text-left transition-all",
                        active ? "border-primary bg-secondary shadow-soft" : "border-foreground/12 bg-card hover:border-primary/35"
                      )}
                    >
                      {active && <span className="absolute right-4 top-4 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3.5" /></span>}
                      <p className="font-display text-xl font-semibold">{option.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{option.serves}</p>
                      <p className="mt-5 text-xl font-bold text-primary">{formatPrice(option.price)}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 border-t border-foreground/10 pt-12">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Step 2</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Set your rhythm</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {(["weekly", "fortnightly"] as BoxFrequency[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFrequency(option)}
                    aria-pressed={frequency === option}
                    className={cn(
                      "rounded-2xl border p-5 text-left transition-colors",
                      frequency === option ? "border-primary bg-primary text-primary-foreground" : "border-foreground/12 bg-card hover:border-primary/35"
                    )}
                  >
                    <span className="font-display text-xl font-semibold">{option === "weekly" ? "Every week" : "Every fortnight"}</span>
                    <span className={cn("mt-1 block text-sm", frequency === option ? "text-primary-foreground/70" : "text-muted-foreground")}>{option === "weekly" ? "For busy kitchens and keen cooks" : "A gentler top-up for smaller households"}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-12 border-t border-foreground/10 pt-12">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Step 3 · Optional</p>
              <h2 className="mt-2 font-display text-3xl font-semibold">Share your preferences</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">We will still keep the box seasonal, but this helps us lean towards what you enjoy.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {preferences.map((preference) => (
                  <label key={preference} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-foreground/12 bg-card p-4 font-semibold hover:border-primary/35">
                    <Checkbox checked={selectedPreferences.includes(preference)} onCheckedChange={() => togglePreference(preference)} />
                    {preference}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[1.75rem] border border-foreground/10 bg-card shadow-card">
              <img src={boxesImage} alt="Seasonal vegetables packed into a reusable produce box" className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-tomato">Your box</p><h2 className="mt-2 font-display text-2xl font-semibold">{selected.name}</h2></div><span className="text-xl font-bold text-primary">{formatPrice(selected.price)}</span></div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">{selected.description}</p>
                <div className="mt-5 space-y-2 border-y border-foreground/10 py-5 text-sm">
                  <p className="flex justify-between gap-3"><span className="text-muted-foreground">Serves</span><strong>{selected.serves}</strong></p>
                  <p className="flex justify-between gap-3"><span className="text-muted-foreground">Delivery</span><strong>{frequency === "weekly" ? "Every week" : "Every fortnight"}</strong></p>
                  <p className="flex justify-between gap-3"><span className="text-muted-foreground">Preferences</span><strong className="text-right">{selectedPreferences.length || "Grower's choice"}</strong></p>
                </div>
                <Button onClick={addBox} size="lg" className="mt-6 w-full rounded-full"><ShoppingBag /> Add my box</Button>
                <Button asChild variant="link" className="mt-2 w-full"><Link to="/basket">View basket</Link></Button>
              </div>
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl bg-secondary p-4 text-sm leading-6"><PackageCheck className="mt-0.5 size-5 shrink-0 text-primary" /><p><strong className="block">No long-term commitment.</strong>Pause, skip or change your box whenever you like.</p></div>
          </aside>
        </div>
      </section>
    </>
  );
};
