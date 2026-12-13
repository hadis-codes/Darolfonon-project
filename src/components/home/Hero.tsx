"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, BookOpen, Sparkles, Star, Truck, Users } from "lucide-react";

function Blossom({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g transform="translate(50 50)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-19" rx="10" ry="19" fill="url(#blossom-petal)" transform={`rotate(${angle})`} opacity=".95" />
        ))}
        <circle r="8" fill="#e6c87f" />
        <circle r="3.5" fill="#a77a2a" />
      </g>
      <defs>
        <linearGradient id="blossom-petal" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f8d9df" />
          <stop offset="1" stopColor="#d99aae" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const coverRotate = useTransform(scrollY, [40, 420], [0, -132]);
  const pageRotate = useTransform(scrollY, [90, 480], [0, -154]);
  const bookRotate = useTransform(scrollY, [0, 600], [-10, 4]);
  const bookScale = useTransform(scrollY, [0, 600], [1, 0.92]);
  const bookY = useTransform(scrollY, [0, 600], [0, 28]);
  const petalY = useTransform(scrollY, [140, 500], [-20, 130]);
  const petalOpacity = useTransform(scrollY, [140, 280], [0, 1]);
  const hintOpacity = useTransform(scrollY, [0, 140], [1, 0]);

  return (
    <section className="relative overflow-hidden pb-10 pt-4 sm:pb-16 sm:pt-8 lg:pb-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="absolute -right-[18%] -top-[25%] h-[520px] w-[520px] rounded-full bg-[#145a47]/[0.07] blur-3xl dark:bg-[#78b9a1]/[0.05]" />
        <div className="absolute -left-[12%] top-[18%] h-[420px] w-[420px] rounded-full bg-[#c4933b]/[0.09] blur-3xl" />
        <svg className="absolute left-[2%] top-[12%] h-40 w-40 text-[#c4933b]/20 spin-slow" viewBox="0 0 200 200" fill="none" aria-hidden>
          <circle cx="100" cy="100" r="78" stroke="currentColor" strokeDasharray="2 8" />
          <circle cx="100" cy="100" r="58" stroke="currentColor" strokeDasharray="1 6" />
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={Math.round((100 + 78 * Math.cos((i * Math.PI) / 6)) * 100) / 100} cy={Math.round((100 + 78 * Math.sin((i * Math.PI) / 6)) * 100) / 100} r="2" fill="currentColor" />
          ))}
        </svg>
        <div className="absolute left-[45%] top-[7%] hidden text-[#c4933b] lg:block">
          <Sparkles className="h-5 w-5 float-slow" />
        </div>
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center lg:text-right"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-3.5 py-1.5 text-[9.5px] font-bold text-[var(--ink-soft)] backdrop-blur-md sm:mb-5 sm:text-[10.5px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3f8d70] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2a7a5f]" />
              </span>
              از مهد کودک تا دانشگاه · سال تحصیلی ۱۴۰۵
            </div>

            <p className="font-display text-[1.7rem] leading-none text-[var(--ink-soft)] sm:text-[2.1rem]">
              کتاب، لوازم‌التحریر و هنر
            </p>
            <h1 className="mt-1 font-display text-[4.3rem] leading-[1.05] tracking-tight sm:text-[5.6rem] lg:text-[6.4rem]">
              <span className="text-gradient-jade">دارالفنون</span>
            </h1>
            <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[var(--gold)]" />
              <p className="font-display text-xl leading-relaxed text-[var(--ink)] sm:text-2xl">
                هر صفحه، یک شروع تازه.
              </p>
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[var(--gold)]" />
            </div>
            <p className="mx-auto mt-3 max-w-lg text-pretty text-[12px] leading-7 text-[var(--muted)] sm:text-[13px] lg:mx-0">
              اینجا کلمه‌ها رنگ می‌گیرند و رنگ‌ها نوشته می‌شوند. از اولین مداد رنگی تا آخرین کتاب کنکور، همراه مسیر یادگیری و لحظه‌های خلق کردن تو هستیم.
            </p>

            <div className="mt-6 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/shop/books" className="btn btn-primary shine relative w-full overflow-hidden sm:w-auto">
                <BookOpen className="h-4 w-4" />
                کشف دنیای کتاب
                <ArrowLeft className="h-4 w-4" />
              </Link>
              <Link href="/shop/stationery" className="btn btn-outline w-full sm:w-auto">
                دیدن تحریر و هنر
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-4 sm:max-w-md lg:max-w-lg">
              {[
                { value: "۴۵+", label: "انتخاب دست‌چین", icon: Sparkles },
                { value: "۲ تا ۴", label: "روز ارسال", icon: Truck },
                { value: "۷ روز", label: "ضمانت بازگشت", icon: Users },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-1 lg:items-start">
                  <span className="flex items-center gap-1.5 text-base font-extrabold text-[var(--ink)] sm:text-lg">
                    <item.icon className="h-3.5 w-3.5 text-[var(--gold)]" />
                    {item.value}
                  </span>
                  <span className="text-[8.5px] text-[var(--muted)] sm:text-[9.5px]">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto -mb-4 mt-2 w-full max-w-[430px] lg:mt-0 lg:max-w-none"
          >
            <div className="absolute inset-x-[12%] bottom-[10%] top-[20%] rounded-full bg-[#0d3f32]/10 blur-3xl dark:bg-[#dfbd70]/5" />
            <div className="relative mx-auto h-[390px] w-[310px] sm:h-[480px] sm:w-[390px] lg:h-[530px] lg:w-[430px]">
              <div className="absolute inset-0" style={{ perspective: "1500px" }}>
                <motion.div
                  className="absolute inset-0"
                  style={{ rotateX: bookRotate, rotateY: -16, scale: bookScale, y: bookY, transformStyle: "preserve-3d" }}
                >
                  <div className="absolute bottom-[7%] left-[17%] right-[10%] top-[8%] rounded-[22px] bg-[#071e18]/30 blur-2xl" />
                  <div
                    className="absolute bottom-[8%] left-[16%] right-[8%] top-[7%] rounded-r-[16px] rounded-l-[6px]"
                    style={{
                      background: "linear-gradient(145deg,#0c3c30,#123f33 55%,#092a22)",
                      boxShadow: "20px 35px 65px -20px rgba(4,20,15,.7), inset 0 0 0 1px rgba(232,202,131,.24)",
                    }}
                  >
                    <div className="absolute inset-y-[3%] left-[2%] w-[10%] rounded-l-sm bg-[repeating-linear-gradient(180deg,#e9e0ca_0_2px,#c8bda5_2px_3px)] opacity-80" />
                    <div className="absolute inset-x-[12%] top-[7%] h-px bg-[#e8ca83]/20" />
                    <div className="absolute inset-x-[12%] bottom-[7%] h-px bg-[#e8ca83]/20" />
                    <div className="absolute inset-0 grid place-items-center p-8 text-center">
                      <div>
                        <span className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-full border border-[#e8ca83]/30 text-[#e8ca83]">
                          <BookOpen className="h-5 w-5" />
                        </span>
                        <p className="font-display text-lg text-[#e8ca83]">فصل اول</p>
                        <p className="mt-2 font-display text-3xl leading-relaxed text-[#f6f1e3]">هر انتخاب،<br />یک شروع تازه</p>
                        <p className="mt-4 text-[9px] tracking-[0.2em] text-white/35">DAROLFONON · 1405</p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    className="absolute bottom-[8%] left-[16%] right-[8%] top-[7%] origin-right overflow-hidden rounded-r-[16px] rounded-l-[6px]"
                    style={{
                      rotateY: coverRotate,
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                      background: "linear-gradient(145deg,#0e4939 0%,#145a47 44%,#0b3329 100%)",
                      boxShadow: "0 0 0 1px rgba(232,202,131,.35), 0 0 0 7px rgba(232,202,131,.06), 25px 35px 60px -22px rgba(4,20,15,.65)",
                    }}
                  >
                    <div className="absolute inset-y-0 right-0 w-[7%] bg-gradient-to-l from-black/35 to-transparent" />
                    <div className="absolute inset-y-0 left-0 w-[3%] bg-white/10" />
                    <div className="absolute inset-[6%] rounded-[10px] border border-[#e8ca83]/35" />
                    <div className="absolute inset-[9%] rounded-[8px] border border-[#e8ca83]/12" />
                    <svg viewBox="0 0 300 420" className="absolute inset-0 h-full w-full" aria-hidden>
                      <g fill="none" stroke="#e8ca83" strokeWidth="1" opacity=".2">
                        <path d="M150 52c-34-18-70-18-104-6v290c34-12 70-12 104 6 34-18 70-18 104-6V46c-34-12-70-12-104 6Z" />
                        <path d="M150 57v276" />
                        <circle cx="150" cy="205" r="77" strokeDasharray="2 7" />
                        <path d="M68 305c28-21 54-27 82-18M232 305c-28-21-54-27-82-18" />
                      </g>
                      {Array.from({ length: 16 }).map((_, i) => (
                        <circle key={i} cx={Math.round((150 + 82 * Math.cos((i * Math.PI) / 8)) * 100) / 100} cy={Math.round((205 + 82 * Math.sin((i * Math.PI) / 8)) * 100) / 100} r="1.5" fill="#e8ca83" opacity=".45" />
                      ))}
                    </svg>
                    <div className="relative flex h-full flex-col items-center justify-between p-[9%] text-center">
                      <div>
                        <p className="text-[7px] tracking-[0.35em] text-[#e8ca83]/70">BOOKS · ART · STATIONERY</p>
                        <div className="mx-auto mt-3 h-px w-10 bg-[#e8ca83]/40" />
                      </div>
                      <div>
                        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border border-[#e8ca83]/40 bg-[#e8ca83]/10">
                          <BookOpen className="h-7 w-7 text-[#e8ca83]" />
                        </div>
                        <h2 className="font-display text-[3.4rem] leading-none text-[#f6f1e3] sm:text-[4rem]">دارالفنون</h2>
                        <p className="mt-3 font-display text-xl text-[#e8ca83]">کتاب، تحریر، هنر</p>
                        <p className="mx-auto mt-4 max-w-[190px] text-[9.5px] leading-5 text-white/50">
                          هر صفحه یک شروع تازه؛ هر قلم یک ایده؛ هر رنگ یک دنیا.
                        </p>
                      </div>
                      <div className="flex w-full items-end justify-between">
                        <span className="text-[7px] tracking-[0.2em] text-[#e8ca83]/55">EST. 1405</span>
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-[#e8ca83]/40 font-display text-sm text-[#e8ca83]">د</span>
                      </div>
                    </div>
                    <div className="absolute right-[4%] top-0 h-[28%] w-[5%]">
                      <div className="h-full w-full bg-[#d6ae5c]" style={{ clipPath: "polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)" }} />
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-[8%] left-[16%] right-[8%] top-[7%] origin-right overflow-hidden rounded-r-[16px] rounded-l-[6px] bg-[#f4eddc]"
                    style={{ rotateY: pageRotate, transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                  >
                    <div className="absolute inset-y-0 right-0 w-[3%] bg-[#d6c9ad]" />
                    <div className="flex h-full flex-col p-[9%]">
                      <p className="text-[7px] tracking-[0.25em] text-[#88744b]">DAROLFONON · NOTEBOOK</p>
                      <div className="my-5 h-px w-full bg-[#bda87d]/30" />
                      <p className="font-display text-3xl leading-relaxed text-[#284c3e]">اینجا<br />کلمه‌ها<br />رنگ می‌گیرند.</p>
                      <div className="mt-auto space-y-2 opacity-40">
                        {[90, 70, 82, 54, 75].map((w, i) => (
                          <div key={i} className="h-px bg-[#6a5b3d]" style={{ width: `${w}%` }} />
                        ))}
                      </div>
                      <p className="mt-5 text-[8px] text-[#88744b]">صفحه‌ی ۱ · از یک انتخاب کوچک</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="pointer-events-none absolute left-[2%] top-[12%] z-30 h-full w-[60%]"
                    style={{ opacity: petalOpacity, y: petalY }}
                    aria-hidden
                  >
                    <Blossom className="absolute right-0 top-0 h-14 w-14" />
                    <Blossom className="absolute right-[38%] top-[18%] h-9 w-9" />
                    <Blossom className="absolute right-[14%] top-[44%] h-12 w-12" />
                    <span className="absolute right-[42%] top-[2%] h-2 w-2 rounded-full bg-[#dfbd70]" />
                    <span className="absolute right-[8%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#dfbd70]" />
                    <span className="absolute right-[50%] top-[53%] h-1 w-1 rounded-full bg-[#d99aae]" />
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="glass absolute -right-2 top-[13%] z-20 hidden w-[150px] rounded-2xl p-3 shadow-xl sm:block lg:-right-2"
              >
                <div className="flex items-center gap-1.5">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--gold)]">
                    <Star className="h-3 w-3 fill-current" />
                  </span>
                  <span className="text-[8px] font-bold text-[var(--ink-soft)]">پیشنهاد کتاب‌دار</span>
                </div>
                <p className="mt-2 font-display text-sm leading-6 text-[var(--ink)]">«ملت عشق»<br />برای این فصل زندگی</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -12, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="absolute -left-2 bottom-[19%] z-20 hidden items-center gap-2 rounded-full border border-[#dfbd70]/30 bg-[#0c3f33]/90 px-3 py-2 text-[#f3ebd8] shadow-xl backdrop-blur sm:flex"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#dfbd70] text-[#0c3f33]">
                  <Truck className="h-3 w-3" />
                </span>
                <span className="text-[8px] font-bold leading-4">ارسال رایگان<br /><span className="text-[#dfbd70]">بالای ۱.۵ میلیون</span></span>
              </motion.div>
            </div>

            <motion.div
              style={{ opacity: hintOpacity }}
              className="mt-1 flex flex-col items-center justify-center gap-1 text-[8.5px] font-semibold text-[var(--muted)] lg:mt-2"
            >
              <span className="flex h-6 w-4 items-start justify-center rounded-full border border-[var(--line)] p-1">
                <motion.span
                  animate={{ y: [0, 6, 0], opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="h-1.5 w-1 rounded-full bg-[var(--gold)]"
                />
              </span>
              کمی اسکرول کن تا کتاب باز شود
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
