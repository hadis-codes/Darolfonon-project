"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BookOpen, Command, LoaderCircle, Search, Sparkles, X } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import type { ProductView } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const suggestions = ["زیست جامع", "ملت عشق", "پلنر", "آبرنگ", "تیزهوشان", "خودکار"];

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductView[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 120);
    } else {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
      setQuery("");
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    if (query.trim().length < 2) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- clear stale results for short queries
      setResults([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        if (!response.ok) throw new Error("search failed");
        const data = (await response.json()) as { products: ProductView[] };
        setResults(data.products);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setResults([]);
      } finally {
        setLoading(false);
      }
    }, 260);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!query.trim()) return;
      onClose();
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    },
    [query, onClose, router]
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[140] flex items-start justify-center px-3 pt-[8vh] sm:px-6 sm:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="absolute inset-0 bg-[#04100c]/70 backdrop-blur-md" onClick={onClose} aria-label="بستن جستجو" />
          <motion.div
            initial={{ y: -24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -16, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass-strong relative z-10 w-full max-w-2xl overflow-hidden rounded-[1.6rem] shadow-2xl"
          >
            <form onSubmit={submit} className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3 sm:px-5">
              <Search className="h-5 w-5 shrink-0 text-[var(--gold)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="دنبال کتاب، دفتر یا رنگ می‌گردی؟"
                className="h-9 flex-1 bg-transparent text-sm font-medium text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                aria-label="جستجو در فروشگاه"
              />
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin text-[var(--muted)]" /> : null}
              <button type="button" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full bg-[var(--bg-soft)] text-[var(--muted)]">
                <X className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="max-h-[62vh] overflow-y-auto p-4 sm:p-5">
              {query.trim().length < 2 ? (
                <div>
                  <p className="mb-3 flex items-center gap-1.5 text-[10px] font-bold text-[var(--muted)]">
                    <Sparkles className="h-3 w-3 text-[var(--gold)]" /> جستجوهای پرطرفدار
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((item) => (
                      <button
                        key={item}
                        onClick={() => setQuery(item)}
                        className="rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ink-soft)] transition-all hover:border-[var(--gold)] hover:text-[var(--jade)]"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      { href: "/shop/educational", label: "کمک‌درسی" },
                      { href: "/shop/books", label: "کتاب غیردرسی" },
                      { href: "/shop/art", label: "لوازم هنری" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-3 text-[11px] font-bold text-[var(--ink-soft)] transition-colors hover:text-[var(--jade)]"
                      >
                        {item.label}
                        <ArrowLeft className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="space-y-1.5">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[var(--surface)]"
                    >
                      <div className="h-14 w-11 shrink-0 overflow-hidden rounded-md">
                        <ProductArt product={product} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-xs font-bold text-[var(--ink)] group-hover:text-[var(--jade)]">{product.name}</p>
                        <p className="mt-1 line-clamp-1 text-[9px] text-[var(--muted)]">
                          {product.author || product.brand || product.grade} {product.genre || product.subject ? `· ${product.genre || product.subject}` : ""}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] font-extrabold text-[var(--ink-soft)]">{formatPrice(product.price)} تومان</span>
                      <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform group-hover:-translate-x-1" />
                    </Link>
                  ))}
                  <button onClick={submit} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--jade-soft)] py-2.5 text-[11px] font-bold text-[var(--jade)]">
                    دیدن همه نتایج «{query}» <ArrowLeft className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center py-10 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--bg-soft)]">
                    <BookOpen className="h-5 w-5 text-[var(--muted)]" />
                  </span>
                  <p className="mt-3 text-sm font-bold">چیزی پیدا نکردیم</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">املای دیگری را امتحان کن یا از دسته‌بندی‌ها استفاده کن.</p>
                </div>
              )}
            </div>
            <div className="hidden items-center justify-between border-t border-[var(--line)] px-5 py-2.5 text-[8.5px] text-[var(--muted)] sm:flex">
              <span className="flex items-center gap-1"><Command className="h-3 w-3" /> + K برای جستجوی سریع</span>
              <span>Enter برای مشاهده نتایج</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
