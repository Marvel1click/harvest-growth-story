import boxesImage from "@/assets/subscription-boxes.jpg";

import { boxOptions } from "./data";
import type { BasketLine, BoxConfiguration } from "./types";

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);

export const clampQuantity = (quantity: number) => Math.min(12, Math.max(0, Math.round(quantity)));

export const computeSubtotal = (lines: BasketLine[]) =>
  Number(lines.reduce((total, line) => total + line.price * line.quantity, 0).toFixed(2));

export const getDeliveryFee = (subtotal: number) => (subtotal === 0 || subtotal >= 35 ? 0 : 4.5);

export const isValidUkPostcode = (value: string) =>
  /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(value.trim());

export const normalisePostcode = (value: string) => {
  const compact = value.toUpperCase().replace(/\s/g, "");
  return compact.length > 3 ? `${compact.slice(0, -3)} ${compact.slice(-3)}` : compact;
};

export const buildBoxLine = (configuration: BoxConfiguration): BasketLine => {
  const option = boxOptions[configuration.size];
  const preferenceLabel = configuration.preferences.length
    ? configuration.preferences.join(", ")
    : "Grower's seasonal choice";

  return {
    id: `box-${configuration.size}-${configuration.frequency}-${configuration.preferences.slice().sort().join("-") || "grower-choice"}`,
    name: option.name,
    description: `${configuration.frequency === "weekly" ? "Every week" : "Every fortnight"} · ${preferenceLabel}`,
    price: option.price,
    quantity: 1,
    image: boxesImage,
    kind: "box",
  };
};
