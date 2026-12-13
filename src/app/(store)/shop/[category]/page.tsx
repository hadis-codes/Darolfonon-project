import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/shop/ShopView";
import { categoryByType, shopTypeBySlug } from "@/lib/constants";

export const dynamic = "force-dynamic";

const titles: Record<string, { title: string; description: string }> = {
  educational: {
    title: "کتاب‌های کمک‌درسی | از دبستان تا کنکور",
    description: "خرید منابع کمک‌درسی طبقه‌بندی‌شده براساس پایه، رشته، درس و نوع منبع؛ مناسب نظام آموزشی ایران.",
  },
  books: {
    title: "کتاب غیردرسی | رمان، روان‌شناسی، تاریخ و فلسفه",
    description: "کتاب‌های غیردرسی منتخب دارالفنون با فیلتر ژانر، نویسنده، ناشر و حال‌وهوای کتاب.",
  },
  stationery: {
    title: "لوازم‌التحریر | دفتر، خودکار و ابزار مطالعه",
    description: "خرید لوازم‌التحریر با فیلتر برند، کاربرد، نوع جوهر، ضخامت نوک و گرماژ کاغذ.",
  },
  art: {
    title: "لوازم هنری | آبرنگ، گواش، بوم و قلم‌مو",
    description: "لوازم هنری حرفه‌ای برای طراحی، نقاشی و خلق اثر؛ از برندهای معتبر داخلی و خارجی.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const meta = titles[category];
  return meta ? { title: meta.title, description: meta.description } : {};
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { category } = await params;
  const type = shopTypeBySlug[category];
  if (!type) notFound();
  const sp = await searchParams;
  const cat = categoryByType[type];

  return <ShopView type={type} basePath={`/shop/${category}`} searchParams={{ ...sp, ...(cat ? {} : {}) }} />;
}
