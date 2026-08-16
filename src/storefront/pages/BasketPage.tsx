import { ArrowRight, CheckCircle2, Leaf, ShieldCheck, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { useStore } from "../useStore";
import { QuantityControl } from "../components/QuantityControl";
import { formatPrice, getDeliveryFee } from "../store-utils";

export const BasketPage = () => {
  const { lines, delivery, subtotal, setQuantity, removeLine, clear } = useStore();
  const [completedOrder, setCompletedOrder] = useState<string | null>(null);
  const deliveryFee = getDeliveryFee(subtotal);
  const total = subtotal + deliveryFee;
  const amountUntilFreeDelivery = Math.max(0, 35 - subtotal);

  const completeOrder = () => {
    const reference = `OH-${String(Date.now()).slice(-6)}`;
    setCompletedOrder(reference);
    clear();
  };

  if (completedOrder) {
    return (
      <section className="px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-foreground/10 bg-card p-8 text-center shadow-card sm:p-12">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground"><CheckCircle2 className="size-8" /></span>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-tomato">Demo order complete</p>
          <h1 className="mt-3 font-display text-5xl font-semibold">Your harvest is reserved.</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">Reference <strong className="text-foreground">{completedOrder}</strong>. This is a portfolio prototype, so no payment was taken and no real delivery was created.</p>
          <Button asChild size="lg" className="mt-8 rounded-full px-7"><Link to="/shop">Continue browsing <ArrowRight /></Link></Button>
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-foreground/10 bg-card p-8 text-center shadow-soft sm:p-12">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary"><ShoppingBag className="size-7" /></span>
          <h1 className="mt-7 font-display text-5xl font-semibold">Your basket is still in the field.</h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-muted-foreground">Choose this week’s produce or build a flexible box, and we will gather everything here.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-7"><Link to="/shop">Shop the harvest</Link></Button>
            <Button asChild size="lg" variant="organic-outline" className="rounded-full px-7"><Link to="/boxes">Build a veg box</Link></Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">Your order</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-[-0.03em] sm:text-6xl">Your basket</h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-4">
            {lines.map((line) => (
              <article key={line.id} className="grid grid-cols-[92px_1fr] gap-4 rounded-2xl border border-foreground/10 bg-card p-4 sm:grid-cols-[124px_1fr] sm:gap-6">
                <img src={line.image} alt="" className="aspect-square w-full rounded-xl object-cover" />
                <div className="flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <span className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-tomato">{line.kind === "box" ? "Produce subscription" : "Farm shop"}</span>
                    <h2 className="mt-1 truncate font-display text-xl font-semibold sm:text-2xl">{line.name}</h2>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{line.description}</p>
                    <p className="mt-2 font-bold text-primary">{formatPrice(line.price)} each</p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <p className="font-display text-xl font-semibold">{formatPrice(line.price * line.quantity)}</p>
                    <div className="flex items-center gap-2">
                      <QuantityControl value={line.quantity} onChange={(quantity) => setQuantity(line.id, quantity)} label={line.name} />
                      <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-destructive" onClick={() => removeLine(line.id)} aria-label={`Remove ${line.name}`}><Trash2 className="size-4" /></Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            {!delivery ? (
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-tomato/25 bg-[#fff1ea] p-5 sm:flex-row sm:items-center">
                <div className="flex gap-3"><Truck className="mt-0.5 size-5 shrink-0 text-tomato" /><div><h2 className="font-display text-xl font-semibold">Choose a delivery window</h2><p className="mt-1 text-sm text-muted-foreground">Check your postcode and select a local round before completing the demo order.</p></div></div>
                <Button asChild variant="organic-outline" className="rounded-full"><Link to="/delivery">Choose delivery</Link></Button>
              </div>
            ) : (
              <div className="flex items-start gap-4 rounded-2xl bg-secondary p-5"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Truck className="size-5" /></span><div><h2 className="font-display text-xl font-semibold">{delivery.label}, {delivery.detail}</h2><p className="mt-1 text-sm text-muted-foreground">Delivery to {delivery.postcode} · <Link to="/delivery" className="font-bold text-primary underline underline-offset-4">Change</Link></p></div></div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] bg-primary p-6 text-primary-foreground shadow-card sm:p-7">
              <h2 className="font-display text-3xl font-semibold">Order summary</h2>
              {amountUntilFreeDelivery > 0 ? (
                <div className="mt-5 rounded-xl bg-primary-foreground/10 p-4 text-sm"><p><strong>{formatPrice(amountUntilFreeDelivery)}</strong> away from free local delivery.</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary-foreground/15"><div className="h-full rounded-full bg-[#f3aa88]" style={{ width: `${Math.min(100, (subtotal / 35) * 100)}%` }} /></div></div>
              ) : (
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-primary-foreground/10 p-4 text-sm font-semibold"><CheckCircle2 className="size-4 text-[#f3aa88]" />Free local delivery unlocked.</div>
              )}
              <dl className="mt-6 space-y-4 border-y border-primary-foreground/15 py-6 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-primary-foreground/65">Subtotal</dt><dd className="font-bold">{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-primary-foreground/65">Delivery</dt><dd className="font-bold">{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</dd></div>
                <div className="flex justify-between gap-4 font-display text-2xl"><dt>Total</dt><dd className="font-semibold">{formatPrice(total)}</dd></div>
              </dl>
              <Button onClick={completeOrder} disabled={!delivery} size="lg" variant="secondary" className="mt-6 w-full rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">Complete demo order <ArrowRight /></Button>
              <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-primary-foreground/60"><ShieldCheck className="mt-0.5 size-4 shrink-0" />No payment or personal information is collected. This button only demonstrates the confirmation state.</p>
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl border border-foreground/10 bg-card p-4 text-sm"><Leaf className="mt-0.5 size-5 shrink-0 text-primary" /><p><strong className="block">Packed with less waste.</strong><span className="text-muted-foreground">Paper, reusable crates and right-sized boxes wherever possible.</span></p></div>
          </aside>
        </div>
      </div>
    </section>
  );
};
