import Link from "next/link";
import { ArrowLeft, Compass, GraduationCap, Sprout, Target, Sparkles, type LucideIcon } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { educationStages } from "@/lib/constants";
import type { ProductView } from "@/lib/types";
import { cn } from "@/lib/utils";

const stageIcons: Record<string, LucideIcon> = {
  jade: Sprout,
  emerald: Sprout,
  gold: Compass,
  amber: Compass,
  navy: GraduationCap,
  sky: GraduationCap,
  rose: Target,
  Sprout,
  Compass,
  GraduationCap,
  Target,
};

const toneClasses: Record<string, string> = {
  jade: "bg-[#e8f1eb] text-[#0d3f32] dark:bg-[#112e25] dark:text-[#b9dccb]",
  emerald: "bg-[#e8f1eb] text-[#0d3f32] dark:bg-[#112e25] dark:text-[#b9dccb]",
  gold: "bg-[#f7efd9] text-[#7d5a1e] dark:bg-[#2d2616] dark:text-[#e5c479]",
  amber: "bg-[#f7efd9] text-[#7d5a1e] dark:bg-[#2d2616] dark:text-[#e5c479]",
  navy: "bg-[#e9eef3] text-[#1b3a5a] dark:bg-[#132534] dark:text-[#a9c7df]",
  sky: "bg-[#e9eef3] text-[#1b3a5a] dark:bg-[#132534] dark:text-[#a9c7df]",
  rose: "bg-[#f7e9ed] text-[#7d2e45] dark:bg-[#2c1a20] dark:text-[#e6a5b7]",
};

export function EducationSection({ products }: { products: ProductView[] }) {
  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="مسیر یادگیری، مرحله به مرحله"
            title={<>از کلاس اول تا <span className="text-gradient-gold">کنکور</span></>}
            description="منابع را براساس پایه، رشته و نوع منبع دسته‌بندی کرده‌ایم تا سریع‌تر به چیزی که لازم داری برسی."
            href="/shop/educational"
          />
        </Reveal>

        <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
          {educationStages.map((stage, index) => {
            const Icon = stageIcons[stage.tone] ?? stageIcons[stage.icon] ?? GraduationCap;
            const currentToneClass = toneClasses[stage.tone] ?? toneClasses.jade;

            return (
              <Reveal key={stage.title} delay={index * 0.06} className="min-w-[160px] flex-1">
                <Link
                  href={stage.href}
                  className={cn(
                    "group flex h-full items-center gap-3 rounded-2xl border border-[var(--line)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--gold)]",
                    currentToneClass
                  )}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/60 shadow-sm dark:bg-white/5">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-extrabold">{stage.title}</span>
                    <span className="mt-0.5 block truncate text-[8px] opacity-65">{stage.subtitle}</span>
                  </span>
                  <ArrowLeft className="mr-auto h-3.5 w-3.5 shrink-0 opacity-40 transition-all group-hover:-translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </Reveal>
            );
          })}
        </div>

        <ProductGrid products={products} />
        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 text-[9.5px] text-[var(--muted)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" />
          منابع براساس ساختار آموزشی ۶-۳-۳ و کتاب‌های درسی سال تحصیلی ۱۴۰۵ انتخاب شده‌اند.
          <Link href="/shop/educational" className="font-bold text-[var(--jade)]">راهنمای انتخاب</Link>
        </div>
      </div>
    </section>
  );
}