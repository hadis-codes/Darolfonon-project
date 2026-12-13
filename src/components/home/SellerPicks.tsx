import Link from "next/link";
import { ArrowLeft, BookOpen, Quote, Sparkles } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { Reveal } from "@/components/ui/Reveal";
import type { ProductView } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

const notes: Record<string, { text: string; tag: string }> = {
  "meltat-eshq": { text: "اگر فقط یک رمان برای این فصل می‌خواهی، همین. ترجمه‌ی روان و جمله‌هایی که می‌مانند.", tag: "برای هدیه دادن" },
  "planner-roozane-panter": { text: "با یک دفتر پلنر و یک خودکار خوب، برنامه‌ریزی از یک وظیفه به یک عادت دلچسب تبدیل می‌شود.", tag: "ترکیب با اثر مرکب" },
  "zist-jaame-konkur-kheilisabz": { text: "برای کنکوری‌های تجربی؛ درس‌نامه و تست کنار هم، بدون اینکه بین چند کتاب سردرگم شوی.", tag: "مسیر کنکور" },
};

export function SellerPicks({ products }: { products: ProductView[] }) {
  if (!products.length) return null;
  return (
    <section className="container-page section-pad">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(125deg,#082d24,#0d4133_62%,#145a47)] p-5 text-[#f4efe2] shadow-[0_35px_80px_-45px_rgba(7,40,31,.7)] sm:rounded-[2.5rem] sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0">
            <div className="hero-grid absolute inset-0 opacity-20" />
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#c4933b]/10 blur-2xl" />
            <Quote className="absolute left-[5%] top-[12%] h-24 w-24 text-white/[0.04]" />
          </div>
          <div className="relative grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
            <div className="flex flex-col">
              <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-[#dfbd70]">
                <Sparkles className="h-3.5 w-3.5" /> پیشنهاد فروشنده
              </span>
              <h2 className="mt-3 font-display text-[2.4rem] leading-[1.25] sm:text-[3rem]">
                چیزی که خودمان<br />دوست داریم بخوانیم.
              </h2>
              <p className="mt-3 max-w-sm text-[10.5px] leading-7 text-white/50">
                انتخاب‌های ما از میان کتاب‌ها و ابزارهایی است که واقعاً استفاده کرده‌ایم؛ نه فقط پرفروش‌ترین‌ها.
              </p>
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#dfbd70] font-display text-lg text-[#10221d]">س</div>
                <div>
                  <p className="text-[10px] font-bold">سارا احمدی</p>
                  <p className="mt-0.5 text-[8px] text-white/40">مسئول کتاب و تحریر دارالفنون</p>
                </div>
              </div>
              <Link href="/shop" className="mt-auto hidden items-center gap-1 text-[9px] font-bold text-[#dfbd70] sm:inline-flex">
                دیدن همه پیشنهادها <ArrowLeft className="h-3 w-3" />
              </Link>
            </div>

            <div className="space-y-2.5">
              {products.map((product, index) => {
                const note = notes[product.slug] ?? { text: product.subtitle ?? "انتخابی که به قفسه‌ات اضافه می‌شود.", tag: "پیشنهاد دارالفنون" };
                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-2.5 transition-all hover:border-[#dfbd70]/30 hover:bg-white/[0.075] sm:p-3"
                  >
                    <span className="hidden w-5 text-center font-display text-lg text-[#dfbd70]/40 sm:block">
                      {String(index + 1).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}
                    </span>
                    <div className="h-[72px] w-[54px] shrink-0 overflow-hidden rounded-lg shadow-lg sm:h-[82px] sm:w-[62px]">
                      <ProductArt product={product} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#dfbd70]/15 px-2 py-0.5 text-[7px] font-bold text-[#dfbd70]">{note.tag}</span>
                        <span className="hidden text-[8px] text-white/35 sm:inline">{product.genre || product.grade}</span>
                      </div>
                      <h3 className="mt-1 line-clamp-1 text-[12px] font-extrabold group-hover:text-[#dfbd70]">{product.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[8.5px] leading-4 text-white/45">{note.text}</p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <span className="text-[10px] font-bold text-[#e9dcc0]">{formatPrice(product.price)} <span className="text-[7px] font-normal text-white/35">تومان</span></span>
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/50 transition-all group-hover:border-[#dfbd70] group-hover:text-[#dfbd70]">
                        <ArrowLeft className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="relative mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[8px] text-white/35">
            <BookOpen className="h-3.5 w-3.5 text-[#dfbd70]" />
            برای مشاوره‌ی رایگان انتخاب کتاب، با ما تماس بگیر؛ در کنارت هستیم.
          </div>
        </div>
      </Reveal>
    </section>
  );
}
