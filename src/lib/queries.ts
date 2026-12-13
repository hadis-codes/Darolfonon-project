import "server-only";
import type { Prisma, Product, Review } from "@prisma/client";
import { prisma } from "@/lib/db";
import { filterGroupLabels, filterGroupsByType } from "@/lib/constants";
import type {
  FunnelGroup,
  ProductQuery,
  ProductView,
  ReviewView,
} from "@/lib/types";
import { discountPercent } from "@/lib/utils";

export function productToView(product: Product): ProductView {
  return {
    ...product,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  };
}

export function reviewToView(review: Review & { replies: { id: string; authorName: string; role: string; body: string; createdAt: Date }[] }): ReviewView {
  return {
    ...review,
    createdAt: review.createdAt.toISOString(),
    replies: review.replies.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
  };
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({ where: { slug } });
}

function buildWhere(query: ProductQuery): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {};
  if (query.type) where.type = query.type;

  const arrayFields = [
    "grade",
    "field",
    "subject",
    "resourceType",
    "publisher",
    "genre",
    "author",
    "translationType",
    "mood",
    "brand",
    "purpose",
    "tipSize",
    "inkType",
    "paperWeight",
  ] as const;

  for (const field of arrayFields) {
    const values = query[field];
    if (values?.length) where[field] = { in: values };
  }

  if (typeof query.minPrice === "number" || typeof query.maxPrice === "number") {
    where.price = {
      ...(typeof query.minPrice === "number" ? { gte: query.minPrice } : {}),
      ...(typeof query.maxPrice === "number" ? { lte: query.maxPrice } : {}),
    };
  }
  if (query.onSale) where.compareAtPrice = { not: null };
  if (query.inStock) where.stock = { gt: 0 };

  if (query.q?.trim()) {
    const q = query.q.trim();
    where.OR = [
      { name: { contains: q } },
      { subtitle: { contains: q } },
      { description: { contains: q } },
      { author: { contains: q } },
      { publisher: { contains: q } },
      { brand: { contains: q } },
      { genre: { contains: q } },
      { subject: { contains: q } },
      { tags: { contains: q } },
    ];
  }
  return where;
}

function orderBy(sort?: string): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price-asc":
      return { price: "asc" };
    case "price-desc":
      return { price: "desc" };
    case "popular":
      return { soldCount: "desc" };
    case "rating":
      return { rating: "desc" };
    default:
      return { createdAt: "desc" };
  }
}

export async function getFunneledProducts(query: ProductQuery) {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(48, Math.max(1, query.limit ?? 12));
  const where = buildWhere(query);

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: orderBy(query.sort),
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    items: items.map(productToView),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getFacetGroups(type: string): Promise<FunnelGroup[]> {
  const keys = filterGroupsByType[type] ?? filterGroupsByType.all;
  const products = await prisma.product.findMany({
    where: type === "all" ? {} : { type },
    select: {
      grade: true,
      field: true,
      subject: true,
      resourceType: true,
      publisher: true,
      genre: true,
      translationType: true,
      mood: true,
      author: true,
      brand: true,
      purpose: true,
      tipSize: true,
      inkType: true,
      paperWeight: true,
    },
  });

  const groups = keys.map((key) => {
    const counts = new Map<string, number>();
    for (const product of products) {
      const value = product[key as keyof typeof product] as string | null;
      if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    const options = [...counts.entries()]
      .map(([value, count]) => ({ value, label: value, count }))
      .sort((a, b) => b.count - a.count);
    return {
      key,
      label: filterGroupLabels[key]?.label ?? key,
      options,
    };
  });

  return groups
    .filter((g) => g.options.length > 1)
    .sort((a, b) => (filterGroupLabels[a.key]?.order ?? 99) - (filterGroupLabels[b.key]?.order ?? 99));
}

export async function getProductPageData(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      reviews: {
        where: { isApproved: true },
        include: { replies: { orderBy: { createdAt: "asc" } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!product) return null;

  const relatedTypes: Record<string, string[]> = {
    book: ["stationery", "art"],
    educational: ["stationery", "art"],
    stationery: ["stationery", "art"],
    art: ["art", "stationery"],
  };

  const candidates = await prisma.product.findMany({
    where: {
      id: { not: product.id },
      type: { in: relatedTypes[product.type] ?? ["art"] },
    },
    orderBy: [{ soldCount: "desc" }],
    take: 24,
  });

  const parseTags = (value: string | null): string[] => {
    try {
      return JSON.parse(value ?? "[]") as string[];
    } catch {
      return [];
    }
  };
  const ownTags = new Set(parseTags(product.tags));

  const complementTagsByPurpose: Record<string, string[]> = {
    "پلنر و دفتر یادداشت": ["استیکر", "بوکمارک"],
    "ژورنال و یادداشت": ["استیکر", "بوکمارک"],
    "نوشتن روزانه": ["دفتر", "پلنر"],
    "هایلایت و مطالعه": ["بوکمارک", "استیکر"],
  };
  const complementTags = new Set(complementTagsByPurpose[product.purpose ?? ""] ?? []);

  const related = candidates
    .map((item) => {
      const itemTags = parseTags(item.tags);
      const sharedTags = itemTags.filter((tag) => ownTags.has(tag)).length;
      const complementMatches = itemTags.filter((tag) => complementTags.has(tag)).length;
      const score =
        (item.type === product.type ? 4 : 0) +
        sharedTags * 3 +
        complementMatches * 5 +
        Number(item.isFeatured) * 2 +
        item.soldCount / 1000;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item }) => item);

  return {
    product: productToView(product),
    category: product.category,
    reviews: product.reviews.map(reviewToView),
    related: related.map(productToView),
  };
}

export async function getCommunityReviews(limit = 6) {
  const reviews = await prisma.review.findMany({
    where: { isApproved: true, bookTitle: { not: null } },
    include: { replies: { orderBy: { createdAt: "asc" } } },
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: limit,
  });
  return reviews.map(reviewToView);
}

export async function getHomeData() {
  const [products, reviews, counts] = await Promise.all([
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    getCommunityReviews(4),
    prisma.product.groupBy({ by: ["type"], _count: true }),
  ]);

  const deals = [...products]
    .filter((p) => p.compareAtPrice && p.compareAtPrice > p.price)
    .sort((a, b) => discountPercent(b.price, b.compareAtPrice) - discountPercent(a.price, a.compareAtPrice))
    .slice(0, 8);

  const sellerPickSlugs = ["meltat-eshq", "planner-roozane-panter", "zist-jaame-konkur-kheilisabz"];

  return {
    newest: products.slice(0, 16).map(productToView),
    deals: deals.map(productToView),
    bestsellers: [...products]
      .sort((a, b) => b.soldCount - a.soldCount)
      .slice(0, 8)
      .map(productToView),
    educational: products
      .filter((p) => p.type === "educational")
      .sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.soldCount - a.soldCount)
      .slice(0, 4)
      .map(productToView),
    stationery: products
      .filter((p) => p.type === "stationery")
      .sort((a, b) => b.soldCount - a.soldCount)
      .slice(0, 4)
      .map(productToView),
    art: products
      .filter((p) => p.type === "art")
      .sort((a, b) => b.soldCount - a.soldCount)
      .slice(0, 4)
      .map(productToView),
    sellerPicks: sellerPickSlugs
      .map((slug) => products.find((p) => p.slug === slug))
      .filter(Boolean)
      .map((p) => productToView(p!)),
    reviews,
    counts: Object.fromEntries(counts.map((c) => [c.type, c._count])) as Record<string, number>,
    totalProducts: products.length,
  };
}

export async function getSearchProducts(q: string, limit = 8) {
  if (!q.trim()) return [];
  const products = await prisma.product.findMany({
    where: buildWhere({ q }),
    orderBy: [{ soldCount: "desc" }],
    take: limit,
  });
  return products.map(productToView);
}

export async function getWishlistProducts(ids: string[]) {
  if (!ids.length) return [];
  const products = await prisma.product.findMany({ where: { id: { in: ids } } });
  return products.map(productToView);
}
