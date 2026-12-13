"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  TriangleExclamationPoint,
  Check,
  ChevronDown,
  ExternalLink,
  LoaderCircle,
  Package,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from "lucide-react";
import { toast } from "sonner";
import { ProductArt } from "@/components/brand/ProductArt";
import type { ProductView } from "@/lib/types";
import { cn, formatNumber, formatPrice } from "@/lib/utils";

const typeLabels: Record<string, string> = {
  educational: "کمک‌درسی",
  book: "کتاب",
  stationery: "تحریر",
  art: "هنر",
};

export function AdminProducts({ initialProducts }: { initialProducts: ProductView[] }) {
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [lowOnly, setLowOnly] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim();
    return products.filter((product) => {
      if (type !== "all" && product.type !== type) return false;
      if (lowOnly && product.stock > 5) return false;
      if (!term) return true;
      return [product.name, product.brand, product.author, product.publisher, product.grade, product.subject].join(" ").includes(term);
    });
  }, [products, query, type, lowOnly]);

  const lowCount = products.filter((product) => product.stock <= 5).length;
  const stockValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const applyUpdate = (updated: ProductView) => setProducts((prev) => prev.map((product) => (product.id === updated.id ? updated : product)));

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { icon: Package, label: "تعداد محصول", value: formatNumber(products.length) },
          { icon: Tag, label: "ارزش موجودی", value: `${formatPrice(stockValue)} تومان` },
          { icon: TriangleExclamationPoint, label: "موجودی کم", value: formatNumber(lowCount) },
        ].map((item) => (
          <div key={item.label} className="surface flex items-center gap-2.5 rounded-xl p-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--bg-soft)] text-[var(--gold)]"><item.icon className="h-4 w-4" /></span>
            <div><p className="text-[7.5px] text-[var(--muted)]">{item.label}</p><p className="mt-0.5 text-[11px] font-extrabold">{item.value}</p></div>
          </div>
        ))}
      </div>

      <div className="surface rounded-2xl p-3">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px]" placeholder="جستجو در نام، برند، ناشر..." />
          </div>
          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <select value={type} onChange={(event) => setType(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px] sm:!w-40">
              <option value="all">همه دسته‌ها</option>
              {Object.entries(typeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <button
            onClick={() => setLowOnly((value) => !value)}
            className={cn("flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-[9px] font-bold transition-colors", lowOnly ? "border-[#b44b68] bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)]")}
          >
            <TriangleExclamationPoint className="h-3.5 w-3.5" /> فقط موجودی کم
          </button>
        </div>
        <p className="mt-2 text-[8px] text-[var(--muted)]">{formatNumber(filtered.length)} محصول نمایش داده می‌شود</p>
      </div>

      <div className="surface overflow-hidden rounded-2xl">
        <div className="divide-y divide-[var(--line)]">
          {filtered.map((product) => {
            const open = openId === product.id;
            return (
              <div key={product.id}>
                <button onClick={() => setOpenId(open ? null : product.id)} className="flex w-full items-center gap-2.5 px-3 py-2.5 text-right transition-colors hover:bg-[var(--surface-soft)] sm:px-4">
                  <span className="h-12 w-9 shrink-0 overflow-hidden rounded"><ProductArt product={product} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[9.5px] font-bold">{product.name}</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[7.5px] text-[var(--muted)]">
                      <span className="rounded-full bg-[var(--bg-soft)] px-1.5 py-0.5">{typeLabels[product.type] ?? product.type}</span>
                      <span>{product.brand || product.author || product.publisher || "—"}</span>
                      {product.isFeatured ? <span className="text-[var(--gold)]">ویژه</span> : null}
                      {product.isBestSeller ? <span className="text-[var(--jade)]">پرفروش</span> : null}
                    </div>
                  </div>
                  <div className="hidden text-left sm:block">
                    <p className="text-[9.5px] font-extrabold">{formatPrice(product.price)}</p>
                    <p className="mt-0.5 text-[7.5px] text-[var(--muted)]">{formatNumber(product.soldCount)} فروش</p>
                  </div>
                  <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[8px] font-bold", product.stock <= 0 ? "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : product.stock <= 5 ? "bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]" : "bg-[var(--jade-soft)] text-[var(--jade)]")}>
                    {product.stock.toLocaleString("fa-IR")} عدد
                  </span>
                  <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform", open && "rotate-180")} />
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <ProductEditor product={product} onUpdated={applyUpdate} />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        {filtered.length === 0 ? <div className="px-4 py-12 text-center text-[10px] text-[var(--muted)]">محصولی با این فیلتر پیدا نشد.</div> : null}
      </div>
    </div>
  );
}

function ProductEditor({ product, onUpdated }: { product: ProductView; onUpdated: (product: ProductView) => void }) {
  const [price, setPrice] = useState(String(product.price));
  const [compareAtPrice, setCompareAtPrice] = useState(product.compareAtPrice ? String(product.compareAtPrice) : "");
  const [stock, setStock] = useState(String(product.stock));
  const [badge, setBadge] = useState(product.badge ?? "");
  const [isFeatured, setIsFeatured] = useState(product.isFeatured);
  const [isNew, setIsNew] = useState(product.isNew);
  const [isBestSeller, setIsBestSeller] = useState(product.isBestSeller);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          price: Number(price),
          compareAtPrice: compareAtPrice ? Number(compareAtPrice) : null,
          stock: Number(stock),
          badge: badge || null,
          isFeatured,
          isNew,
          isBestSeller,
        }),
      });
      const data = (await response.json()) as { product?: ProductView; error?: string };
      if (!response.ok || !data.product) throw new Error(data.error ?? "ذخیره انجام نشد");
      onUpdated({ ...product, ...data.product });
      toast.success("محصول ذخیره شد", { description: product.name });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ذخیره انجام نشد");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-3 border-t border-[var(--line)] bg-[var(--surface-soft)] p-3 sm:grid-cols-[1fr_1fr_1fr_1fr] sm:p-4">
      <label className="block">
        <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">قیمت (تومان)</span>
        <input value={price} onChange={(event) => setPrice(event.target.value)} className="field !py-2 !text-[9px]" inputMode="numeric" dir="ltr" />
      </label>
      <label className="block">
        <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">قیمت قبل از تخفیف</span>
        <input value={compareAtPrice} onChange={(event) => setCompareAtPrice(event.target.value)} className="field !py-2 !text-[9px]" inputMode="numeric" dir="ltr" placeholder="خالی = بدون تخفیف" />
      </label>
      <label className="block">
        <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">موجودی</span>
        <input value={stock} onChange={(event) => setStock(event.target.value)} className="field !py-2 !text-[9px]" inputMode="numeric" dir="ltr" />
      </label>
      <label className="block">
        <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">برچسب</span>
        <input value={badge} onChange={(event) => setBadge(event.target.value)} className="field !py-2 !text-[9px]" placeholder="مثلاً پیشنهاد ویژه" />
      </label>

      <div className="flex flex-wrap items-center gap-1.5 sm:col-span-3">
        {[
          { label: "ویژه", value: isFeatured, set: setIsFeatured },
          { label: "تازه", value: isNew, set: setIsNew },
          { label: "پرفروش", value: isBestSeller, set: setIsBestSeller },
        ].map((flag) => (
          <button key={flag.label} onClick={() => flag.set(!flag.value)} className={cn("flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[8px] font-bold transition-colors", flag.value ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]")}>
            {flag.value ? <Check className="h-2.5 w-2.5" /> : null} {flag.label}
          </button>
        ))}
        <Link href={`/product/${product.slug}`} className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-[8px] font-bold text-[var(--ink-soft)]">
          صفحه محصول <ExternalLink className="h-2.5 w-2.5" />
        </Link>
      </div>

      <button onClick={save} disabled={busy} className="btn btn-primary !py-2 !text-[9px] disabled:opacity-60">
        {busy ? <LoaderCircle className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
        ذخیره تغییرات
      </button>
    </div>
  );
}
