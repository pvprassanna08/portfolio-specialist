import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes and handles conditional classes cleanly.
 * This is a standard utility used in high-end UI libraries like Shadcn/UI.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}