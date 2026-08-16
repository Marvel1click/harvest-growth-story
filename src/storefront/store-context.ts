import { createContext } from "react";

import type { BasketLine, DeliverySelection, Product } from "./types";

export interface StoreContextValue {
  lines: BasketLine[];
  delivery: DeliverySelection | null;
  itemCount: number;
  subtotal: number;
  addProduct: (product: Product) => void;
  addLine: (line: BasketLine) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeLine: (id: string) => void;
  setDelivery: (delivery: DeliverySelection) => void;
  clear: () => void;
}

export const StoreContext = createContext<StoreContextValue | null>(null);
