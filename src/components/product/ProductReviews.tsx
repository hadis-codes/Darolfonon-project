"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CornerDownLeft, Heart, LoaderCircle, MessageSquare, Send, Star } from "lucide-react";
import type { ProductView, ReviewView } from "@/lib/types";
import { cn, formatDate, initials } from "@/lib/utils";

export function ProductReviews({ product, initialReviews }: { product: ProductView; initialReviews: ReviewView[] }) {
  const [reviews, setReviews] = useState<ReviewView[]>(initialReviews);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [sending, setSending] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      toast.error("نامت را بنویس");
      return;
    }
    if (body.trim().length < 8) {
      toast.error("نظرت را کمی کامل‌تر بنویس");
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, authorName: name.trim(), body: body.trim(), rating }),
      });
      if (!response.ok) throw new Error("failed");
      const data = (await response.json()) as { review: ReviewView };
      setReviews((prev) => [data.review, ...prev]);
      setName("");
      setBody("");
      setRating(5);
      toast.success("نظرت ثبت شد", { description: "ممنون که تجربه‌ات را با بقیه تقسیم کردی." });
    } catch {
      toast.error("ثبت نظر انجام نشد؛ دوباره تلاش کن");
    } finally {
      setSending(false);
    }
  };

  const like = async (id: string) => {
    if (liked[id]) return;
    setLiked((prev) => ({ ...prev, [id]: true }));
    setReviews((prev) => prev.map((review) => (review.id === id ? { ...review, likes: review.likes + 1 } : review)));
    try {
      await fetch(`/api/reviews/${id}/like`, { method: "POST" });
    } catch {}
  };

  return (
    <div id="reviews">
      <div className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-6">
        <div className="flex items-center gap-4 sm:flex-col sm:gap-1 sm:border-l sm:border-[var(--line)] sm:pl-6">
          <span className="font-display text-[3.2rem] leading-none text-[var(--jade)]">
            {product.rating.toLocaleString("fa-IR", { minimumFractionDigits: 1 })}
          </span>
          <div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("h-3.5 w-3.5", i < Math.round(product.rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
              ))}
            </div>
            <p className="mt-1 text-[8.5px] text-[var(--muted)]">از {product.reviewCount.toLocaleString("fa-IR")} امتیاز</p>
          </div>
        </div>
        <div className="space-y-1.5">
          {[5, 4, 3, 2, 1].map((score, index) => {
            const widths = [72, 18, 6, 3, 1];
            return (
              <div key={score} className="flex items-center gap-2">
                <span className="w-3 text-[8px] text-[var(--muted)]">{score.toLocaleString("fa-IR")}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                  <div className="h-full rounded-full bg-[var(--gold)]" style={{ width: `${widths[index]}%`, opacity: 1 - index * 0.12 }} />
                </div>
                <span className="w-7 text-left text-[7.5px] text-[var(--muted)]">{widths[index].toLocaleString("fa-IR")}٪</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <form onSubmit={submit} className="self-start rounded-2xl border border-[var(--line)] p-4">
          <h4 className="flex items-center gap-1.5 text-[11px] font-extrabold">
            <MessageSquare className="h-3.5 w-3.5 text-[var(--gold)]" /> تجربه‌ات را بنویس
          </h4>
          <p className="mt-1 text-[8.5px] leading-5 text-[var(--muted)]">نظرت می‌تواند به انتخاب بهتر بقیه کمک کند.</p>
          <div className="mt-3">
            <span className="mb-1.5 block text-[9px] font-semibold">امتیاز تو</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <button key={score} type="button" onClick={() => setRating(score)} className="transition-transform hover:scale-110" aria-label={`${score} ستاره`}>
                  <Star className={cn("h-5 w-5", score <= rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
                </button>
              ))}
            </div>
          </div>
          <label className="mt-3 block">
            <span className="mb-1.5 block text-[9px] font-semibold">نام</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="field !py-2.5 !text-[10px]" placeholder="مثلاً هستی" />
          </label>
          <label className="mt-2.5 block">
            <span className="mb-1.5 block text-[9px] font-semibold">نظر تو</span>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} className="field resize-none !py-2.5 !text-[10px] leading-6" placeholder="از تجربه‌ات با این محصول بنویس..." />
          </label>
          <button disabled={sending} className="btn btn-primary mt-3 w-full !py-2.5 !text-[10px] disabled:opacity-60">
            {sending ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
            ثبت نظر
          </button>
        </form>

        <div className="space-y-3">
          {reviews.length ? (
            reviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-[var(--line)] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--jade-soft)] text-[9px] font-extrabold text-[var(--jade)]">
                      {initials(review.authorName)}
                    </span>
                    <div>
                      <p className="text-[10px] font-bold">{review.authorName}</p>
                      <p className="mt-0.5 text-[7.5px] text-[var(--muted)]">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("h-2.5 w-2.5", i < review.rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
                    ))}
                  </div>
                </div>
                <p className="mt-3 text-[10px] leading-6 text-[var(--ink-soft)]">{review.body}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => like(review.id)} className={cn("flex items-center gap-1 text-[8px] transition-colors", liked[review.id] ? "text-[#b44b68]" : "text-[var(--muted)] hover:text-[#b44b68]")}>
                    <Heart className={cn("h-3 w-3", liked[review.id] && "fill-current")} /> {review.likes.toLocaleString("fa-IR")} پسند
                  </button>
                </div>
                {review.replies.map((reply) => (
                  <div key={reply.id} className="mt-2.5 rounded-xl border-r-2 border-[var(--gold)] bg-[var(--gold-soft)]/40 px-3 py-2">
                    <p className="flex items-center gap-1 text-[8px] font-bold text-[var(--gold)]">
                      <CornerDownLeft className="h-2.5 w-2.5" /> {reply.authorName}
                      <span className="font-normal text-[var(--muted)]">· {reply.role === "seller" ? "فروشنده" : "کاربر"}</span>
                    </p>
                    <p className="mt-1 text-[9px] leading-5 text-[var(--ink-soft)]">{reply.body}</p>
                  </div>
                ))}
              </article>
            ))
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[var(--line)] py-12 text-center">
              <MessageSquare className="h-7 w-7 text-[var(--muted)] opacity-50" />
              <p className="mt-3 text-[11px] font-bold">اولین نفر باش</p>
              <p className="mt-1 max-w-[230px] text-[8.5px] leading-5 text-[var(--muted)]">هنوز نظری ثبت نشده. اگر این محصول را استفاده کرده‌ای، تجربه‌ات را بنویس.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
