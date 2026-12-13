import { AdminReviews, type AdminReview } from "@/components/admin/AdminReviews";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { reviewToView } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await requireSession(["admin"]);
  const [reviews, products] = await Promise.all([
    prisma.review.findMany({ include: { replies: { orderBy: { createdAt: "asc" } } }, orderBy: [{ isApproved: "asc" }, { createdAt: "desc" }] }),
    prisma.product.findMany({ select: { id: true, slug: true } }),
  ]);
  const slugById = new Map(products.map((product) => [product.id, product.slug]));
  const enriched: AdminReview[] = reviews.map((review) => ({
    ...reviewToView(review),
    productSlug: review.productId ? slugById.get(review.productId) ?? null : null,
  }));
  return <AdminReviews initialReviews={enriched} />;
}
