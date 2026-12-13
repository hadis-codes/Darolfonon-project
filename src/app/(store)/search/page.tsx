import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const q = Array.isArray(sp.q) ? sp.q[0] : sp.q;
  return {
    title: q ? `جستجو برای ${q}` : "جستجو در دارالفنون",
    description: "جستجوی سریع میان کتاب‌های کمک‌درسی، کتاب غیردرسی، لوازم‌التحریر و لوازم هنری دارالفنون.",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  return <ShopView type="all" basePath="/search" searchParams={sp} />;
}
