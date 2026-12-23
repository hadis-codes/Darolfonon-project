import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const faNumberFormatter = new Intl.NumberFormat("fa-IR");
const faPriceFormatter = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

export function formatNumber(value: number | string | null | undefined): string {
  if (value === null || value === undefined) return "۰";
  const num = typeof value === "string" ? Number(value) : value;
  return isNaN(num) ? "۰" : faNumberFormatter.format(num);
}

export function formatPrice(value: number): string {
  return faPriceFormatter.format(value);
}

export function formatPriceWithUnit(value: number): string {
  return `${faPriceFormatter.format(value)}\u00A0تومان`;
}

export function discountPercent(price: number, compareAtPrice?: number | null): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  const percent = Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  return percent > 0 ? percent : 0;
}

export function formatDate(value: string | Date, withTime = false): string {
  try {
    const date = typeof value === "string" ? new Date(value) : value;
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    }).format(date);
  } catch {
    return "";
  }
}

export function parseTags(tags: string | null | undefined): string[] {
  if (!tags) return [];
  try {
    const parsed = JSON.parse(tags);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export function generateOrderCode(): string {
  const stamp = Date.now().toString(36).slice(-5).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `DF-${stamp}${rand}`;
}

export const FREE_SHIPPING_THRESHOLD = 1_500_000;

export const shippingMethods = [
  { id: "post", title: "پست پیشتاز سراسری", desc: "تحویل ۲ الی ۴ روز کاری", cost: 58000 },
  { id: "courier", title: "پیک اختصاصی تهران", desc: "تحویل عصرگاهی در همان روز", cost: 89000 },
  { id: "pickup", title: "تحویل حضوری در دارالفنون", desc: "انقلاب، روبه‌روی دانشگاه تهران", cost: 0 },
] as const;

export const orderStatusMap: Record<string, { label: string; tone: string; step: number }> = {
  pending: { label: "در انتظار پرداخت", tone: "bg-amber-50 text-amber-800 border-amber-200", step: 0 },
  paid: { label: "پرداخت موفق", tone: "bg-emerald-50 text-emerald-800 border-emerald-200", step: 1 },
  processing: { label: "آماده‌سازی سفارش", tone: "bg-sky-50 text-sky-800 border-sky-200", step: 2 },
  shipped: { label: "تحویل مرسوله به پست", tone: "bg-indigo-50 text-indigo-800 border-indigo-200", step: 3 },
  delivered: { label: "تحویل داده شده", tone: "bg-teal-50 text-teal-800 border-teal-200", step: 4 },
  canceled: { label: "سفارش لغو شده", tone: "bg-rose-50 text-rose-800 border-rose-200", step: -1 },
};

export const paymentStatusMap: Record<string, string> = {
  unpaid: "در انتظار پرداخت",
  paid: "پرداخت موفق",
  failed: "تراکنش ناموفق",
  refunded: "مبلغ استرداد شده",
};

export const roleMap: Record<string, string> = {
  admin: "مدیر ارشد فروشگاه",
  accountant: "حسابدار مالی",
};

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function getToneStyles(tone?: string | null): {
  bg: string;
  badge: string;
  accent: string;
  border: string;
} {
  switch (tone) {
    case "jade":
    case "emerald":
      return {
        bg: "bg-[#edf4f0] dark:bg-[#102a21]",
        badge: "bg-emerald-700 text-white",
        accent: "text-emerald-800 dark:text-emerald-300",
        border: "border-emerald-200 dark:border-emerald-900/40",
      };
    case "navy":
    case "sky":
      return {
        bg: "bg-[#edf3f8] dark:bg-[#132332]",
        badge: "bg-[#1b3a5a] text-white",
        accent: "text-sky-900 dark:text-sky-300",
        border: "border-sky-200 dark:border-sky-900/40",
      };
    case "gold":
    case "amber":
      return {
        bg: "bg-[#faf4e9] dark:bg-[#2c2214]",
        badge: "bg-[#8c651e] text-white",
        accent: "text-amber-900 dark:text-amber-300",
        border: "border-amber-200 dark:border-amber-900/40",
      };
    case "rose":
      return {
        bg: "bg-[#f9eef1] dark:bg-[#2c1720]",
        badge: "bg-[#8a2f4a] text-white",
        accent: "text-rose-900 dark:text-rose-300",
        border: "border-rose-200 dark:border-rose-900/40",
      };
    default:
      return {
        bg: "bg-[#f4efe8] dark:bg-[#232a26]",
        badge: "bg-[#2b3531] text-white",
        accent: "text-[#2b3531] dark:text-[#d3ded8]",
        border: "border-[#e5dfd5] dark:border-[#35433d]",
      };
  }
}