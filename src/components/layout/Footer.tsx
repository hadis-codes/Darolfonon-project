import Link from "next/link";
import {
  Bookmark,
  Brush,
  Clock3,
  MapPin,
  MessageCircle,
  NotebookPen,
  Palette,
  Paperclip,
  PenLine,
  Phone,
  Ruler,
  Scissors,
  Send,
  Sparkles,
} from "lucide-react";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { SITE } from "@/lib/constants";

const decorativeIcons = [
  { Icon: PenLine, className: "right-[4%] top-[20%] h-10 w-10 rotate-[-20deg]" },
  { Icon: Palette, className: "right-[18%] bottom-[15%] h-14 w-14 rotate-[12deg]" },
  { Icon: Bookmark, className: "left-[8%] top-[18%] h-12 w-12 rotate-[15deg]" },
  { Icon: Ruler, className: "left-[24%] bottom-[10%] h-10 w-10 rotate-[-18deg]" },
  { Icon: Paperclip, className: "right-[34%] top-[12%] h-7 w-7 rotate-[26deg]" },
  { Icon: Brush, className: "left-[38%] top-[24%] h-9 w-9 rotate-[-12deg]" },
  { Icon: NotebookPen, className: "left-[4%] bottom-[36%] h-11 w-11 rotate-[8deg]" },
  { Icon: Scissors, className: "right-[8%] bottom-[42%] h-7 w-7 rotate-[-8deg]" },
];

const shopLinks = [
  { href: "/shop/educational", label: "کتاب‌های کمک‌درسی" },
  { href: "/shop/books", label: "کتاب غیردرسی" },
  { href: "/shop/stationery", label: "لوازم‌التحریر" },
  { href: "/shop/art", label: "لوازم هنری" },
  { href: "/shop/educational?resourceType=%D8%AC%D9%85%D8%B9%E2%80%8C%D8%A8%D9%86%D8%AF%DB%8C", label: "جمع‌بندی کنکور" },
];

const serviceLinks = [
  { href: "/track", label: "پیگیری سفارش" },
  { href: "/wishlist", label: "لیست علاقه‌مندی" },
  { href: "/about#shipping", label: "شرایط ارسال" },
  { href: "/about#returns", label: "بازگشت کالا" },
  { href: "/community", label: "باشگاه کتاب‌خوان‌ها" },
  { href: "/about", label: "درباره دارالفنون" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-[#0a2e25] text-[#e9efe5]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(900px_400px_at_80%_-20%,rgba(196,147,59,.16),transparent_60%),radial-gradient(700px_500px_at_10%_100%,rgba(80,154,131,.15),transparent_60%)]" />
        <div className="hero-grid absolute inset-0 opacity-20" />
        {decorativeIcons.map(({ Icon, className }, index) => (
          <Icon key={index} className={`absolute text-[#dfbd70] opacity-[0.09] ${className}`} strokeWidth={1.2} />
        ))}
      </div>

      <div className="relative border-b border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-5 py-8 sm:flex-row sm:items-center sm:py-10">
          <div>
            <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#dfbd70]">
              <Sparkles className="h-3.5 w-3.5" /> نامه‌های دارالفنون
            </span>
            <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">هر ماه، یک فهرست تازه برای خواندن و ساختن.</h2>
            <p className="mt-2 max-w-xl text-[10px] leading-5 text-white/55">معرفی کتاب‌های تازه، دفترهای دلچسب و ایده‌های کوچک برای روزهای خلاق. بدون تبلیغات پیوسته.</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      <div className="container-page relative grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr] lg:gap-10">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[11px] leading-7 text-white/55">
            از مهد کودک تا دانشگاه؛ کتاب، لوازم‌التحریر و لوازم هنری. تلاش می‌کنیم انتخاب‌ها را آسان‌تر و روزهای یادگیری را دلچسب‌تر کنیم.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={SITE.instagram} target="_blank" rel="noreferrer" className="social-link" aria-label="اینستاگرام دارالفنون">
              <InstagramIcon className="h-3.5 w-3.5" /> {SITE.instagramHandle}
            </a>
            <a href={SITE.rubika} target="_blank" rel="noreferrer" className="social-link" aria-label="روبیکا">
              <MessageCircle className="h-3.5 w-3.5" /> روبیکا
            </a>
            <a href={SITE.eitaa} target="_blank" rel="noreferrer" className="social-link" aria-label="ایتا">
              <Send className="h-3.5 w-3.5" /> ایتا
            </a>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#dfbd70]/20 bg-[#dfbd70]/10 px-3 py-2 text-[9px] text-[#e5ce94]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#dfbd70]" />
            بسته‌بندی سازگار با محیط زیست
          </div>
        </div>

        <FooterColumn title="فروشگاه" links={shopLinks} />
        <FooterColumn title="خدمات مشتریان" links={serviceLinks} />

        <div>
          <h3 className="mb-4 text-[11px] font-extrabold tracking-wide text-[#e5ce94]">دارالفنون کجاست؟</h3>
          <ul className="space-y-3 text-[10.5px] leading-6 text-white/60">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dfbd70]" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#dfbd70]" />
              <span>{SITE.hours}</span>
            </li>
            <li>
              <a href={SITE.phoneHref} className="flex items-center gap-2.5 transition-colors hover:text-[#e5ce94]">
                <Phone className="h-4 w-4 shrink-0 text-[#dfbd70]" />
                <span dir="ltr">{SITE.phone}</span>
                <span className="text-[8px] text-white/30">فروشگاه</span>
              </a>
            </li>
            <li>
              <a href={SITE.mobileHref} className="flex items-center gap-2.5 transition-colors hover:text-[#e5ce94]">
                <Phone className="h-4 w-4 shrink-0 text-[#dfbd70]" />
                <span dir="ltr">{SITE.mobile}</span>
                <span className="text-[8px] text-white/30">همراه</span>
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-2">
            <span className="rounded-md bg-white/90 px-2 py-1 text-[7px] font-extrabold text-[#0a2e25]">پرداخت امن</span>
            <span className="rounded-md border border-white/15 px-2 py-1 text-[7px] font-bold text-white/60">درگاه آزمایشی</span>
            <span className="rounded-md border border-white/15 px-2 py-1 text-[7px] font-bold text-white/60">ارسال سراسر کشور</span>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-4 text-[8.5px] text-white/35 sm:flex-row">
          <p>© ۱۴۰۵ دارالفنون. تمامی حقوق محفوظ است.</p>
          <p className="flex items-center gap-1.5">
            ساخته‌شده با <span className="text-[#dfbd70]">♥</span> برای دوستداران کتاب و هنر
            <span className="mx-1 h-2.5 w-px bg-white/15" />
            <Link href="/admin/login" className="transition-colors hover:text-white/70">ورود مدیران</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-[11px] font-extrabold tracking-wide text-[#e5ce94]">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="group inline-flex items-center gap-1.5 text-[10.5px] text-white/55 transition-colors hover:text-[#e5ce94]">
              <span className="h-px w-0 bg-[#dfbd70] transition-all group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
