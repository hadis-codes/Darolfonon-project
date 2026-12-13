import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const faNumber = new Intl.NumberFormat("fa-IR");
const faPrice = new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 });

export function formatNumber(value: number) {
  return faNumber.format(value);
}

export function formatPrice(value: number) {
  return faPrice.format(value);
}

export function formatPriceWithUnit(value: number) {
  return `${faPrice.format(value)} تومان`;
}

export function discountPercent(price: number, compareAtPrice?: number | null) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

export function formatDate(value: string | Date, withTime = false) {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(date);
}

export function parseTags(tags: string): string[] {
  try {
    const parsed = JSON.parse(tags);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function generateOrderCode() {
  const stamp = Date.now().toString(36).slice(-5).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `DF-${stamp}${rand}`;
}

export const FREE_SHIPPING_THRESHOLD = 1_500_000;

export const shippingMethods = [
  { id: "post", title: "پست پیشتاز", desc: "۲ تا ۴ روز کاری", cost: 65000 },
  { id: "courier", title: "پیک موتوری", desc: "تحویل همان روز در تهران", cost: 95000 },
  { id: "pickup", title: "تحویل حضوری", desc: "از فروشگاه دارالفنون", cost: 0 },
] as const;

export const orderStatusMap: Record<string, { label: string; color: string; step: number }> = {
  pending: { label: "در انتظار پرداخت", color: "amber", step: 0 },
  paid: { label: "پرداخت‌شده", color: "emerald", step: 1 },
  processing: { label: "در حال آماده‌سازی", color: "sky", step: 2 },
  shipped: { label: "ارسال‌شده", color: "violet", step: 3 },
  delivered: { label: "تحویل‌شده", color: "emerald", step: 4 },
  canceled: { label: "لغو‌شده", color: "rose", step: -1 },
};

export const paymentStatusMap: Record<string, string> = {
  unpaid: "پرداخت‌نشده",
  paid: "پرداخت موفق",
  failed: "ناموفق",
  refunded: "بازگشت وجه",
};

export const roleMap: Record<string, string> = {
  admin: "مدیر فروشگاه",
  accountant: "حسابدار",
};

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
