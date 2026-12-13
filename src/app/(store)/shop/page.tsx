import type { Metadata } from "next";
import { ShopView } from "@/components/shop/ShopView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "فروشگاه | کتاب، تحریر و هنر",
  description: "همه‌ی محصولات دارالفنون؛ کتاب کمک‌درسی و غیردرسی، لوازم‌التحریر و لوازم هنری با فیلترهای دقیق.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  return <ShopView type="all" basePath="/shop" searchParams={sp} />;
}
