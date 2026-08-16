import { ArrowRight, Check, Clock3, MapPin, PackageCheck, Truck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import deliveryImage from "@/assets/local-delivery.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useStore } from "../useStore";
import { deliverySlots } from "../data";
import { isValidUkPostcode, normalisePostcode } from "../store-utils";

export const DeliveryPage = () => {
  const { delivery, setDelivery } = useStore();
  const [postcode, setPostcode] = useState(delivery?.postcode ?? "");
  const [checked, setChecked] = useState(Boolean(delivery));
  const valid = isValidUkPostcode(postcode);

  const checkPostcode = (event: FormEvent) => {
    event.preventDefault();
    setChecked(true);
  };

  const selectSlot = (slotId: string) => {
    const slot = deliverySlots.find((item) => item.id === slotId);
    if (!slot || !valid) return;
    setDelivery({ postcode: normalisePostcode(postcode), slotId: slot.id, label: slot.label, detail: slot.detail });
  };

  return (
    <>
      <section className="px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[2rem] bg-primary text-primary-foreground lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3aa88]">Local rounds, useful windows</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.03em] sm:text-6xl">Fresh food without the all-day wait.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/72">Check your postcode, choose a neighbourhood route and we will keep you updated as your harvest box makes its way to you.</p>
          </div>
          <img src={deliveryImage} alt="A produce crate delivered to a customer at a British front door" className="min-h-[420px] h-full w-full object-cover" />
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Check your route</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">Where should we bring the harvest?</h2>
            <form onSubmit={checkPostcode} className="mt-7 rounded-2xl border border-foreground/10 bg-card p-5 shadow-soft" noValidate>
              <label htmlFor="postcode" className="text-sm font-bold">UK postcode</label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Input id="postcode" value={postcode} onChange={(event) => { setPostcode(event.target.value); setChecked(false); }} placeholder="e.g. SW1A 1AA" className="h-12 rounded-xl uppercase" aria-describedby="postcode-help postcode-error" />
                <Button type="submit" size="lg" className="rounded-xl">Check postcode</Button>
              </div>
              <p id="postcode-help" className="mt-3 text-xs leading-5 text-muted-foreground">Prototype check: any correctly formatted UK postcode will show the demonstration routes.</p>
              {checked && !valid && <p id="postcode-error" role="alert" className="mt-3 text-sm font-semibold text-destructive">Enter a complete UK postcode, such as SW1A 1AA.</p>}
              {checked && valid && <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary"><Check className="size-4" /> Great—our local route reaches {normalisePostcode(postcode)}.</p>}
            </form>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[{ icon: Clock3, title: "Useful windows", copy: "Choose a morning, daytime or evening round." }, { icon: PackageCheck, title: "Thoughtful packing", copy: "Produce is protected with paper and reusable crates." }, { icon: Truck, title: "Free over £35", copy: "Smaller orders include a simple £4.50 delivery fee." }].map(({ icon: Icon, title, copy }) => (
                <div key={title} className="flex gap-4 rounded-2xl bg-secondary p-5"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-card text-primary"><Icon className="size-5" /></span><div><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p></div></div>
              ))}
            </div>
          </div>

          <div className={cn("transition-opacity", !checked || !valid ? "pointer-events-none opacity-45" : "opacity-100")} aria-disabled={!checked || !valid}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Choose a day</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">Your next delivery windows</h2>
            <div className="mt-7 space-y-4">
              {deliverySlots.map((slot) => {
                const active = delivery?.slotId === slot.id && delivery.postcode === normalisePostcode(postcode);
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => selectSlot(slot.id)}
                    aria-pressed={active}
                    disabled={!checked || !valid}
                    className={cn("flex w-full items-center justify-between gap-5 rounded-2xl border bg-card p-5 text-left transition-all", active ? "border-primary shadow-card" : "border-foreground/10 hover:border-primary/35")}
                  >
                    <div className="flex items-center gap-4"><span className={cn("grid size-11 shrink-0 place-items-center rounded-full", active ? "bg-primary text-primary-foreground" : "bg-secondary text-primary")}><MapPin className="size-5" /></span><div><span className="block font-display text-xl font-semibold">{slot.label}</span><span className="mt-0.5 block text-sm text-muted-foreground">{slot.detail}</span></div></div>
                    <div className="text-right"><span className="block text-xs font-bold text-primary">{slot.availability}</span>{active && <span className="mt-2 inline-flex items-center gap-1 text-sm font-bold"><Check className="size-4" /> Selected</span>}</div>
                  </button>
                );
              })}
            </div>
            {delivery && (
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary p-5 text-primary-foreground sm:flex-row sm:items-center">
                <div><p className="font-display text-xl font-semibold">Delivery saved</p><p className="mt-1 text-sm text-primary-foreground/70">{delivery.label}, {delivery.detail} · {delivery.postcode}</p></div>
                <Button asChild variant="secondary" className="rounded-full bg-primary-foreground text-primary"><Link to="/basket">Review basket <ArrowRight /></Link></Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
