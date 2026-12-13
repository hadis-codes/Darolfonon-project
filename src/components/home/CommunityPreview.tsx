import Link from "next/link";
import { ArrowLeft, Heart, MessageCircle, Quote, Sparkles, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReviewView } from "@/lib/types";
import { initials } from "@/lib/utils";

export function CommunityPreview({ reviews }: { reviews: ReviewView[] }) {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-soft)] section-pad">
      <div className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#c4933b]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#145a47]/10 blur-3xl" />
      </div>
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            eyebrow="باشگاه کتاب‌خوان‌های دارالفنون"
            title={<>کتاب‌هایی که <span className="text-gradient-gold">با هم</span> خوانده‌ایم</>}
            description="اینجا فقط خرید کتاب نیست؛ جای تعریف کردن، نقد کردن و پیدا کردن دوست‌های هم‌ذوق است. نظرت را بنویس، فروشنده هم جواب می‌دهد."
            href="/community"
            linkLabel="ورود به باشگاه"
          />
        </Reveal>

        <div className="grid gap-3 md:grid-cols-3">
          {reviews.slice(0, 3).map((review, index) => (
            <Reveal key={review.id} delay={index * 0.08}>
              <article className="glass group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold)]">
                <Quote className="absolute -left-2 -top-3 h-20 w-20 text-[var(--gold)] opacity-[0.07]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3 w-3 ${i < review.rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]"}`} />
                    ))}
                  </div>
                  <span className="rounded-full bg-[var(--jade-soft)] px-2 py-1 text-[7.5px] font-bold text-[var(--jade)]">تجربه‌ی خواندن</span>
                </div>
                <h3 className="mt-3 font-display text-xl leading-relaxed text-[var(--ink)]">{review.bookTitle}</h3>
                <p className="mt-0.5 text-[8px] text-[var(--muted)]">{review.bookPublisher}</p>
                <p className="mt-3 line-clamp-2 text-[10px] font-semibold leading-5 text-[var(--ink-soft)]">«{review.summary}»</p>
                <p className="mt-2 line-clamp-3 text-[9.5px] leading-5 text-[var(--muted)]">{review.body}</p>
                <div className="mt-auto flex items-center gap-2 border-t border-[var(--line)] pt-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#145a47] to-[#0d3f32] text-[9px] font-bold text-[#f5edda]">
                    {initials(review.authorName)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold">{review.authorName}</p>
                    <p className="mt-0.5 text-[7.5px] text-[var(--muted)]">{review.replies.length ? "پاسخ فروشنده" : "عضو باشگاه"} · {review.likes.toLocaleString("fa-IR")} پسند</p>
                  </div>
                  <span className="flex items-center gap-1 text-[8px] text-[var(--muted)]">
                    <MessageCircle className="h-3 w-3" /> {review.replies.length.toLocaleString("fa-IR")}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-5 py-4 sm:flex-row">
            <p className="flex items-center gap-2 text-[10px] text-[var(--muted)]">
              <Sparkles className="h-4 w-4 text-[var(--gold)]" />
              آخرین کتابی که خواندی چه بود؟ تجربه‌ات را با بقیه تقسیم کن.
            </p>
            <Link href="/community#write-review" className="btn btn-primary !px-4 !py-2 !text-[10px]">
              <Heart className="h-3.5 w-3.5" /> نوشتن نظر
              <ArrowLeft className="h-3 w-3" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
