"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import type { ProductView } from "@/lib/types";
import { cn } from "@/lib/utils";

type Slide = {
  slug: string;
  kicker: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  bg: string;
  accent: string;
  label: string;
};

const slideDefinitions: Slide[] = [
  {
    slug: "zist-jaame-konkur-kheilisabz",
    kicker: "فصل کنکور",
    title: "زیست را یک بار برای همیشه بفهم.",
    description: "درس‌نامه‌ی تصویری، تست‌های ترکیبی و جمع‌بندی؛ دقیقاً همان مسیری که برای زیست کنکور لازم داری.",
    href: "/shop/educational",
    cta: "دیدن منابع کنکور",
    bg: "linear-gradient(115deg,#082d24 0%,#0e4b3b 55%,#1a6b53 100%)",
    accent: "#dfbd70",
    label: "پیشنهاد ویژه‌ی تجربی",
  },
  {
    slug: "asar-morakab",
    kicker: "انتخاب کتاب‌فروش",
    title: "عادت‌های کوچک، زندگی متفاوت.",
    description: "«اثر مرکب» را با یک دفتر پلنر بخوان؛ یک عادت تازه برای هر روز، یک سال متفاوت در انتها.",
    href: "/product/asar-morakab",
    cta: "دیدن کتاب و مکملش",
    bg: "linear-gradient(115deg,#6d4b1c 0%,#9a6d2a 48%,#c79a44 100%)",
    accent: "#f9e9be",
    label: "کتاب + دفتر",
  },
  {
    slug: "meltat-eshq",
    kicker: "رمان این ماه",
    title: "چهل قانون برای عاشق شدن.",
    description: "ملت عشق؛ روایتی از شمس و مولانا که سال‌هاست روی میز کتاب‌خوان‌ها می‌ماند.",
    href: "/shop/books?genre=%D8%B1%D9%85%D8%A7%D9%86",
    cta: "کشف رمان‌ها",
    bg: "linear-gradient(115deg,#3c1724 0%,#6d2f46 50%,#a34d67 100%)",
    accent: "#f0d49a",
    label: "پیشنهاد کتاب‌دار",
  },
  {
    slug: "abrang-18-winsor",
    kicker: "دنیای رنگ",
    title: "با رنگ، حرف تازه‌ات را بزن.",
    description: "آبرنگ‌های حرفه‌ای، بوم و قلم‌مو؛ هر ابزاری که برای یک اثر تازه لازم داری، اینجاست.",
    href: "/shop/art",
    cta: "ورود به دنیای هنر",
    bg: "linear-gradient(115deg,#0d2339 0%,#1e4868 52%,#377490 100%)",
    accent: "#f0d49a",
    label: "تازه‌های هنری",
  },
  {
    slug: "amadegi-pishdabestani-kheilisabz",
    kicker: "برای کوچک‌ترها",
    title: "اولین قدم‌ها را قشنگ بردار.",
    description: "از مهد کودک تا کلاس اول؛ کتاب‌های کار تمام‌رنگی که یاد گرفتن را به بازی، رنگ و قصه تبدیل می‌کنند.",
    href: "/shop/educational?grade=%D9%BE%DB%8C%D8%B4%E2%80%8C%D8%AF%D8%A8%D8%B3%D8%AA%D8%A7%D9%86%DB%8C",
    cta: "دیدن دنیای پیش‌دبستانی",
    bg: "linear-gradient(115deg,#4a2a42 0%,#7d4a64 50%,#b57b8f 100%)",
    accent: "#f7e3b4",
    label: "آمادگی و مهد کودک",
  },
  {
    slug: "planner-roozane-panter",
    kicker: "تحریر دلچسب",
    title: "روزهایت را قشنگ برنامه‌ریزی کن.",
    description: "دفترهای پلنر، خودکارهای روان و استیکرهایی که نوشتن را از یک کار روزانه به یک لحظه‌ی دوست‌داشتنی تبدیل می‌کنند.",
    href: "/shop/stationery",
    cta: "دیدن لوازم‌التحریر",
    bg: "linear-gradient(115deg,#17392d 0%,#2e6954 52%,#7d6b35 100%)",
    accent: "#f1d99c",
    label: "پیشنهاد دارالفنون",
  },
];

export function StoryCarousel({ products }: { products: ProductView[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = useMemo(
    () =>
      slideDefinitions
        .map((slide) => ({
          ...slide,
          product: products.find((product) => product.slug === slide.slug),
        }))
        .filter((slide): slide is typeof slide & { product: ProductView } => Boolean(slide.product)),
    [products]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % slides.length), 2600);
    return () => window.clearTimeout(timer);
  }, [index, paused, slides.length]);

  if (!slides.length) return null;
  const slide = slides[index];
  const secondary = slides[(index + 1) % slides.length];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-label="پیشنهادهای دارالفنون"
    >
      <div className="relative overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-40px_rgba(8,40,31,.6)] sm:rounded-[2.4rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.slug}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[310px] sm:min-h-[350px]"
            style={{ background: slide.bg }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-[8%] -top-[30%] h-[300px] w-[300px] rounded-full border border-white/10" />
              <div className="absolute -bottom-[55%] left-[15%] h-[420px] w-[420px] rounded-full border border-white/10" />
              <div className="hero-grid absolute inset-0 opacity-30" />
              <div className="absolute left-[15%] top-[10%] h-2 w-2 rounded-full" style={{ background: slide.accent, boxShadow: `0 0 18px ${slide.accent}` }} />
              <Sparkles className="absolute left-[38%] top-[14%] h-5 w-5 opacity-40" style={{ color: slide.accent }} />
            </div>

            <Link href={slide.href} className="relative grid h-full min-h-[310px] grid-cols-1 items-center gap-3 p-6 sm:min-h-[350px] sm:grid-cols-[1.15fr_0.85fr] sm:p-9 lg:p-11">
              <div className="z-10 text-center sm:text-right">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[9px] font-bold text-white/85 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: slide.accent }} />
                  {slide.kicker}
                </span>
                <h3 className="mt-3 font-display text-[2rem] leading-[1.25] text-white sm:text-[2.6rem] lg:text-[3rem]">{slide.title}</h3>
                <p className="mx-auto mt-2 max-w-md text-[10.5px] leading-6 text-white/65 sm:mx-0 sm:text-[11.5px]">{slide.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[10px] font-extrabold text-[#10221d] transition-transform hover:gap-3">
                  {slide.cta} <ArrowLeft className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="relative hidden h-[250px] sm:block lg:h-[280px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative h-[88%] w-[58%] -rotate-6">
                    <div className="h-full w-full overflow-hidden rounded-xl shadow-2xl">
                      <ProductArt product={slide.product} detail />
                    </div>
                    <div className="absolute -bottom-3 -left-4 rounded-full px-3 py-1.5 text-[8px] font-bold text-[#10221d] shadow-lg" style={{ background: slide.accent }}>
                      {slide.label}
                    </div>
                  </div>
                  {secondary ? (
                    <div className="absolute bottom-[8%] right-[3%] h-[65%] w-[38%] rotate-[8deg] overflow-hidden rounded-lg opacity-80 shadow-2xl">
                      <ProductArt product={secondary.product} />
                    </div>
                  ) : null}
                  <div className="absolute right-[5%] top-[8%] h-16 w-16 rounded-full blur-2xl opacity-40" style={{ background: slide.accent }} />
                </div>
              </div>
            </Link>

            <div className="absolute inset-x-5 bottom-0 h-0.5 bg-white/10 sm:inset-x-9">
              <motion.div
                key={`${index}-${paused}`}
                initial={{ width: "0%" }}
                animate={{ width: paused ? "0%" : "100%" }}
                transition={{ duration: 2.6, ease: "linear" }}
                className="h-full"
                style={{ background: slide.accent }}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-5 left-5 z-20 hidden items-center gap-2 sm:flex">
          <button
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-[#10221d]"
            aria-label="اسلاید قبلی"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-[#10221d]"
            aria-label="اسلاید بعدی"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-1.5 sm:left-28">
          {slides.map((item, i) => (
            <button
              key={item.slug}
              onClick={() => setIndex(i)}
              className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-6 bg-white" : "w-1.5 bg-white/35 hover:bg-white/60")}
              aria-label={`رفتن به اسلاید ${i + 1}`}
            />
          ))}
        </div>

        <div className="absolute bottom-5 right-6 z-20 text-[8px] font-bold tracking-widest text-white/30">
          {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </div>
      </div>
      <Link href="/shop" className="mt-3 hidden items-center gap-1 text-[9px] font-bold text-[var(--muted)] transition-colors hover:text-[var(--jade)] sm:inline-flex">
        همه‌ی پیشنهادهای این هفته <ArrowRight className="h-3 w-3" />
      </Link>
    </div>
  );
}
