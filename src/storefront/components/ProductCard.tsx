import { Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useStore } from "../useStore";
import { formatPrice } from "../store-utils";
import type { Product } from "../types";

export const ProductCard = ({ product }: { product: Product }) => {
  const { addProduct } = useStore();

  const handleAdd = () => {
    addProduct(product);
    toast.success(`${product.name} added to your basket`);
  };

  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-foreground/10 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-background/92 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-primary shadow-sm backdrop-blur">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground">{product.category} · {product.unit}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{product.name}</h3>
          </div>
          <p className="font-bold text-primary">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-3 min-h-12 text-sm leading-6 text-muted-foreground">{product.description}</p>
        <Button onClick={handleAdd} className="mt-5 w-full rounded-full" data-testid={`add-${product.id}`}>
          <Plus aria-hidden="true" /> Add to basket
        </Button>
      </div>
    </article>
  );
};
