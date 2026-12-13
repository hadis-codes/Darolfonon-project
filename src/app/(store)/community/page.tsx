import type { Metadata } from "next";
import { CommunityView } from "@/components/community/CommunityView";
import { prisma } from "@/lib/db";
import { getCommunityReviews } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "باشگاه کتاب‌خوان‌ها",
  description: "دیوار تجربه‌های خواندن اعضای باشگاه کتاب‌خوان‌های دارالفنون؛ نقد کتاب، پیشنهاد و پاسخ فروشنده.",
};

export default async function CommunityPage() {
  const [reviews, aggregate, titles] = await Promise.all([
    getCommunityReviews(24),
    prisma.review.aggregate({ where: { isApproved: true }, _count: true, _avg: { rating: true } }),
    prisma.review.findMany({ where: { isApproved: true, bookTitle: { not: null } }, distinct: ["bookTitle"], select: { bookTitle: true } }),
  ]);

  return (
    <CommunityView
      initialReviews={reviews}
      stats={{
        members: 2400 + aggregate._count,
        reviews: aggregate._count,
        average: Number((aggregate._avg.rating ?? 0).toFixed(1)),
        books: titles.length,
      }}
    />
  );
}
