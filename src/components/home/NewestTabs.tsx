"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductCard";
import type { ProductView } from "@/lib/types";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "all", label: "همه تازه‌ها" },
  { id: "educational", label: "کمک‌درسی" },
  { id: "book", label: "کتاب غیردرسی" },
  { id: "stationery", label: "تحریر" },
  { id: "art", label: "هنر" },
];

export function NewestTabs({ products }: { products: ProductView[] }) {
  const [tab, setTab] = useState("all");
  const filtered = tab === "all" ? products : products.filter((product) => product.type === tab);

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="no-scrollbar flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-[var(--line)] bg-[var(--surface-soft)] p-1">
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={cn(
                  "relative shrink-0 rounded-full px-3 py-1.5 text-[9.5px] font-bold transition-colors sm:px-3.5 sm:text-[10.5px]",
                  active ? "text-[#f7f6ed]" : "text-[var(--muted)] hover:text-[var(--jade)]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="newest-tab"
                    className="absolute inset-0 rounded-full bg-[#0d3f32] dark:bg-[#d3ad5a]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                ) : null}
                <span className={cn("relative z-10", active && "dark:text-[#10221d]")}>{item.label}</span>
              </button>
            );
          })}
        </div>
        <Link href="/shop" className="hidden shrink-0 items-center gap-1 text-[9.5px] font-bold text-[var(--muted)] transition-colors hover:text-[var(--jade)] sm:flex">
          همه محصولات <ArrowLeft className="h-3 w-3" />
        </Link>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          {filtered.length ? (
            <ProductGrid products={filtered.slice(0, 8)} />
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--line)] py-14 text-center text-xs text-[var(--muted)]">
              به‌زودی انتخاب‌های تازه‌ای در این بخش اضافه می‌شود.
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Link href="/shop" className="mt-4 flex items-center justify-center gap-1 text-[10px] font-bold text-[var(--jade)] sm:hidden">
        همه محصولات <ArrowLeft className="h-3 w-3" />
      </Link>
    </div>
  );
}
