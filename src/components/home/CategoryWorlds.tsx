"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, LibraryBig, Palette, PencilRuler, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";

const icons = {
  educational: Bookmark,
  book: LibraryBig,
  stationery: PencilRuler,
  art: Palette,
};

export function CategoryWorlds({ counts }: { counts: Record<string, number> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category, index) => {
        const Icon = icons[category.slug];
        return (
          <motion.div
            key={category.slug}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={category.href}
              className="group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[1.6rem] p-5 text-white shadow-[0_25px_45px_-32px_rgba(8,35,26,.65)] transition-all duration-500 hover:-translate-y-1.5"
              style={{ background: undefined }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,.16),transparent_42%)]" />
              <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full border border-white/10" />
              <Icon className="absolute -bottom-5 -left-4 h-32 w-32 text-white/[0.06]" strokeWidth={1.2} />
              <div className="relative flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="badge border border-white/15 bg-white/10 text-[8px] text-white/85">
                  {formatNumber(counts[category.slug] ?? 0)} محصول
                </span>
              </div>
              <div className="relative mt-auto pt-8">
                <p className="text-[8px] font-bold tracking-[0.18em] text-white/55">{category.subtitle}</p>
                <h3 className="mt-1.5 font-display text-[1.6rem] leading-tight">{category.shortTitle}</h3>
                <div className="mt-3 flex items-end justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {category.features.slice(0, 2).map((feature) => (
                      <span key={feature} className="rounded-full bg-black/15 px-2 py-1 text-[7.5px] text-white/70">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-all group-hover:bg-white group-hover:text-[#10221d]">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                </div>
              </div>
              <Sparkles className="absolute right-5 top-14 h-3 w-3 text-white/25" />
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
