import applesImage from "@/assets/product-apples.jpg";
import carrotsImage from "@/assets/product-carrots.jpg";
import tomatoesImage from "@/assets/product-tomatoes.jpg";
import heroImage from "@/assets/storefront-hero.jpg";
import boxesImage from "@/assets/subscription-boxes.jpg";

import type { BoxSize, DeliverySlot, Product } from "./types";

export const products: Product[] = [
  {
    id: "heritage-tomatoes",
    name: "Heritage tomatoes",
    description: "A colourful, deeply flavoured mix picked at peak ripeness.",
    price: 4.25,
    unit: "500g punnet",
    category: "Vegetables",
    image: tomatoesImage,
    badge: "Picked this week",
  },
  {
    id: "rainbow-carrots",
    name: "Rainbow carrots",
    description: "Sweet, earthy roots with their leafy tops still attached.",
    price: 2.8,
    unit: "bunch",
    category: "Vegetables",
    image: carrotsImage,
    badge: "Soil grown",
  },
  {
    id: "orchard-apples",
    name: "Orchard apples",
    description: "Crisp British apples with a bright, gently tart finish.",
    price: 3.6,
    unit: "six apples",
    category: "Fruit",
    image: applesImage,
    badge: "New season",
  },
  {
    id: "seasonal-greens",
    name: "Seasonal greens",
    description: "A generous mix of chard, kale and tender leaves.",
    price: 3.4,
    unit: "400g bundle",
    category: "Vegetables",
    image: heroImage,
  },
  {
    id: "farmhouse-sourdough",
    name: "Farmhouse sourdough",
    description: "Slow-fermented loaf from our neighbourhood bakery.",
    price: 4.75,
    unit: "800g loaf",
    category: "Bakery",
    image: boxesImage,
    badge: "Baked today",
  },
  {
    id: "early-potatoes",
    name: "Early potatoes",
    description: "Creamy little potatoes, perfect simply boiled with herbs.",
    price: 3.15,
    unit: "1kg bag",
    category: "Pantry",
    image: heroImage,
  },
];

export const boxOptions: Record<BoxSize, { name: string; price: number; serves: string; description: string }> = {
  small: {
    name: "Small harvest box",
    price: 18,
    serves: "1–2 people",
    description: "Seven fresh staples for smaller households and simple weekday cooking.",
  },
  seasonal: {
    name: "Seasonal harvest box",
    price: 28,
    serves: "2–3 people",
    description: "Twelve field-fresh favourites, balanced for a week of colourful meals.",
  },
  family: {
    name: "Family harvest box",
    price: 38,
    serves: "4–5 people",
    description: "A generous mix of fruit, vegetables and kitchen staples for busy families.",
  },
};

export const deliverySlots: DeliverySlot[] = [
  { id: "wed-evening", label: "Wednesday", detail: "5:00–8:00 pm", availability: "Most popular" },
  { id: "thu-daytime", label: "Thursday", detail: "10:00 am–2:00 pm", availability: "Good availability" },
  { id: "sat-morning", label: "Saturday", detail: "8:00 am–12:00 pm", availability: "A few spaces" },
];
