import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { reviewToView } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId") ?? undefined;
  const featured = searchParams.get("featured") === "1";
  const limit = Math.min(30, Math.max(1, Number(searchParams.get("limit") ?? 12) || 12));

  const reviews = await prisma.review.findMany({
    where: {
      isApproved: true,
      ...(productId ? { productId } : {}),
      ...(featured ? { isFeatured: true } : {}),
    },
    include: { replies: { orderBy: { createdAt: "asc" } } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: limit,
  });

  return NextResponse.json({ reviews: reviews.map(reviewToView) });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      productId?: string | null;
      authorName?: string;
      body?: string;
      rating?: number;
      bookTitle?: string | null;
      bookPublisher?: string | null;
      summary?: string | null;
    };

    const authorName = body.authorName?.trim() ?? "";
    const text = body.body?.trim() ?? "";
    const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating) || 5)));
    const productId = body.productId?.trim() || null;
    const bookTitle = body.bookTitle?.trim() || null;

    if (authorName.length < 2) {
      return NextResponse.json({ error: "نام باید حداقل ۲ حرف باشد" }, { status: 400 });
    }
    if (text.length < 8) {
      return NextResponse.json({ error: "متن نظر باید حداقل ۸ حرف باشد" }, { status: 400 });
    }
    if (!productId && !bookTitle) {
      return NextResponse.json({ error: "نام کتاب یا محصول را مشخص کن" }, { status: 400 });
    }

    let product = null;
    if (productId) {
      product = await prisma.product.findUnique({ where: { id: productId } });
      if (!product) return NextResponse.json({ error: "محصول پیدا نشد" }, { status: 404 });
    }

    const review = await prisma.review.create({
      data: {
        productId,
        authorName,
        body: text,
        rating,
        bookTitle,
        bookPublisher: body.bookPublisher?.trim() || null,
        summary: body.summary?.trim() || null,
        isApproved: true,
      },
      include: { replies: true },
    });

    if (product) {
      const nextCount = product.reviewCount + 1;
      const nextRating = Number(((product.rating * product.reviewCount + rating) / nextCount).toFixed(1));
      await prisma.product.update({
        where: { id: product.id },
        data: { reviewCount: nextCount, rating: nextRating },
      });
    }

    return NextResponse.json({ review: reviewToView(review) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "ثبت نظر انجام نشد" }, { status: 500 });
  }
}
