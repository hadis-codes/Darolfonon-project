"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Funnel, LoaderCircle, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import type { FunnelGroup } from "@/lib/types";
import { priceRanges } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FunnelPanel({ groups }: { groups: FunnelGroup[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const selected = (key: string) => {
    const raw = searchParams.get(key);
    return raw ? raw.split(",").filter(Boolean) : [];
  };

  const update = (mutate: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    params.delete("page");
    startTransition(() => {
      router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
    });
  };

  const toggleValue = (key: string, value: string) => {
    update((params) => {
      const values = new Set(selected(key));
      if (values.has(value)) values.delete(value);
      else values.add(value);
      if (values.size) params.set(key, [...values].join(","));
      else params.delete(key);
    });
  };

  const setPrice = (min: number, max: number, active: boolean) => {
    update((params) => {
      if (active) {
        params.delete("minPrice");
        params.delete("maxPrice");
      } else {
        params.set("minPrice", String(min));
        params.set("maxPrice", String(max));
      }
    });
  };

  const toggleFlag = (key: string) => {
    update((params) => {
      if (params.get(key) === "1") params.delete(key);
      else params.set(key, "1");
    });
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    const q = searchParams.get("q");
    if (q) params.set("q", q);
    startTransition(() => router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false }));
  };

  const activeCount =
    groups.reduce((sum, group) => sum + selected(group.key).length, 0) +
    (searchParams.get("minPrice") || searchParams.get("maxPrice") ? 1 : 0) +
    (searchParams.get("onSale") === "1" ? 1 : 0) +
    (searchParams.get("inStock") === "1" ? 1 : 0);

  const content = (
    <FunnelContent
      groups={groups}
      selected={selected}
      toggleValue={toggleValue}
      setPrice={setPrice}
      toggleFlag={toggleFlag}
      clearAll={clearAll}
      activeCount={activeCount}
      searchParams={searchParams}
    />
  );

  return (
    <>
      <div className="lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[11px] font-bold"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[var(--gold)]" />
            فیلترهای هوشمند
            {activeCount > 0 ? <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[var(--jade)] px-1 text-[8px] text-white">{activeCount.toLocaleString("fa-IR")}</span> : null}
          </span>
          {pending ? <LoaderCircle className="h-4 w-4 animate-spin text-[var(--muted)]" /> : <ChevronDown className="h-4 w-4 text-[var(--muted)]" />}
        </button>
      </div>

      <aside className="hidden self-start lg:sticky lg:top-28 lg:block">
        <div className="surface relative overflow-hidden rounded-2xl p-4">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold">
              <Funnel className="h-3.5 w-3.5 text-[var(--gold)]" />
              فیلترها
              {pending ? <LoaderCircle className="h-3 w-3 animate-spin text-[var(--muted)]" /> : null}
            </h3>
            {activeCount > 0 ? (
              <button onClick={clearAll} className="flex items-center gap-1 text-[8.5px] font-bold text-[#a53b58]">
                <RotateCcw className="h-3 w-3" /> پاک‌کردن
              </button>
            ) : null}
          </div>
          <div className="mt-1 max-h-[calc(100vh-13rem)] overflow-y-auto pl-1 pr-0.5">{content}</div>
        </div>
      </aside>

      <AnimatePresence>
        {open ? (
          <motion.div className="fixed inset-0 z-[125] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-[#04100c]/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="بستن فیلترها" />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="glass-strong absolute inset-x-0 bottom-0 max-h-[87vh] overflow-y-auto rounded-t-[1.8rem] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
                  <SlidersHorizontal className="h-4 w-4 text-[var(--gold)]" /> فیلترها
                </h3>
                <button onClick={() => setOpen(false)} className="icon-btn h-8 w-8">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {content}
              <div className="sticky bottom-0 mt-3 flex gap-2 border-t border-[var(--line)] bg-[var(--surface-soft)] py-3">
                <button onClick={clearAll} className="btn btn-outline flex-1 !py-2.5">
                  پاک‌کردن
                </button>
                <button onClick={() => setOpen(false)} className="btn btn-primary flex-1 !py-2.5">
                  دیدن نتیجه‌ها
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function FunnelContent({
  groups,
  selected,
  toggleValue,
  setPrice,
  toggleFlag,
  clearAll,
  activeCount,
  searchParams,
}: {
  groups: FunnelGroup[];
  selected: (key: string) => string[];
  toggleValue: (key: string, value: string) => void;
  setPrice: (min: number, max: number, active: boolean) => void;
  toggleFlag: (key: string) => void;
  clearAll: () => void;
  activeCount: number;
  searchParams: ReturnType<typeof useSearchParams>;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const activePrice = priceRanges.find(
    (range) => searchParams.get("minPrice") === String(range.min) && searchParams.get("maxPrice") === String(range.max)
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pt-3">
        <span className="text-[9px] font-bold text-[var(--muted)]">{activeCount > 0 ? `${activeCount.toLocaleString("fa-IR")} فیلتر فعال` : "همه‌ی نتایج"}</span>
        {activeCount > 0 ? (
          <button onClick={clearAll} className="text-[8.5px] font-bold text-[var(--jade)] lg:hidden">پاک‌کردن همه</button>
        ) : null}
      </div>

      {groups.map((group) => (
        <div key={group.key} className="border-t border-[var(--line)] pt-3">
          <h4 className="mb-2.5 text-[10px] font-extrabold text-[var(--ink)]">{group.label}</h4>
          <div className="space-y-1.5">
            {group.options.slice(0, expanded[group.key] ? 99 : 10).map((option) => {
              const checked = selected(group.key).includes(option.value);
              return (
                <button
                  key={option.value}
                  onClick={() => toggleValue(group.key, option.value)}
                  className="flex w-full items-center gap-2 rounded-lg py-1 text-right transition-colors hover:text-[var(--jade)]"
                >
                  <span
                    className={cn(
                      "grid h-4 w-4 shrink-0 place-items-center rounded border transition-all",
                      checked ? "border-[var(--jade)] bg-[var(--jade)] text-white" : "border-[var(--line)] bg-[var(--surface)]"
                    )}
                  >
                    {checked ? <Check className="h-2.5 w-2.5" /> : null}
                  </span>
                  <span className={cn("flex-1 text-[9.5px]", checked ? "font-bold text-[var(--jade)]" : "text-[var(--ink-soft)]")}>{option.label}</span>
                  <span className="text-[8px] text-[var(--muted)]">{option.count.toLocaleString("fa-IR")}</span>
                </button>
              );
            })}
          </div>
          {group.options.length > 10 ? (
            <button
              onClick={() => setExpanded((prev) => ({ ...prev, [group.key]: !prev[group.key] }))}
              className="mt-1.5 text-[8.5px] font-bold text-[var(--jade)]"
            >
              {expanded[group.key] ? "نمایش کمتر" : `نمایش همه (${group.options.length.toLocaleString("fa-IR")})`}
            </button>
          ) : null}
        </div>
      ))}

      <div className="border-t border-[var(--line)] pt-3">
        <h4 className="mb-2.5 text-[10px] font-extrabold">محدوده قیمت</h4>
        <div className="space-y-1.5">
          {priceRanges.map((range) => {
            const checked = activePrice?.label === range.label;
            return (
              <button
                key={range.label}
                onClick={() => setPrice(range.min, range.max, checked)}
                className="flex w-full items-center gap-2 rounded-lg py-1 text-right transition-colors hover:text-[var(--jade)]"
              >
                <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-all", checked ? "border-[var(--jade)]" : "border-[var(--line)]")}>
                  {checked ? <span className="h-2 w-2 rounded-full bg-[var(--jade)]" /> : null}
                </span>
                <span className={cn("text-[9.5px]", checked ? "font-bold text-[var(--jade)]" : "text-[var(--ink-soft)]")}>{range.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-[var(--line)] pt-3">
        {[
          { key: "inStock", label: "فقط کالاهای موجود" },
          { key: "onSale", label: "فقط تخفیف‌دارها" },
        ].map((item) => {
          const checked = searchParams.get(item.key) === "1";
          return (
            <button key={item.key} onClick={() => toggleFlag(item.key)} className="flex w-full items-center justify-between rounded-lg py-1 text-[9.5px]">
              <span className={checked ? "font-bold text-[var(--jade)]" : "text-[var(--ink-soft)]"}>{item.label}</span>
              <span className={cn("relative h-4.5 w-8 rounded-full transition-colors", checked ? "bg-[var(--jade)]" : "bg-[var(--line)]")}>
                <span className={cn("absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow transition-all", checked ? "right-0.5" : "right-4")} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const value = searchParams.get("sort") ?? "newest";

  const change = (next: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", next);
    params.delete("page");
    startTransition(() => router.replace(`${pathname}?${params.toString()}`, { scroll: false }));
  };

  return (
    <div className="flex items-center gap-2">
      {pending ? <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[var(--muted)]" /> : null}
      <div className="relative">
        <select
          value={value}
          onChange={(event) => change(event.target.value)}
          className="h-9 appearance-none rounded-full border border-[var(--line)] bg-[var(--surface)] pr-3 pl-8 text-[9.5px] font-semibold text-[var(--ink-soft)] outline-none"
          aria-label="ترتیب نمایش"
        >
          <option value="newest">جدیدترین</option>
          <option value="popular">پرفروش‌ترین</option>
          <option value="rating">بیشترین امتیاز</option>
          <option value="price-asc">ارزان‌ترین</option>
          <option value="price-desc">گران‌ترین</option>
        </select>
        <ChevronDown className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[var(--muted)]" />
      </div>
    </div>
  );
}
