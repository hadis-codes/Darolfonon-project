"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  Heart,
  LayoutGrid,
  LibraryBig,
  Menu,
  Moon,
  Palette,
  PencilRuler,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Logo } from "@/components/brand/Logo";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { categories, educationStages, navLinks, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const categoryIcons = {
  educational: Bookmark,
  book: LibraryBig,
  stationery: PencilRuler,
  art: Palette,
};


export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { count, setCartOpen, wishlist } = useStore();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="relative w-full overflow-hidden bg-[#0c3f33] text-[#eef3e6] dark:bg-[#04130e]">
          <div className="container-page flex h-8 items-center justify-between gap-4 text-[9px] sm:text-[10px]">
            <div className="flex min-w-0 items-center gap-1.5 font-semibold">
              <Sparkles className="h-3 w-3 shrink-0 text-[#dfbd70]" />
              <span className="truncate">ارسال رایگان برای خریدهای بالای ۱,۵۰۰,۰۰۰ تومان</span>
              <span className="hidden h-2.5 w-px bg-white/20 sm:block" />
              <span className="hidden text-[#dfbd70] sm:inline">کد اولین خرید: BOOK20</span>
            </div>
            <div className="hidden shrink-0 items-center gap-4 text-white/70 md:flex">
              <Link href="/track" className="transition-colors hover:text-[#dfbd70]">پیگیری سفارش</Link>
              <span className="h-2.5 w-px bg-white/20" />
              <Link href="/community" className="transition-colors hover:text-[#dfbd70]">باشگاه کتاب‌خوان‌ها</Link>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "relative border-b transition-all duration-500",
            scrolled ? "border-[var(--line)] bg-[var(--header)] shadow-[0_10px_40px_-30px_rgba(10,46,37,.55)] backdrop-blur-2xl" : "border-transparent bg-[var(--header)] backdrop-blur-xl"
          )}
        >
          <motion.div
            className="absolute bottom-0 right-0 h-[2px] origin-right bg-gradient-to-l from-[var(--gold)] to-[var(--jade)]"
            style={{ scaleX: progress, width: "100%" }}
          />
          <div className={cn("container-page flex items-center justify-between gap-3 transition-all duration-300 lg:gap-5", scrolled ? "h-[62px]" : "h-[68px] sm:h-[76px]")}>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileOpen(true)}
                className="icon-btn lg:hidden"
                aria-label="باز کردن منو"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Logo compact className="shrink-0" />
            </div>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="منوی اصلی">
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  onClick={() => setMegaOpen((v) => !v)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] font-bold text-[var(--ink-soft)] transition-colors hover:bg-[var(--jade-soft)] hover:text-[var(--jade)]",
                    megaOpen && "bg-[var(--jade-soft)] text-[var(--jade)]"
                  )}
                  aria-expanded={megaOpen}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  دسته‌بندی‌ها
                  <ChevronDown className={cn("h-3 w-3 transition-transform", megaOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {megaOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.99 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-[calc(100%+10px)] w-[720px] overflow-hidden rounded-[1.5rem]"
                    >
                      <div className="glass-strong soft-shadow border border-[var(--glass-border)] p-4">
                        <div className="grid grid-cols-[1.15fr_0.85fr] gap-4">
                          <div className="grid grid-cols-2 gap-2">
                            {categories.map((category) => {
                              const Icon = categoryIcons[category.slug as keyof typeof categoryIcons];
                              return (
                                <Link
                                  key={category.slug}
                                  href={category.href}
                                  className="group flex items-start gap-2.5 rounded-xl border border-transparent p-3 transition-all hover:border-[var(--line)] hover:bg-[var(--surface)]"
                                >
                                  <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm", category.color)}>
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <span>
                                    <span className="block text-[11px] font-extrabold group-hover:text-[var(--jade)]">{category.title}</span>
                                    <span className="mt-1 block text-[9px] text-[var(--muted)]">{category.subtitle}</span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="rounded-xl bg-[#0d3f32] p-4 text-[#f5f1e4]">
                            <span className="flex items-center gap-1.5 text-[9px] font-bold text-[#dfbd70]">
                              <Sparkles className="h-3 w-3" /> پیشنهاد کتاب‌فروش
                            </span>
                            <p className="mt-2 font-display text-xl leading-relaxed">کتابی که به این فصل زندگی می‌آید</p>
                            <p className="mt-1 text-[9px] leading-5 text-white/60">«ملت عشق»؛ چهل قانون برای روزهایی که دنبال یک 시작 تازه‌ای.</p>
                            <Link href="/product/meltat-eshq" className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-[#dfbd70]">
                              دیدن کتاب <ArrowLeft className="h-3 w-3" />
                            </Link>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-[var(--line)] pt-3">
                          <div className="flex flex-wrap gap-1.5">
                            {educationStages.map((stage) => (
                              <Link
                                key={stage.title}
                                href={stage.href}
                                className="rounded-full border border-[var(--line)] px-2.5 py-1 text-[9px] font-semibold text-[var(--ink-soft)] transition-colors hover:border-[var(--gold)] hover:text-[var(--jade)]"
                              >
                                {stage.title}
                              </Link>
                            ))}
                          </div>
                          <Link href="/shop/educational" className="flex items-center gap-1 text-[9px] font-bold text-[var(--jade)]">
                            همه محصولات <ArrowLeft className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {navLinks.slice(0, 5).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-2.5 py-2 text-[11.5px] font-semibold transition-colors hover:text-[var(--jade)] xl:px-3",
                    isActive(link.href) ? "text-[var(--jade)]" : "text-[var(--ink-soft)]"
                  )}
                >
                  {link.label}
                  {isActive(link.href) ? (
                    <motion.span layoutId="nav-active" className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-[var(--gold)]" />
                  ) : null}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-0.5">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden h-9 w-40 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-3 text-[10px] text-[var(--muted)] transition-colors hover:border-[var(--gold)] xl:flex"
              >
                <Search className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span className="flex-1 text-right">جستجو...</span>
                <kbd className="rounded border border-[var(--line)] bg-[var(--surface)] px-1 py-0.5 text-[7px]">⌘K</kbd>
              </button>
              <button onClick={() => setSearchOpen(true)} className="icon-btn xl:hidden" aria-label="جستجو">
                <Search className="h-[18px] w-[18px]" />
              </button>
              <button onClick={toggle} className="icon-btn" aria-label={theme === "dark" ? "حالت روز" : "حالت شب"}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -40, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 40, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <Link href="/wishlist" className="icon-btn relative hidden sm:inline-flex" aria-label="لیست علاقه‌مندی‌ها">
                <Heart className="h-[18px] w-[18px]" />
                {wishlist.length > 0 ? (
                  <span className="absolute -left-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#b44b68] px-1 text-[8px] font-bold text-white">
                    {wishlist.length.toLocaleString("fa-IR")}
                  </span>
                ) : null}
              </Link>
              <button onClick={() => setCartOpen(true)} className="icon-btn relative" aria-label="سبد خرید">
                <ShoppingBag className="h-[18px] w-[18px]" />
                {count > 0 ? (
                  <span className="absolute -left-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--gold)] px-1 text-[8px] font-extrabold text-[#10221d]">
                    {count.toLocaleString("fa-IR")}
                  </span>
                ) : null}
              </button>
              <Link href="/admin" className="icon-btn hidden md:inline-flex" aria-label="پنل مدیریت">
                <UserRound className="h-[17px] w-[17px]" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { theme, toggle } = useTheme();
  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-[135] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 bg-[#04100c]/65 backdrop-blur-sm" onClick={onClose} aria-label="بستن منو" />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="glass-strong absolute inset-y-0 right-0 flex w-[86%] max-w-[370px] flex-col overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
              <Logo compact />
              <button onClick={onClose} className="icon-btn" aria-label="بستن منو">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 px-4 py-4">
              <nav className="space-y-0.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[12px] font-bold text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--jade)]"
                  >
                    {link.label}
                    <ArrowLeft className="h-3.5 w-3.5 text-[var(--muted)]" />
                  </Link>
                ))}
              </nav>

              <p className="mb-2 mt-5 px-3 text-[9px] font-bold tracking-wider text-[var(--muted)]">دنیای دارالفنون</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => {
                  const Icon = categoryIcons[category.slug as keyof typeof categoryIcons];
                  return (
                    <Link
                      key={category.slug}
                      href={category.href}
                      onClick={onClose}
                      className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3 transition-colors hover:border-[var(--gold)]"
                    >
                      <span className={cn("mb-2 grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-white", category.color)}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="block text-[11px] font-extrabold">{category.shortTitle}</span>
                      <span className="mt-0.5 block text-[8px] text-[var(--muted)]">{category.subtitle}</span>
                    </Link>
                  );
                })}
              </div>

              <p className="mb-2 mt-5 px-3 text-[9px] font-bold tracking-wider text-[var(--muted)]">میان‌برهای من</p>
              <div className="space-y-1">
                {[
                  { href: "/wishlist", label: "لیست علاقه‌مندی‌ها", icon: Heart },
                  { href: "/track", label: "پیگیری سفارش", icon: Truck },
                  { href: "/admin", label: "ورود همکاران", icon: UserRound },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11px] font-semibold text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface)]"
                  >
                    <item.icon className="h-4 w-4 text-[var(--gold)]" /> {item.label}
                  </Link>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-[var(--jade-soft)] p-3.5">
                <p className="text-[10px] font-bold text-[var(--jade)]">مشاوره کتاب و انتخاب هدیه</p>
                <p dir="ltr" className="mt-1 text-right text-[12px] font-extrabold text-[var(--jade)]">{SITE.mobile}</p>
                <p className="mt-1 text-[8px] text-[var(--muted)]">{SITE.hours}</p>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--line)] px-3 py-2">
                <span className="text-[10px] font-semibold text-[var(--ink-soft)]">حالت {theme === "dark" ? "روز" : "شب"}</span>
                <button onClick={toggle} className="icon-btn h-8 w-8" aria-label="تغییر تم">
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between px-2 pb-4 text-[9px] text-[var(--muted)]">
                <span>دارالفنون · کتاب، تحریر، هنر</span>
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-[var(--jade)]">
                  <InstagramIcon className="h-3.5 w-3.5" /> {SITE.instagramHandle}
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
