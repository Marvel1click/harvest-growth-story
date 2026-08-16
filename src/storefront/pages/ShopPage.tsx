import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import { ProductCard } from "../components/ProductCard";
import { SectionHeading } from "../components/SectionHeading";
import { products } from "../data";
import type { ProductCategory } from "../types";

const filters: Array<"All" | ProductCategory> = ["All", "Vegetables", "Fruit", "Bakery", "Pantry"];

export const ShopPage = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const filtered = useMemo(
    () => activeFilter === "All" ? products : products.filter((product) => product.category === activeFilter),
    [activeFilter]
  );

  return (
    <section className="px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading eyebrow="The farm shop" title="Eat with the season." copy="Fresh produce, slow-made staples and a few everyday essentials—chosen for flavour, not shelf life." />
        <div className="mt-9 flex gap-2 overflow-x-auto pb-3" role="group" aria-label="Filter products by category">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-bold transition-colors",
                activeFilter === filter ? "border-primary bg-primary text-primary-foreground" : "border-foreground/15 bg-card hover:border-primary/40"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? "item" : "items"}</p>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
};
