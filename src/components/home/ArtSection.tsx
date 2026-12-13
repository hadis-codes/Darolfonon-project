import Link from "next/link";
import { ArrowLeft, Palette, Sparkles } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { ProductGrid } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductView } from "@/lib/types";

export function ArtSection({ products }: { products: ProductView[] }) {
  const hero = products[0];
  return (
    <section className="section-pad">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#241321,#48253d_50%,#6d2f46)] p-6 text-[#f7efe4] sm:rounded-[2.5rem] sm:p-9 lg:p-11">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-24 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-[#c4933b]/20 blur-3xl" />
              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute bottom-[-40%] right-[20%] h-80 w-80 rounded-full border border-white/10" />
              <svg viewBox="0 0 300 300" className="absolute left-[28%] top-[-30%] h-72 w-72 opacity-20" aria-hidden>
                <path d="M150 30c34 44 59 61 94 76-18 47-50 72-94 94-44-22-76-47-94-94 35-15 60-32 94-76Z" fill="none" stroke="#e8c97d" />
                <circle cx="150" cy="130" r="48" fill="none" stroke="#e8c97d" strokeDasharray="3 6" />
              </svg>
              <Sparkles className="absolute left-[9%] top-[16%] h-5 w-5 text-[#e8c97d] opacity-50" />
            </div>
            <div className="relative grid items-center gap-6 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="text-center sm:text-right">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-[#e8c97d]">
                  <Palette className="h-3.5 w-3.5" /> دنیای هنر
                </span>
                <h2 className="mt-2 font-display text-[2.5rem] leading-[1.2] sm:text-[3.2rem]">هنر، رنگی از خودت.</h2>
                <p className="mx-auto mt-2 max-w-md text-pretty text-[11px] leading-7 text-white/55 sm:mx-0">
                  آبرنگ، گواش، بوم و قلم‌مو؛ از اولین اسکچ تا اثر نهایی. ابزار حرفه‌ای برای کسانی که دنیای اطرافشان را کمی رنگی‌تر می‌بینند.
                </p>
                <div className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row">
                  <Link href="/shop/art" className="btn btn-gold w-full sm:w-auto">
                    ورود به دنیای هنر <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/shop/art?purpose=%D8%A2%D8%A8%D8%B1%D9%86%DA%AF" className="btn border border-white/15 bg-white/10 text-white backdrop-blur w-full sm:w-auto">
                    ست‌های آبرنگ
                  </Link>
                </div>
                <div className="mt-5 flex items-center justify-center gap-4 text-[8.5px] text-white/40 sm:justify-start">
                  <span>۴ برند معتبر</span>
                  <span className="h-3 w-px bg-white/15" />
                  <span>مناسب مبتدی تا حرفه‌ای</span>
                  <span className="h-3 w-px bg-white/15" />
                  <span>بسته‌بندی ایمن</span>
                </div>
              </div>
              <div className="relative hidden h-[250px] sm:block">
                {hero ? (
                  <>
                    <div className="absolute left-[6%] top-[5%] h-[78%] w-[42%] rotate-[-10deg] overflow-hidden rounded-lg shadow-2xl">
                      <ProductArt product={hero} />
                    </div>
                    <div className="absolute right-[12%] top-[18%] h-[72%] w-[42%] rotate-[8deg] overflow-hidden rounded-lg shadow-2xl">
                      <ProductArt product={products[1] ?? hero} />
                    </div>
                    <div className="absolute bottom-[8%] right-[3%] h-[60%] w-[32%] rotate-[18deg] overflow-hidden rounded-lg opacity-90 shadow-2xl">
                      <ProductArt product={products[2] ?? hero} />
                    </div>
                    <span className="absolute bottom-[4%] left-[8%] rounded-full bg-white/10 px-3 py-1.5 text-[8px] text-white/70 backdrop-blur">
                      انتخاب هنرمندان
                    </span>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-8">
          <SectionHeading
            eyebrow="تازه‌های قفسه هنر"
            title="ابزار یک اثر تازه"
            description="ست‌هایی که برای شروع، تمرین و حرفه‌ای شدن انتخاب شده‌اند."
            href="/shop/art"
            linkLabel="همه لوازم هنری"
          />
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
