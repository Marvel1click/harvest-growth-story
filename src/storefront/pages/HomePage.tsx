import { ArrowRight, BadgeCheck, Leaf, MapPin, PackageCheck, RotateCcw, Sprout, Truck } from "lucide-react";
import { Link } from "react-router-dom";

import deliveryImage from "@/assets/local-delivery.jpg";
import heroImage from "@/assets/storefront-hero.jpg";
import boxesImage from "@/assets/subscription-boxes.jpg";
import { Button } from "@/components/ui/button";

import { products } from "../data";
import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";

const values = [
  { icon: BadgeCheck, title: "Independent growers", copy: "Sourced from small farms that prioritise soil health and flavour." },
  { icon: Truck, title: "Shorter journeys", copy: "Packed close to harvest day and delivered on neighbourhood routes." },
  { icon: RotateCcw, title: "Flexible by design", copy: "Order once or subscribe, then skip and pause whenever you need." },
] as const;

export const HomePage = () => (
  <>
    <section className="px-4 py-6 sm:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto grid min-h-[680px] max-w-[1440px] overflow-hidden rounded-[2rem] border border-foreground/10 bg-secondary shadow-[0_25px_80px_rgba(23,61,42,0.10)] lg:grid-cols-[0.88fr_1.12fr]">
        <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-16 xl:p-20">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tomato">
            <span className="h-px w-8 bg-current" /> Harvested this week
          </p>
          <h1 className="max-w-[720px] font-display text-5xl font-semibold leading-[0.94] tracking-[-0.035em] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
            Real food,
            <span className="block italic text-tomato">grown close.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Seasonal fruit, vegetables and pantry staples from independent British growers—packed with care and delivered to your door.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="rounded-full px-7 text-base">
              <Link to="/shop">Shop the harvest <ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="organic-outline" className="rounded-full border-foreground/20 bg-transparent px-7 text-base">
              <Link to="/boxes">Build a veg box</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-3 border-t border-foreground/15 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-sm font-semibold"><BadgeCheck className="size-4 text-tomato" /> Soil-first farms</div>
            <div className="flex items-center gap-2 text-sm font-semibold"><Truck className="size-4 text-tomato" /> Low-mile delivery</div>
            <div className="flex items-center gap-2 text-sm font-semibold"><RotateCcw className="size-4 text-tomato" /> Skip anytime</div>
          </div>
        </div>
        <div className="relative min-h-[480px] lg:min-h-full">
          <img src={heroImage} alt="A wooden produce box filled with seasonal British vegetables" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-x-6 bottom-6 flex items-center justify-between gap-4 rounded-2xl border border-white/30 bg-background/90 p-4 shadow-xl backdrop-blur-md sm:inset-x-8 sm:bottom-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-tomato">The August edit</p>
              <p className="mt-1 font-display text-xl font-semibold">12 seasonal favourites · £28</p>
            </div>
            <Button asChild size="icon" className="size-11 shrink-0 rounded-full"><Link to="/boxes" aria-label="View the August veg box"><ArrowRight /></Link></Button>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-foreground/10 bg-card">
      <div className="mx-auto grid max-w-[1440px] divide-y divide-foreground/10 px-4 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-12">
        {values.map(({ icon: Icon, title, copy }) => (
          <div key={title} className="flex gap-4 px-2 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Icon className="size-5" /></span>
            <div><h2 className="font-display text-xl font-semibold">{title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p></div>
          </div>
        ))}
      </div>
    </section>

    <section id="seasonal" className="px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          eyebrow="From the fields"
          title="This week’s brightest picks."
          copy="The harvest changes often. These are the ingredients our growers are especially proud of right now."
          action={<Button asChild variant="organic-outline" className="w-fit rounded-full"><Link to="/shop">Browse everything <ArrowRight /></Link></Button>}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>

    <section id="boxes" className="bg-primary px-4 py-20 text-primary-foreground sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="overflow-hidden rounded-[2rem]"><img src={boxesImage} alt="Three sizes of seasonal vegetable boxes on a farm packing table" className="aspect-[4/3] h-full w-full object-cover" /></div>
        <div className="lg:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3aa88]">A better weekly ritual</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl">Your veg box, your rhythm.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/72">Choose a size, tell us what you love, then let the fields decide the details. Every box is slightly different and always in season.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Weekly or fortnightly", "Skip with one tap", "Grower-first selection", "Plastic-light packing"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-semibold"><PackageCheck className="size-4 text-[#f3aa88]" />{item}</div>
            ))}
          </div>
          <Button asChild size="lg" variant="secondary" className="mt-9 rounded-full bg-primary-foreground px-7 text-primary hover:bg-primary-foreground/90">
            <Link to="/boxes">Create your box <ArrowRight /></Link>
          </Button>
        </div>
      </div>
    </section>

    <section id="growers" className="px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">Meet the growers</p>
          <h2 className="mt-4 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em]">Good food starts with good ground.</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">We work with independent farms that build soil health, grow for flavour and harvest for the week ahead—not for a distant warehouse shelf.</p>
          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-secondary p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background text-primary"><Leaf className="size-5" /></span>
            <p className="text-sm leading-6"><strong className="block font-display text-lg">Season-led, never identical.</strong>The small variations are part of what makes each delivery special.</p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-secondary p-8 sm:p-12">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-card p-6"><Sprout className="size-7 text-primary" /><h3 className="mt-8 font-display text-2xl font-semibold">Soil before yield</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">Rotations, cover crops and gentler cultivation keep the ground living.</p></div>
            <div className="rounded-2xl bg-tomato p-6 text-white sm:translate-y-8"><MapPin className="size-7" /><h3 className="mt-8 font-display text-2xl font-semibold">Close enough to know</h3><p className="mt-3 text-sm leading-6 text-white/75">Shorter routes mean fresher produce and relationships that stay personal.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="delivery" className="border-t border-foreground/10 bg-card px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-tomato">From crate to doorstep</p>
          <h2 className="mt-4 max-w-xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.03em]">A quieter kind of delivery day.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Choose a local route, get a useful delivery window and receive produce packed to protect it—not hide it.</p>
          <Button asChild size="lg" className="mt-8 rounded-full px-7"><Link to="/delivery">Check your postcode <ArrowRight /></Link></Button>
        </div>
        <div className="order-1 overflow-hidden rounded-[2rem] lg:order-2"><img src={deliveryImage} alt="A fresh produce crate being delivered at a British front door" className="aspect-[4/3] h-full w-full object-cover" /></div>
      </div>
    </section>
  </>
);
