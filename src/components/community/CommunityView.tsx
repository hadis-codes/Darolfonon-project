"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CornerDownLeft,
  Flame,
  Heart,
  LoaderCircle,
  MessageSquareQuote,
  PenLine,
  Quote,
  Search,
  Send,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import type { ReviewView } from "@/lib/types";
import { cn, formatDate, initials } from "@/lib/utils";

type Stats = { members: number; reviews: number; average: number; books: number };

export function CommunityView({ initialReviews, stats }: { initialReviews: ReviewView[]; stats: Stats }) {
  const [reviews, setReviews] = useState<ReviewView[]>(initialReviews);
  const [filter, setFunnel] = useState<"all" | "five" | "replied" | "popular">("all");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const term = search.trim();
    return reviews.filter((review) => {
      if (filter === "five" && review.rating < 5) return false;
      if (filter === "replied" && !review.replies.length) return false;
      if (filter === "popular" && review.likes < 20) return false;
      if (term) {
        const haystack = [review.bookTitle, review.authorName, review.summary, review.body].join(" ");
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [reviews, filter, search]);

  const like = async (id: string) => {
    if (liked[id]) return;
    setLiked((prev) => ({ ...prev, [id]: true }));
    setReviews((prev) => prev.map((review) => (review.id === id ? { ...review, likes: review.likes + 1 } : review)));
    try {
      await fetch(`/api/reviews/${id}/like`, { method: "POST" });
    } catch {
      /* optimistic */
    }
  };

  const addReview = (review: ReviewView) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#062b22] via-[#0d4638] to-[#1d6b55] text-[#f3f0e3]">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 left-[8%] h-96 w-96 rounded-full border border-white/10" />
          <Quote className="absolute left-[12%] top-10 h-32 w-32 text-[#dfbd70] opacity-[0.07]" />
          <div className="absolute right-[32%] top-[24%] h-2 w-2 rounded-full bg-[#dfbd70] shadow-[0_0_24px_#dfbd70]" />
        </div>
        <div className="container-page relative py-10 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dfbd70]/30 bg-[#dfbd70]/10 px-3 py-1.5 text-[9px] font-bold text-[#efd99f] backdrop-blur">
                <Users className="h-3 w-3" /> باشگاه کتاب‌خوان‌های دارالفنون
              </span>
              <h1 className="mt-4 font-display text-[2.8rem] leading-[1.15] sm:text-[4.2rem]">
                اینجا کتاب‌ها
                <br />
                <span className="text-[#dfbd70]">زنده</span> می‌مانند
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[11px] leading-7 text-white/60 sm:text-xs">
                تجربه‌ی خواندن مشترک، نقدهای صادقانه و پاسخ‌های واقعی فروشنده. آخرین کتابی که خواندی را با ما و بقیه‌ی اعضا تقسیم کن؛
                شاید انتخاب بعدی کسی از همین‌جا شروع شود.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Link href="#write-review" className="btn btn-gold !py-2.5 text-[10px]">
                  <PenLine className="h-3.5 w-3.5" /> نوشتن تجربه‌ی خواندن
                </Link>
                <Link href="#wall" className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-bold text-white/75 transition-colors hover:border-[#dfbd70]/60 hover:text-white">
                  دیدن دیوار نظرات <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { icon: Users, value: stats.members, label: "عضو باشگاه", suffix: "+" },
                { icon: MessageSquareQuote, value: stats.reviews, label: "تجربه‌ی ثبت‌شده", suffix: "" },
                { icon: Star, value: stats.average, label: "میانگین امتیاز", suffix: "" },
                { icon: BookOpen, value: stats.books, label: "کتاب معرفی‌شده", suffix: "" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-md">
                  <item.icon className="h-4 w-4 text-[#dfbd70]" />
                  <p className="mt-3 font-display text-3xl leading-none">
                    {item.value.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}
                    <span className="mr-0.5 text-sm">{item.suffix}</span>
                  </p>
                  <p className="mt-1.5 text-[8.5px] text-white/50">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Flame, title: "چالش ۱۲ کتاب در ۱۲ ماه", text: "هر ماه یک کتاب؛ از رمان تا روان‌شناسی. پیشرفت ماه را با بقیه به اشتراک بگذار." },
              { icon: Sparkles, title: "پاسخ واقعی فروشنده", text: "زیر نظرت، کتاب‌دار دارالفنون جواب می‌دهد و انتخاب بعدی را پیشنهاد می‌کند." },
              { icon: Heart, title: "قفسه‌ی مشترک", text: "کتاب‌هایی که بیشترین پسند را دارند، در قفسه‌ی پیشنهادی این ماه می‌آیند." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#dfbd70]/15 text-[#dfbd70]">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-extrabold text-white/85">{item.title}</p>
                  <p className="mt-1 text-[8.5px] leading-5 text-white/45">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-page py-8 sm:py-10">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <div id="wall">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="eyebrow mb-2">دیوار خواندن</span>
                <h2 className="font-display text-2xl sm:text-3xl">تجربه‌های تازه‌ی اعضا</h2>
              </div>
              <div className="relative">
                <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="جستجو در کتاب‌ها و نظرها..."
                  className="field !w-full !py-2.5 !pr-9 !text-[10px] sm:!w-60"
                  aria-label="جستجو در نظرات باشگاه"
                />
              </div>
            </div>

            <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
              {[
                { id: "all" as const, label: "همه‌ی تجربه‌ها" },
                { id: "five" as const, label: "پنج ستاره‌ها" },
                { id: "replied" as const, label: "پاسخ فروشنده دارد" },
                { id: "popular" as const, label: "محبوب‌ترین‌ها" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFunnel(tab.id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-[9.5px] font-bold transition-all",
                    filter === tab.id
                      ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]"
                      : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--gold)]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filtered.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <AnimatePresence initial={false}>
                  {filtered.map((review) => (
                    <motion.article
                      key={review.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      className="surface group relative flex h-full flex-col overflow-hidden rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--gold)]"
                    >
                      <Quote className="absolute -left-1 -top-2 h-16 w-16 text-[var(--gold)] opacity-[0.07]" />
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="line-clamp-1 font-display text-lg leading-7 text-[var(--ink)]">{review.bookTitle}</h3>
                          <p className="mt-0.5 line-clamp-1 text-[8px] text-[var(--muted)]">{review.bookPublisher}</p>
                        </div>
                        <div className="flex shrink-0 gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={cn("h-2.5 w-2.5", i < review.rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
                          ))}
                        </div>
                      </div>
                      {review.summary ? (
                        <p className="mt-3 line-clamp-2 text-[10px] font-semibold leading-5 text-[var(--ink-soft)]">«{review.summary}»</p>
                      ) : null}
                      <p className="mt-2 line-clamp-3 text-[9.5px] leading-5 text-[var(--muted)]">{review.body}</p>

                      {review.replies.length ? (
                        <div className="mt-3 rounded-xl border-r-2 border-[var(--gold)] bg-[var(--gold-soft)]/40 px-2.5 py-2 dark:bg-[var(--gold-soft)]/20">
                          <p className="flex items-center gap-1 text-[7.5px] font-bold text-[var(--gold)]">
                            <CornerDownLeft className="h-2.5 w-2.5" /> پاسخ دارالفنون
                          </p>
                          <p className="mt-1 line-clamp-2 text-[8.5px] leading-4 text-[var(--ink-soft)]">{review.replies[0].body}</p>
                        </div>
                      ) : null}

                      <div className="mt-auto flex items-center gap-2 border-t border-[var(--line)] pt-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#145a47] to-[#0d3f32] text-[8px] font-bold text-[#f5edda]">
                          {initials(review.authorName)}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[8.5px] font-bold">{review.authorName}</p>
                          <p className="text-[7px] text-[var(--muted)]">{formatDate(review.createdAt)}</p>
                        </div>
                        <button
                          onClick={() => like(review.id)}
                          className={cn("flex items-center gap-1 rounded-full px-2 py-1 text-[8px] font-bold transition-colors", liked[review.id] ? "bg-[#fbe9ed] text-[#b44b68] dark:bg-[#351b23]" : "text-[var(--muted)] hover:text-[#b44b68]")}
                        >
                          <Heart className={cn("h-3 w-3", liked[review.id] && "fill-current")} /> {review.likes.toLocaleString("fa-IR")}
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-5 py-14 text-center">
                <MessageSquareQuote className="h-8 w-8 text-[var(--muted)] opacity-50" />
                <p className="mt-3 text-sm font-bold">با این فیلتر چیزی پیدا نشد</p>
                <p className="mt-1 text-[10px] text-[var(--muted)]">فیلتر را عوض کن یا خودت اولین تجربه را ثبت کن.</p>
              </div>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <ReviewForm onCreated={addReview} />

            <div className="surface rounded-2xl p-4">
              <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" /> قفسه‌ی این ماه
              </h3>
              <div className="mt-3 space-y-2.5">
                {[
                  { title: "ملت عشق", note: "برای روزهایی که دنبال یک شروع تازه‌ای", href: "/product/meltat-eshq" },
                  { title: "اثر مرکب", note: "با یک دفتر پلنر، عادت‌های کوچک را بساز", href: "/product/asar-morakab" },
                  { title: "کتابخانه نیمه‌شب", note: "برای شب‌هایی که ذهن آرام نمی‌گیرد", href: "/product/ketabkhane-nimeshab" },
                ].map((book, index) => (
                  <Link key={book.title} href={book.href} className="group flex items-start gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-2.5 transition-colors hover:border-[var(--gold)]">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] font-display text-[10px] text-[#7b5a20] dark:text-[#e8c97d]">
                      {(index + 1).toLocaleString("fa-IR")}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold group-hover:text-[var(--jade)]">{book.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-[8px] text-[var(--muted)]">{book.note}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0d3f32] p-4 text-[#f4efdf]">
              <p className="text-[9px] font-bold text-[#dfbd70]">باشگاه در اینستاگرام</p>
              <p className="mt-2 font-display text-xl leading-relaxed">عکس کتابت را با هشتگ دارالفنون بفرست</p>
              <p className="mt-1.5 text-[8.5px] leading-5 text-white/50">هر ماه سه تجربه‌ی منتخب، هدیه‌ی کوچک دارالفنون می‌گیرند.</p>
              <a href="https://instagram.com/hadis.carbon" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-[#dfbd70]">
                @hadis.carbon <ArrowLeft className="h-3 w-3" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ReviewForm({ onCreated }: { onCreated: (review: ReviewView) => void }) {
  const [bookTitle, setBookTitle] = useState("");
  const [bookPublisher, setBookPublisher] = useState("");
  const [summary, setSummary] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [sending, setSending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (bookTitle.trim().length < 2) return toast.error("نام کتاب را بنویس");
    if (authorName.trim().length < 2) return toast.error("نامت را بنویس");
    if (body.trim().length < 8) return toast.error("تجربه‌ات را کمی کامل‌تر بنویس");
    setSending(true);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookTitle: bookTitle.trim(),
          bookPublisher: bookPublisher.trim() || null,
          summary: summary.trim() || null,
          authorName: authorName.trim(),
          body: body.trim(),
          rating,
        }),
      });
      const data = (await response.json()) as { review?: ReviewView; error?: string };
      if (!response.ok || !data.review) throw new Error(data.error ?? "failed");
      onCreated(data.review);
      setBookTitle("");
      setBookPublisher("");
      setSummary("");
      setBody("");
      toast.success("تجربه‌ات روی دیوار باشگاه نشست", { description: "ممنون که با بقیه تقسیم کردی." });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ثبت تجربه انجام نشد");
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="write-review" onSubmit={submit} className="surface scroll-mt-28 rounded-2xl p-4">
      <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold">
        <PenLine className="h-3.5 w-3.5 text-[var(--gold)]" /> تجربه‌ات را بنویس
      </h3>
      <p className="mt-1 text-[8.5px] leading-5 text-[var(--muted)]">لازم نیست از دارالفنون خریده باشی؛ فقط خوانده باشی کافی است.</p>

      <div className="mt-3 space-y-2.5">
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">نام کتاب</span>
          <input value={bookTitle} onChange={(event) => setBookTitle(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="مثلاً ملت عشق" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">ناشر (اختیاری)</span>
          <input value={bookPublisher} onChange={(event) => setBookPublisher(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="نشر ققنوس" />
        </label>
        <div>
          <span className="mb-1 block text-[8.5px] font-semibold">امتیاز</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((score) => (
              <button key={score} type="button" onClick={() => setRating(score)} aria-label={`${score} ستاره`} className="transition-transform hover:scale-110">
                <Star className={cn("h-5 w-5", score <= rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">یک جمله از حس‌وحال کتاب</span>
          <input value={summary} onChange={(event) => setSummary(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="مثلاً: آرام و ماندگار" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">تجربه‌ی تو</span>
          <textarea value={body} onChange={(event) => setBody(event.target.value)} rows={4} className="field resize-none !py-2.5 !text-[10px] leading-6" placeholder="از خواندنش بنویس..." />
        </label>
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">نام تو</span>
          <input value={authorName} onChange={(event) => setAuthorName(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="مثلاً هستی" />
        </label>
      </div>

      <button disabled={sending} className="btn btn-primary mt-3 w-full !py-2.5 !text-[10px] disabled:opacity-60">
        {sending ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
        ثبت روی دیوار باشگاه
      </button>
      <p className="mt-2 flex items-center gap-1 text-[7.5px] text-[var(--muted)]">
        <Check className="h-2.5 w-2.5 text-[var(--jade)]" /> پس از ثبت، فروشنده هم می‌تواند پاسخ دهد.
      </p>
    </form>
  );
}
