import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "AED") {
    return new Intl.NumberFormat("en-AE", {
        style: "currency",
        currency: currency,
    }).format(amount);
}

export function formatPercent(value: number) {
    return new Intl.NumberFormat("en-AE", {
        style: "percent",
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    }).format(value / 100);
}
