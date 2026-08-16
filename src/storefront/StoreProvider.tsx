import { useEffect, useMemo, useReducer, type ReactNode } from "react";

import { StoreContext, type StoreContextValue } from "./store-context";
import { clampQuantity, computeSubtotal } from "./store-utils";
import type { BasketLine, DeliverySelection } from "./types";

const STORAGE_KEY = "organic-harvest-store-v1";

interface StoreState {
  lines: BasketLine[];
  delivery: DeliverySelection | null;
}

type StoreAction =
  | { type: "ADD_LINE"; line: BasketLine }
  | { type: "SET_QUANTITY"; id: string; quantity: number }
  | { type: "REMOVE_LINE"; id: string }
  | { type: "SET_DELIVERY"; delivery: DeliverySelection }
  | { type: "CLEAR" };

const initialState: StoreState = { lines: [], delivery: null };

const readStoredState = (): StoreState => {
  if (typeof window === "undefined") return initialState;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (!value) return initialState;
    const parsed = JSON.parse(value) as StoreState;
    return Array.isArray(parsed.lines) ? parsed : initialState;
  } catch {
    return initialState;
  }
};

const reducer = (state: StoreState, action: StoreAction): StoreState => {
  switch (action.type) {
    case "ADD_LINE": {
      const existing = state.lines.find((line) => line.id === action.line.id);
      if (!existing) return { ...state, lines: [...state.lines, action.line] };
      return {
        ...state,
        lines: state.lines.map((line) => line.id === action.line.id
          ? { ...line, quantity: clampQuantity(line.quantity + action.line.quantity) }
          : line),
      };
    }
    case "SET_QUANTITY": {
      const quantity = clampQuantity(action.quantity);
      return {
        ...state,
        lines: quantity === 0
          ? state.lines.filter((line) => line.id !== action.id)
          : state.lines.map((line) => line.id === action.id ? { ...line, quantity } : line),
      };
    }
    case "REMOVE_LINE":
      return { ...state, lines: state.lines.filter((line) => line.id !== action.id) };
    case "SET_DELIVERY":
      return { ...state, delivery: action.delivery };
    case "CLEAR":
      return initialState;
    default:
      return state;
  }
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, undefined, readStoredState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<StoreContextValue>(() => ({
    ...state,
    itemCount: state.lines.reduce((count, line) => count + line.quantity, 0),
    subtotal: computeSubtotal(state.lines),
    addProduct: (product) => dispatch({
      type: "ADD_LINE",
      line: {
        id: product.id,
        name: product.name,
        description: product.unit,
        price: product.price,
        quantity: 1,
        image: product.image,
        kind: "product",
      },
    }),
    addLine: (line) => dispatch({ type: "ADD_LINE", line }),
    setQuantity: (id, quantity) => dispatch({ type: "SET_QUANTITY", id, quantity }),
    removeLine: (id) => dispatch({ type: "REMOVE_LINE", id }),
    setDelivery: (delivery) => dispatch({ type: "SET_DELIVERY", delivery }),
    clear: () => dispatch({ type: "CLEAR" }),
  }), [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};
