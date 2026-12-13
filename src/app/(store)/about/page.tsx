import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Bookmark,
  Brush,
  Clock3,
  Heart,
  Leaf,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Sprout,
  Truck,
  Users,
} from "lucide-react";
import { InstagramIcon } from "@/components/brand/InstagramIcon";
import { ContactForm } from "@/components/about/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE, categories } from "@/lib/constants";
import { shippingMethods, formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "درباره دارالفنون",
  description: "داستان دارالفنون، ارزش‌ها، شرایط ارسال و بازگشت کالا و راه‌های تماس با ما.",
};

const values = [
  { icon: BadgeCheck, title: "انتخاب، نه انبار", text: "هر محصول را قبل از قرار گرفتن در قفسه بررسی می‌کنیم؛ کیفیت و تجربه‌ی استفاده مهم‌تر از تعداد است." },
  { icon: Users, title: "مشاوره‌ی واقعی", text: "برای انتخاب کتاب کمک‌درسی یا هدیه، تیم ما کنارت است؛ نه یک الگوریتم تنها." },
  { icon: Leaf, title: "بسته‌بندی مسئولانه", text: "تا جای ممکن از بسته‌بندی بازیافتی و مواد کم‌ضرر استفاده می‌کنیم." },
  { icon: Heart, title: "از کلمه تا رنگ", text: "از کتابی که مسیر درس را روشن می‌کند تا رنگی که یک ایده را زنده می‌کند، همه اینجا کنار هم‌اند." },
];

const milestones = [
  { year: "۱۳۹۶", title: "یک قفسه کوچک", text: "دارالفنون با یک قفسه کتاب کمک‌درسی و چند دفتر شروع شد." },
  { year: "۱۴۰۰", title: "دنیای تحریر و هنر", text: "لوازم‌التحریر و لوازم هنری به انتخاب‌های ما اضافه شد." },
  { year: "۱۴۰۳", title: "باشگاه کتاب‌خوان‌ها", text: "جامعه‌ای از خوانندگان شکل گرفت که تجربه‌هایشان را تقسیم می‌کنند." },
  { year: "۱۴۰۵", title: "فروشگاه آنلاین", text: "حالا همه‌ی این تجربه، با یک کلیک در دسترس توست." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#082f25] via-[#0d4638] to-[#1b634f] text-[#f4f0e2]">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 right-[8%] h-80 w-80 rounded-full border border-white/10" />
          <BookOpen className="absolute left-[10%] top-1/2 h-40 w-40 -translate-y-1/2 text-[#dfbd70] opacity-[0.06]" strokeWidth={1} />
          <Brush className="absolute bottom-8 right-[26%] h-20 w-20 rotate-12 text-[#dfbd70] opacity-[0.08]" strokeWidth={1} />
        </div>
        <div className="container-page relative py-12 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dfbd70]/30 bg-[#dfbd70]/10 px-3 py-1.5 text-[9px] font-bold text-[#efd99f]">
                <Sparkles className="h-3 w-3" /> داستان دارالفنون
              </span>
              <h1 className="mt-4 font-display text-[2.9rem] leading-[1.15] sm:text-[4.4rem]">
                از یک قفسه
                <br />
                تا یک <span className="text-[#dfbd70]">دنیای یادگیری</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[11px] leading-7 text-white/60 sm:text-xs">
                دارالفنون جایی است برای کسانی که یاد می‌گیرند، می‌نویسند و می‌سازند. تلاش ما این است که انتخاب کتاب و ابزار،
                ساده‌تر و دلچسب‌تر شود؛ از مهد کودک تا دانشگاه، از دفتر یادداشت تا بوم نقاشی.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link href="/shop" className="btn btn-gold !py-2.5 !text-[10px]">دیدن فروشگاه <ArrowLeft className="h-3.5 w-3.5" /></Link>
                <Link href="#contact" className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-bold text-white/75 transition-colors hover:border-[#dfbd70]/60 hover:text-white">
                  تماس با ما <MessageCircle className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative rounded-[2rem] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-[#f3e4b8]">دارالفنون</span>
                  <span className="rounded-full border border-[#dfbd70]/40 px-2 py-1 text-[7px] tracking-widest text-[#dfbd70]">۱۴۰۵</span>
                </div>
                <div className="mt-5 space-y-3">
                  {categories.map((category, index) => (
                    <div key={category.slug} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                      <span className={`grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                        <span className="text-[9px] font-bold">{(index + 1).toLocaleString("fa-IR")}</span>
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[9px] font-bold text-white/85">{category.title}</p>
                        <p className="mt-0.5 text-[7.5px] text-white/40">{category.subtitle}</p>
                      </div>
                      <ArrowLeft className="h-3 w-3 text-white/30" />
                    </div>
                  ))}
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-center text-[8px] text-white/40">کتاب · تحریر · هنر · برای هر مسیر یادگیری</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { value: "۴۵+", label: "محصول منتخب" },
              { value: "۲۴۰۰+", label: "عضو باشگاه" },
              { value: "۴", label: "دنیای خرید" },
              { value: "۷ روز", label: "ضمانت بازگشت" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-center">
                <p className="font-display text-2xl text-[#f3e4b8]">{item.value}</p>
                <p className="mt-1 text-[8px] text-white/45">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page section-pad">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative">
              <div className="surface relative overflow-hidden rounded-[2rem] p-6">
                <div className="hero-grid absolute inset-0 opacity-50" />
                <div className="relative flex flex-col items-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--jade-soft)] text-[var(--jade)]">
                    <Bookmark className="h-7 w-7" />
                  </span>
                  <p className="mt-4 font-display text-2xl leading-relaxed">«کتاب، فقط کاغذ نیست؛ یک تجربه است.»</p>
                  <p className="mt-2 max-w-xs text-[9.5px] leading-6 text-[var(--muted)]">
                    ما با همین باور انتخاب می‌کنیم؛ از ترجمه و کاغذ تا جلد و بسته‌بندی.
                  </p>
                  <span className="mt-4 text-[9px] font-bold text-[var(--gold)]">— تیم دارالفنون</span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { icon: PackageCheck, label: "بسته‌بندی ایمن" },
                  { icon: ShieldCheck, label: "ضمانت اصالت" },
                  { icon: Truck, label: "ارسال سراسری" },
                ].map((item) => (
                  <div key={item.label} className="glass flex flex-col items-center rounded-xl px-2 py-3 text-center">
                    <item.icon className="h-4 w-4 text-[var(--gold)]" />
                    <p className="mt-1.5 text-[8px] font-bold">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="eyebrow mb-3">داستان ما</span>
            <h2 className="section-title">جایی که انتخاب‌ها <span className="text-gradient-gold">معنا</span> دارند</h2>
            <div className="mt-4 space-y-3 text-pretty text-[11px] leading-7 text-[var(--ink-soft)]">
              <p>
                دارالفنون از یک فروشگاه کوچک کتاب کمک‌درسی شروع شد. خیلی زود فهمیدیم دانش‌آموزها فقط به کتاب نیاز ندارند؛
                به دفتری که دوستش داشته باشند، خودکاری که راحت بنویسد و رنگ‌هایی که ایده‌شان را زنده کند.
              </p>
              <p>
                امروز چهار دنیای کتاب کمک‌درسی، کتاب غیردرسی، لوازم‌التحریر و لوازم هنری را در یک جا جمع کرده‌ایم. اما
                مهم‌ترین بخش کار، همان گفت‌وگویی است که با تو داریم: چه می‌خوانی، چه می‌سازی و برای چه مسیری آماده می‌شوی.
              </p>
              <p>
                هر محصولی که در قفسه‌ی دارالفنون می‌بینی، از میان گزینه‌های مختلف انتخاب شده است. ما به «پرفروش بودن» تنها
                بسنده نمی‌کنیم؛ کیفیت، دوام و تجربه‌ی روزمره هم مهم است.
              </p>
            </div>

            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {milestones.map((item) => (
                <div key={item.year} className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3">
                  <span className="font-display text-lg text-[var(--gold)]">{item.year}</span>
                  <p className="mt-1 text-[10px] font-bold">{item.title}</p>
                  <p className="mt-1 text-[8.5px] leading-5 text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--bg-soft)] section-pad">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="ارزش‌های ما"
              title={<>چیزهایی که <span className="text-gradient-gold">تغییر نمی‌کنند</span></>}
              description="ممکن است محصولات و قیمت‌ها تغییر کنند، اما این چهار اصل همیشه همراه ما هستند."
              align="center"
            />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.06}>
                <article className="surface h-full rounded-2xl p-4 transition-all hover:-translate-y-1 hover:border-[var(--gold)]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--jade-soft)] text-[var(--jade)]">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 text-[12px] font-extrabold">{value.title}</h3>
                  <p className="mt-1.5 text-[9.5px] leading-6 text-[var(--muted)]">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="shipping" className="container-page section-pad scroll-mt-24">
        <Reveal>
          <SectionHeading
            eyebrow="ارسال و تحویل"
            title={<>سفارشت چطور <span className="text-gradient-gold">می‌رسد؟</span></>}
            description="روش ارسال را خودت انتخاب می‌کنی. برای خریدهای بالای ۱,۵۰۰,۰۰۰ تومان، ارسال رایگان است."
          />
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {shippingMethods.map((method, index) => (
            <Reveal key={method.id} delay={index * 0.06}>
              <div className="surface h-full rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--gold)]">
                    {method.id === "pickup" ? <Clock3 className="h-4 w-4" /> : method.id === "courier" ? <Truck className="h-4 w-4" /> : <PackageCheck className="h-4 w-4" />}
                  </span>
                  <span className="text-[10px] font-extrabold">{method.cost === 0 ? "رایگان" : `${formatPrice(method.cost)} تومان`}</span>
                </div>
                <h3 className="mt-3 text-[12px] font-extrabold">{method.title}</h3>
                <p className="mt-1 text-[9px] leading-5 text-[var(--muted)]">{method.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold"><Truck className="h-3.5 w-3.5 text-[var(--gold)]" /> زمان‌بندی ارسال</p>
            <ul className="mt-2 space-y-1.5 text-[9px] leading-5 text-[var(--muted)]">
              <li>• سفارش‌های ثبت‌شده تا ساعت ۱۴، همان روز آماده‌سازی می‌شوند.</li>
              <li>• ارسال پستی معمولاً ۲ تا ۴ روز کاری زمان می‌برد.</li>
              <li>• پیک موتوری فقط برای تهران و در ساعات کاری فعال است.</li>
              <li>• کد رهگیری پس از تحویل به پست، در صفحه‌ی سفارش ثبت می‌شود.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold"><Sprout className="h-3.5 w-3.5 text-[var(--gold)]" /> بسته‌بندی دارالفنون</p>
            <p className="mt-2 text-[9px] leading-6 text-[var(--muted)]">
              کتاب‌ها با پوشش محافظ و مواد بازیافتی بسته‌بندی می‌شوند. برای سفارش‌های هدیه، می‌توانی در یادداشت سفارش
              درخواست کادوپیچ بدهی. یک بوکمارک کوچک هم مهمان همیشگی بسته‌هاست.
            </p>
          </div>
        </div>
      </section>

      <section id="returns" className="bg-[var(--bg-soft)] section-pad scroll-mt-24">
        <div className="container-page grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="eyebrow mb-3">بازگشت کالا</span>
            <h2 className="section-title">خرید بدون <span className="text-gradient-gold">نگرانی</span></h2>
            <p className="mt-3 text-[11px] leading-7 text-[var(--muted)]">
              اگر کتاب یا محصولی مطابق انتظارت نبود، تا ۷ روز بعد از تحویل می‌توانی درخواست بازگشت ثبت کنی. تیم ما شرایط را
              بررسی می‌کند و در سریع‌ترین زمان پاسخ می‌دهد.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--jade-soft)] px-3 py-2.5 text-[9px] font-semibold text-[var(--jade)]">
              <RotateCcw className="h-4 w-4" /> بازگشت تا ۷ روز · بررسی کارشناسی · بازگشت وجه تا ۷۲ ساعت کاری
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { title: "شرایط پذیرش", text: "کالا باید در بسته‌بندی اولیه و بدون آسیب باشد. برای کتاب، نوشته یا پارگی صفحه‌ها بررسی می‌شود." },
                { title: "هزینه ارسال بازگشت", text: "در صورت ایراد کالا، هزینه‌ی ارسال بازگشت با دارالفنون است. در انصراف شخصی، هزینه با خریدار." },
                { title: "کالاهای غیرقابل بازگشت", text: "لوازم هنری بازشده و مواد مصرفی (رنگ، چسب و...) به دلیل مسائل بهداشتی قابل بازگشت نیستند." },
                { title: "روند ثبت درخواست", text: "از صفحه‌ی پیگیری سفارش یا تماس با پشتیبانی، شماره سفارش و دلیل بازگشت را اعلام کن." },
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-4">
                  <p className="text-[10px] font-extrabold">{item.title}</p>
                  <p className="mt-1.5 text-[9px] leading-6 text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="container-page section-pad scroll-mt-24">
        <Reveal>
          <SectionHeading
            eyebrow="تماس با ما"
            title={<>یک گفت‌وگوی <span className="text-gradient-gold">خوب</span> شروع کنیم</>}
            description="برای مشاوره انتخاب کتاب، پیگیری سفارش یا همکاری، از هر راهی که راحت‌تری با ما در تماس باش."
          />
        </Reveal>
        <div className="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3">
            <div className="surface rounded-2xl p-4">
              <ul className="space-y-3 text-[9.5px] leading-6 text-[var(--ink-soft)]">
                <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" /> {SITE.address}</li>
                <li className="flex items-start gap-2.5"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" /> {SITE.hours}</li>
                <li><a href={SITE.phoneHref} className="flex items-center gap-2.5 hover:text-[var(--jade)]"><Phone className="h-4 w-4 shrink-0 text-[var(--gold)]" /> <span dir="ltr">{SITE.phone}</span> <span className="text-[7.5px] text-[var(--muted)]">فروشگاه</span></a></li>
                <li><a href={SITE.mobileHref} className="flex items-center gap-2.5 hover:text-[var(--jade)]"><Phone className="h-4 w-4 shrink-0 text-[var(--gold)]" /> <span dir="ltr">{SITE.mobile}</span> <span className="text-[7.5px] text-[var(--muted)]">همراه</span></a></li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1.5 text-[8.5px] font-semibold text-[var(--ink-soft)] hover:border-[var(--gold)]">
                  <InstagramIcon className="h-3 w-3" /> {SITE.instagramHandle}
                </a>
                <a href={SITE.rubika} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1.5 text-[8.5px] font-semibold text-[var(--ink-soft)] hover:border-[var(--gold)]">
                  <MessageCircle className="h-3 w-3" /> روبیکا
                </a>
                <a href={SITE.eitaa} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1.5 text-[8.5px] font-semibold text-[var(--ink-soft)] hover:border-[var(--gold)]">
                  <Send className="h-3 w-3" /> ایتا
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-[#0d3f32] p-4 text-[#f4efdf]">
              <div className="hero-grid absolute inset-0 opacity-20" />
              <div className="relative">
                <p className="text-[9px] font-bold text-[#dfbd70]">مشاوره‌ی انتخاب کتاب</p>
                <p className="mt-1.5 text-[9px] leading-6 text-white/60">
                  برای پایه‌ی تحصیلی، علاقه یا هدیه‌ای خاص مطمئن نیستی؟ شماره‌ات را بگذار؛ کتاب‌دار ما تماس می‌گیرد.
                </p>
                <Link href="/community" className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-[#dfbd70]">
                  یا از باشگاه کتاب‌خوان‌ها بپرس <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
