export type ProductCategory = "Vegetables" | "Fruit" | "Bakery" | "Pantry";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: ProductCategory;
  image: string;
  badge?: string;
}

export type BoxSize = "small" | "seasonal" | "family";
export type BoxFrequency = "weekly" | "fortnightly";

export interface BoxConfiguration {
  size: BoxSize;
  frequency: BoxFrequency;
  preferences: string[];
}

export interface BasketLine {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  kind: "product" | "box";
}

export interface DeliverySelection {
  postcode: string;
  slotId: string;
  label: string;
  detail: string;
}

export interface DeliverySlot {
  id: string;
  label: string;
  detail: string;
  availability: string;
}
