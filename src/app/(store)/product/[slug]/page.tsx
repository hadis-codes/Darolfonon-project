import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronLeft, Layers, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { ProductPurchase, ProductTabs } from "@/components/product/ProductDetails";
import { ProductGrid } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductPageData } from "@/lib/queries";
import { getProductSpecs, getPrimaryMeta } from "@/lib/product-specs";
import { categoryByType } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProductPageData(slug);
  if (!data) return { title: "محصول پیدا نشد" };
  return {
    title: data.product.name,
    description: data.product.description?.slice(0, 160),
    openGraph: { title: data.product.name, description: data.product.subtitle ?? undefined },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getProductPageData(slug);
  if (!data) notFound();
  const { product, reviews, related } = data;
  const category = categoryByType[product.type];
  const specs = getProductSpecs(product);

  return (
    <div className="pb-20 lg:pb-12">
      <div className="container-page pt-4 sm:pt-6">
        <nav className="flex items-center gap-1.5 text-[8.5px] text-[var(--muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--jade)]">خانه</Link>
          <ChevronLeft className="h-3 w-3" />
          <Link href={category?.href ?? "/shop"} className="transition-colors hover:text-[var(--jade)]">{category?.shortTitle ?? "فروشگاه"}</Link>
          <ChevronLeft className="h-3 w-3" />
          <span className="line-clamp-1 text-[var(--ink-soft)]">{product.name}</span>
        </nav>

        <div className="mt-4 grid items-start gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-9">
          <div className="lg:sticky lg:top-28">
            <div className="surface overflow-hidden rounded-[1.8rem] p-2.5 shadow-[0_25px_60px_-40px_rgba(10,50,40,.5)] sm:rounded-[2.2rem] sm:p-3.5">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.3rem] sm:rounded-[1.7rem]">
                <ProductArt product={product} detail />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1.5 text-[8px] font-bold text-[#243f36] shadow backdrop-blur dark:bg-[#0d251d]/85 dark:text-[#dce9e0]">
                    <Sparkles className="h-2.5 w-2.5 text-[var(--gold)]" /> انتخاب دارالفنون
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[#071d17]/65 px-3 py-1.5 text-[8px] text-white/80 backdrop-blur">
                  <Layers className="h-3 w-3 text-[#dfbd70]" /> {getPrimaryMeta(product)}
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {specs.slice(0, 3).map((spec) => (
                  <div key={spec.label} className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-2 py-2 text-center">
                    <p className="text-[7px] text-[var(--muted)]">{spec.label}</p>
                    <p className="mt-0.5 truncate text-[9px] font-extrabold text-[var(--ink)]">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { icon: BookOpen, title: "انتخاب کتاب‌فروش", text: "نه فقط پرفروش" },
                { icon: ShieldCheck, title: "ضمانت اصالت", text: "مستقیم از ناشر" },
                { icon: Truck, title: "ارسال سریع", text: "۲ تا ۴ روز کاری" },
              ].map((item) => (
                <div key={item.title} className="glass flex flex-col items-center rounded-xl px-2 py-2.5 text-center">
                  <item.icon className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <p className="mt-1 text-[7.5px] font-bold">{item.title}</p>
                  <p className="mt-0.5 text-[6.5px] text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>

            {product.reviewCount > 0 ? (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-2.5 w-2.5 fill-[var(--gold)] text-[var(--gold)]" />)}
                </div>
                <p className="text-[8px] text-[var(--muted)]">امتیاز {product.rating.toLocaleString("fa-IR")} از {product.reviewCount.toLocaleString("fa-IR")} خریدار</p>
                <Link href="#reviews" className="mr-auto text-[8px] font-bold text-[var(--jade)]">نظرها</Link>
              </div>
            ) : null}
          </div>

          <ProductPurchase product={product} />
        </div>

        <div className="mt-6 sm:mt-8">
          <ProductTabs product={product} reviews={reviews} />
        </div>

        <section className="mt-10">
          <SectionHeading
            eyebrow="مکمل خرید"
            title="همراه این انتخاب، این‌ها هم می‌چسبند"
            description="ترکیب‌هایی که تجربه‌ی خواندن، نوشتن یا خلق کردن را کامل‌تر می‌کنند."
            href={category?.href}
            linkLabel="دیدن این بخش"
          />
          <ProductGrid products={related} />
        </section>

        <div className="mt-7 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 sm:flex-row">
          <p className="flex items-center gap-2 text-[9.5px] leading-5 text-[var(--muted)]">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
              <Star className="h-3.5 w-3.5" />
            </span>
            مطمئن نیستی این انتخاب برایت مناسب است؟ تیم دارالفنون مشاوره‌ی رایگان می‌دهد.
          </p>
          <Link href="/about#contact" className="btn btn-outline shrink-0 !py-2 !text-[9px]">
            مشاوره انتخاب <ArrowLeft className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
