import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price) {
  return `${price} JDs`;
}

export function formatDiscount(discount) {
  return `-${discount}%`;
}
