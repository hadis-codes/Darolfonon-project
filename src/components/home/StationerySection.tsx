import Link from "next/link";
import { ArrowLeft, Check, NotebookPen, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductView } from "@/lib/types";

export function StationerySection({ products }: { products: ProductView[] }) {
  return (
    <section className="container-page section-pad">
      <Reveal>
        <SectionHeading
          eyebrow="روی میز تو"
          title="نوشتن، وقتی دلچسب می‌شود"
          description="دفترهای خوش‌دست، خودکارهای روان و ابزارهایی که تمرکز را بیشتر می‌کنند."
          href="/shop/stationery"
          linkLabel="همه لوازم‌التحریر"
        />
      </Reveal>
      <div className="grid gap-3 lg:grid-cols-[0.34fr_0.66fr]">
        <Reveal className="h-full">
          <div className="relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-[1.8rem] bg-[#0d3f32] p-6 text-[#f3eddd]">
            <div className="pointer-events-none absolute inset-0">
              <div className="hero-grid absolute inset-0 opacity-20" />
              <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full border border-[#dfbd70]/20" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border border-[#dfbd70]/10" />
              <NotebookPen className="absolute -left-5 bottom-5 h-32 w-32 text-white/[0.05]" strokeWidth={1} />
            </div>
            <span className="flex items-center gap-1.5 text-[9px] font-bold text-[#dfbd70]">
              <Sparkles className="h-3 w-3" /> یادداشت فروشنده
            </span>
            <h3 className="mt-3 font-display text-[2rem] leading-[1.3]">روی میز خوب،<br />ایده‌های خوب جوانه می‌زنند.</h3>
            <ul className="mt-4 space-y-2 text-[10px] text-white/60">
              {["دفتر پلنر برای روزهای شلوغ", "خودکار روان برای یادداشت‌های سریع", "هایلایتر پاستلی برای مرور آرام"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#dfbd70]/15 text-[#dfbd70]">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/product/planner-roozane-panter" className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[#dfbd70] px-3.5 py-2 text-[9px] font-extrabold text-[#10221d]">
              دیدن پلنر پیشنهادی <ArrowLeft className="h-3 w-3" />
            </Link>
            <span className="mt-3 text-[8px] text-white/30">— انتخاب سارا، مسئول تحریر</span>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
