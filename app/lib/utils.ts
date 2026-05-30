import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateActivityData() {
  const weeks = 20;
  const data = [];
  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const rand = Math.random();
      let count = 0;
      if (rand > 0.6) count = Math.floor(Math.random() * 4) + 1;
      if (rand > 0.85) count = Math.floor(Math.random() * 4) + 4;
      week.push(count);
    }
    data.push(week);
  }
  return data;
}