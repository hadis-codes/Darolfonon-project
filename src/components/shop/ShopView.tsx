import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  LibraryBig,
  Palette,
  PencilRuler,
  SearchX,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { ProductGrid } from "@/components/product/ProductCard";
import { FunnelPanel, SortSelect } from "@/components/shop/FilterPanel";
import { categoryByType, categories } from "@/lib/constants";
import { getFacetGroups, getFunneledProducts } from "@/lib/queries";
import type { ProductQuery } from "@/lib/types";
import { cn, formatNumber, formatPrice } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

const typeIcons = { educational: Bookmark, book: LibraryBig, stationery: PencilRuler, art: Palette, all: Sparkles };
const heroGradients: Record<string, string> = {
  educational: "from-[#082f25] via-[#0d4638] to-[#1e6f57]",
  book: "from-[#0e2233] via-[#1b3a5a] to-[#315d82]",
  stationery: "from-[#3f3219] via-[#6f5625] to-[#a8833e]",
  art: "from-[#2b1420] via-[#56263a] to-[#8e3e58]",
  all: "from-[#082d24] via-[#0e4a3a] to-[#1c6b54]",
};

function one(sp: SearchParams, key: string) {
  const value = sp[key];
  return Array.isArray(value) ? value[0] : value;
}
function many(sp: SearchParams, key: string) {
  const raw = one(sp, key);
  return raw ? raw.split(",").filter(Boolean) : undefined;
}

const arrayKeys = [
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

export async function ShopView({
  type,
  basePath,
  searchParams,
}: {
  type: string;
  basePath: string;
  searchParams: SearchParams;
}) {
  const query: ProductQuery = {
    type: type === "all" ? undefined : type,
    q: one(searchParams, "q"),
    sort: one(searchParams, "sort") ?? "newest",
    page: Number(one(searchParams, "page") ?? 1) || 1,
    limit: 12,
    minPrice: one(searchParams, "minPrice") ? Number(one(searchParams, "minPrice")) : undefined,
    maxPrice: one(searchParams, "maxPrice") ? Number(one(searchParams, "maxPrice")) : undefined,
    onSale: one(searchParams, "onSale") === "1",
    inStock: one(searchParams, "inStock") === "1",
  };
  for (const key of arrayKeys) {
    const values = many(searchParams, key);
    if (values) query[key] = values;
  }

  const [result, groups, topSellers] = await Promise.all([
    getFunneledProducts(query),
    getFacetGroups(type),
    getFunneledProducts({ type: type === "all" ? undefined : type, sort: "popular", limit: 3 }),
  ]);

  const category = type === "all" ? null : categoryByType[type];
  const Icon = typeIcons[type as keyof typeof typeIcons] ?? Sparkles;
  const title = query.q
    ? `نتایج جستجو برای «${query.q}»`
    : category?.title ?? "همه‌ی انتخاب‌های دارالفنون";
  const description = query.q
    ? "در میان کتاب‌های کمک‌درسی، کتاب غیردرسی، لوازم‌التحریر و لوازم هنری گشتیم؛ نتیجه‌ها را با فیلترهای دقیق مرتب کن."
    : category?.description ??
    "کتاب، لوازم‌التحریر و لوازم هنری؛ همه در یک قفسه. با فیلترهای دقیق، سریع‌تر به انتخاب درست برس.";
  const gradient = heroGradients[type] ?? heroGradients.all;

  const quickGroupKey =
    type === "educational" ? "field" : type === "book" ? "genre" : type === "stationery" || type === "art" ? "brand" : null;
  const quickGroup = quickGroupKey ? groups.find((group) => group.key === quickGroupKey) : null;

  const pageNumbers = Array.from({ length: result.pages }, (_, i) => i + 1).filter(
    (page) => page === 1 || page === result.pages || Math.abs(page - result.page) <= 1
  );

  return (
    <div>
      <section className={cn("relative overflow-hidden bg-gradient-to-br text-white", gradient)}>
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-25" />
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 left-[12%] h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute right-[38%] top-[20%] h-2 w-2 rounded-full bg-[#dfbd70] shadow-[0_0_20px_#dfbd70]" />
          <div className="absolute bottom-[22%] right-[10%] h-1.5 w-1.5 rounded-full bg-[#dfbd70]/70" />
        </div>
        <div className="container-page relative py-6 sm:py-10">
          <nav className="flex items-center gap-1.5 text-[8.5px] text-white/45">
            <Link href="/" className="transition-colors hover:text-white">خانه</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href="/shop" className="transition-colors hover:text-white">فروشگاه</Link>
            {category ? (
              <>
                <ChevronLeft className="h-3 w-3" />
                <span className="text-white/80">{category.shortTitle}</span>
              </>
            ) : null}
          </nav>

          <div className="mt-4 grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[8.5px] font-bold text-white/80 backdrop-blur">
                <Icon className="h-3 w-3 text-[#dfbd70]" />
                {category?.subtitle ?? "کتاب · تحریر · هنر"}
              </span>
              <h1 className="mt-3 font-display text-[2.4rem] leading-tight sm:text-[3.4rem]">{title}</h1>
              <p className="mt-2 max-w-xl text-pretty text-[10.5px] leading-6 text-white/60 sm:text-[11.5px]">{description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[8.5px] text-white/55">
                <span className="rounded-full bg-white/10 px-2.5 py-1">{formatNumber(result.total)} محصول</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1">فیلتر چندبعدی</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1">ارسال سریع</span>
                <span className="flex items-center gap-1 rounded-full bg-[#dfbd70]/20 px-2.5 py-1 text-[#f0d795]">
                  <Star className="h-2.5 w-2.5 fill-current" /> کیفیت تضمینی
                </span>
              </div>
            </div>

            <div className="relative hidden h-[170px] w-[250px] sm:block">
              {topSellers.items.slice(0, 2).map((product, index) => (
                <div
                  key={product.id}
                  className={cn(
                    "absolute h-[155px] w-[112px] overflow-hidden rounded-lg shadow-2xl",
                    index === 0 ? "left-[8%] top-[4%] -rotate-6" : "right-[8%] top-[12%] rotate-6"
                  )}
                >
                  <ProductArt product={product} />
                </div>
              ))}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/10 px-3 py-1.5 text-[8px] text-white/70 backdrop-blur">
                انتخاب‌های محبوب این بخش
              </span>
            </div>
          </div>

          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto border-t border-white/10 pt-4">
            <Link href="/shop" className={cn("shrink-0 rounded-full border px-3 py-1.5 text-[9px] font-semibold transition-colors", type === "all" ? "border-white bg-white text-[#10221d]" : "border-white/15 text-white/60 hover:border-white/40 hover:text-white")}>
              همه
            </Link>
            {categories.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1.5 text-[9px] font-semibold transition-colors",
                  item.slug === type ? "border-white bg-white text-[#10221d]" : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                )}
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page py-6 sm:py-8">
        {quickGroup && quickGroup.options.length > 1 ? (
          <div className="no-scrollbar mb-4 flex items-center gap-2 overflow-x-auto">
            <span className="shrink-0 text-[9px] font-bold text-[var(--muted)]">{quickGroup.label}:</span>
            <Link
              href={facetHref(searchParams, basePath, quickGroup.key, null)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-[9px] font-semibold transition-all",
                !(many(searchParams, quickGroup.key) ?? []).length
                  ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--gold)]"
              )}
            >
              همه
            </Link>
            {quickGroup.options.slice(0, 10).map((option) => {
              const active = (many(searchParams, quickGroup.key) ?? []).includes(option.value);
              return (
                <Link
                  key={option.value}
                  href={facetHref(searchParams, basePath, quickGroup.key, option.value)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1.5 text-[9px] font-semibold transition-all",
                    active ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--gold)]"
                  )}
                >
                  {option.label}
                </Link>
              );
            })}
          </div>
        ) : null}

        <div className="surface mb-5 overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5">
            <span className="flex items-center gap-1.5 text-[10px] font-extrabold">
              <TrendingUp className="h-3.5 w-3.5 text-[var(--gold)]" /> پرفروش‌ترین‌های این بخش
            </span>
            <span className="text-[8px] text-[var(--muted)]">انتخاب خریداران</span>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto p-3 sm:grid sm:grid-cols-3">
            {topSellers.items.map((product, index) => (
              <Link key={product.id} href={`/product/${product.slug}`} className="group flex min-w-[220px] items-center gap-2.5 rounded-xl bg-[var(--surface-soft)] p-2 sm:min-w-0">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] font-display text-xs text-[#7b5a20] dark:text-[#e8c97d]">
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                <div className="h-12 w-9 shrink-0 overflow-hidden rounded">
                  <ProductArt product={product} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-[9.5px] font-bold group-hover:text-[var(--jade)]">{product.name}</p>
                  <p className="mt-0.5 text-[8px] text-[var(--muted)]">{product.soldCount.toLocaleString("fa-IR")} فروش</p>
                </div>
                <span className="hidden text-[9px] font-extrabold text-[var(--ink-soft)] lg:block">{formatPrice(product.price)}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
          <Suspense fallback={<div className="h-20 rounded-2xl skeleton" />}>
            <FunnelPanel groups={groups} />
          </Suspense>

          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-extrabold text-[var(--ink)]">
                  {query.q ? `نتایج برای «${query.q}»` : title}
                </p>
                <p className="mt-0.5 text-[8.5px] text-[var(--muted)]">
                  {formatNumber(result.total)} محصول · صفحه {formatNumber(result.page)} از {formatNumber(result.pages)}
                </p>
              </div>
              <Suspense fallback={null}>
                <SortSelect />
              </Suspense>
            </div>

            {result.items.length ? (
              <ProductGrid products={result.items} />
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-5 py-16 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--bg-soft)] text-[var(--muted)]">
                  <SearchX className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-2xl">با این فیلترها چیزی پیدا نشد</h3>
                <p className="mt-2 max-w-sm text-[10px] leading-6 text-[var(--muted)]">یکی از فیلترها را بردار یا عبارت دیگری جستجو کن؛ حتماً یک انتخاب خوب منتظرت است.</p>
                <Link href={basePath} className="btn btn-primary mt-4 !py-2.5 !text-[10px]">
                  پاک‌کردن فیلترها <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
            )}

            {result.pages > 1 ? (
              <div className="mt-7 flex items-center justify-center gap-1.5">
                {result.page > 1 ? (
                  <Link
                    href={pageHref(searchParams, basePath, result.page - 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] transition-colors hover:border-[var(--gold)]"
                    aria-label="صفحه قبل"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
                {pageNumbers.map((page, index) => (
                  <span key={page} className="flex items-center gap-1.5">
                    {index > 0 && page - pageNumbers[index - 1] > 1 ? <span className="px-1 text-[10px] text-[var(--muted)]">…</span> : null}
                    <Link
                      href={pageHref(searchParams, basePath, page)}
                      className={cn(
                        "grid h-8 min-w-8 place-items-center rounded-full border px-2 text-[10px] font-bold transition-colors",
                        page === result.page ? "border-[#0d3f32] bg-[#0d3f32] text-white dark:border-[#d3ad5a] dark:bg-[#d3ad5a] dark:text-[#10221d]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--gold)]"
                      )}
                    >
                      {page.toLocaleString("fa-IR")}
                    </Link>
                  </span>
                ))}
                {result.page < result.pages ? (
                  <Link
                    href={pageHref(searchParams, basePath, result.page + 1)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] transition-colors hover:border-[var(--gold)]"
                    aria-label="صفحه بعد"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function facetHref(sp: SearchParams, basePath: string, key: string, value: string | null) {
  const params = new URLSearchParams();
  for (const [name, raw] of Object.entries(sp)) {
    if (!raw || name === "page") continue;
    const joined = Array.isArray(raw) ? raw.join(",") : raw;
    if (joined) params.set(name, joined);
  }
  const values = new Set((params.get(key) ?? "").split(",").filter(Boolean));
  if (value === null) values.clear();
  else if (values.has(value)) values.delete(value);
  else values.add(value);
  if (values.size) params.set(key, [...values].join(","));
  else params.delete(key);
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

function pageHref(sp: SearchParams, basePath: string, page: number) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(sp)) {
    if (!value || key === "page") continue;
    params.set(key, Array.isArray(value) ? value[0] : value);
  }
  params.set("page", String(page));
  return `${basePath}?${params.toString()}`;
}
