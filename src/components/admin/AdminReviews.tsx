"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CornerDownLeft,
  LoaderCircle,
  MessageSquareQuote,
  Search,
  Send,
  Star,
  Trash,
} from "lucide-react";
import { toast } from "sonner";
import type { ReviewView } from "@/lib/types";
import { cn, formatDate, initials } from "@/lib/utils";

export type AdminReview = ReviewView & { productSlug?: string | null };

export function AdminReviews({ initialReviews }: { initialReviews: AdminReview[] }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [filter, setFunnel] = useState<"all" | "pending" | "featured">("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim();
    return reviews.filter((review) => {
      if (filter === "pending" && review.isApproved) return false;
      if (filter === "featured" && !review.isFeatured) return false;
      if (!term) return true;
      return [review.authorName, review.bookTitle ?? "", review.body].join(" ").includes(term);
    });
  }, [reviews, filter, query]);

  const pending = reviews.filter((review) => !review.isApproved).length;

  const patch = async (review: AdminReview, data: { isApproved?: boolean; isFeatured?: boolean }) => {
    setBusyId(review.id);
    try {
      const response = await fetch(`/api/admin/reviews/${review.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("به‌روزرسانی انجام نشد");
      setReviews((prev) => prev.map((item) => (item.id === review.id ? { ...item, ...data } : item)));
      toast.success("نظر به‌روزرسانی شد");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "به‌روزرسانی انجام نشد");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (review: AdminReview) => {
    if (!window.confirm("این نظر برای همیشه حذف شود؟")) return;
    setBusyId(review.id);
    try {
      const response = await fetch(`/api/admin/reviews/${review.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("حذف انجام نشد");
      setReviews((prev) => prev.filter((item) => item.id !== review.id));
      toast.success("نظر حذف شد");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "حذف انجام نشد");
    } finally {
      setBusyId(null);
    }
  };

  const addReply = (reviewId: string, reply: ReviewView["replies"][number]) => {
    setReviews((prev) => prev.map((item) => (item.id === reviewId ? { ...item, replies: [...item.replies, reply] } : item)));
  };

  return (
    <div className="space-y-3">
      <div className="surface rounded-2xl p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px]" placeholder="جستجو در نام، کتاب یا متن نظر..." />
          </div>
          <div className="flex gap-1.5">
            {[
              { id: "all" as const, label: `همه (${reviews.length.toLocaleString("fa-IR")})` },
              { id: "pending" as const, label: `در انتظار (${pending.toLocaleString("fa-IR")})` },
              { id: "featured" as const, label: "برجسته" },
            ].map((tab) => (
              <button key={tab.id} onClick={() => setFunnel(tab.id)} className={cn("rounded-full border px-2.5 py-1.5 text-[8.5px] font-bold transition-colors", filter === tab.id ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)]")}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {filtered.map((review) => (
          <motion.article key={review.id} layout className="surface rounded-2xl p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--jade-soft)] text-[9px] font-bold text-[var(--jade)]">{initials(review.authorName)}</span>
                <div className="min-w-0">
                  <p className="text-[9.5px] font-bold">{review.authorName}</p>
                  <p className="mt-0.5 text-[7.5px] text-[var(--muted)]">{formatDate(review.createdAt)} · {review.likes.toLocaleString("fa-IR")} پسند</p>
                </div>
              </div>
              <div className="flex shrink-0 gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className={cn("h-2.5 w-2.5", index < review.rating ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {review.productSlug ? (
                <Link href={`/product/${review.productSlug}`} className="rounded-full bg-[var(--bg-soft)] px-2 py-0.5 text-[7.5px] font-semibold text-[var(--ink-soft)] hover:text-[var(--jade)]">{review.bookTitle ?? "نظر محصول"}</Link>
              ) : (
                <span className="rounded-full bg-[var(--bg-soft)] px-2 py-0.5 text-[7.5px] font-semibold text-[var(--ink-soft)]">{review.bookTitle ?? "نظر محصول"}</span>
              )}
              {review.bookPublisher ? <span className="text-[7px] text-[var(--muted)]">{review.bookPublisher}</span> : null}
              {review.isFeatured ? <span className="rounded-full bg-[var(--gold-soft)] px-1.5 py-0.5 text-[7px] font-bold text-[#7b5a20] dark:text-[#e8c97d]">برجسته</span> : null}
              <span className={cn("rounded-full px-1.5 py-0.5 text-[7px] font-bold", review.isApproved ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]")}>
                {review.isApproved ? "تأییدشده" : "در انتظار تأیید"}
              </span>
            </div>

            {review.summary ? <p className="mt-2 text-[9px] font-semibold leading-5 text-[var(--ink-soft)]">«{review.summary}»</p> : null}
            <p className="mt-1.5 text-[8.5px] leading-5 text-[var(--muted)]">{review.body}</p>

            {review.replies.map((reply) => (
              <div key={reply.id} className="mt-2 rounded-lg border-r-2 border-[var(--gold)] bg-[var(--gold-soft)]/40 px-2.5 py-1.5 dark:bg-[var(--gold-soft)]/20">
                <p className="flex items-center gap-1 text-[7.5px] font-bold text-[var(--gold)]"><CornerDownLeft className="h-2.5 w-2.5" /> {reply.authorName}</p>
                <p className="mt-0.5 text-[8px] leading-4 text-[var(--ink-soft)]">{reply.body}</p>
              </div>
            ))}

            <ReplyBox reviewId={review.id} onReply={addReply} />

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-2.5">
              <button onClick={() => patch(review, { isApproved: !review.isApproved })} disabled={busyId === review.id} className={cn("flex items-center gap-1 rounded-full border px-2 py-1 text-[7.5px] font-bold", review.isApproved ? "border-[var(--line)] text-[var(--muted)]" : "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]")}>
                {busyId === review.id ? <LoaderCircle className="h-2.5 w-2.5 animate-spin" /> : <BadgeCheck className="h-2.5 w-2.5" />}
                {review.isApproved ? "لغو تأیید" : "تأیید"}
              </button>
              <button onClick={() => patch(review, { isFeatured: !review.isFeatured })} disabled={busyId === review.id} className={cn("flex items-center gap-1 rounded-full border px-2 py-1 text-[7.5px] font-bold", review.isFeatured ? "border-[var(--gold)] bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]" : "border-[var(--line)] text-[var(--muted)]")}>
                <Star className="h-2.5 w-2.5" /> {review.isFeatured ? "حذف از برجسته" : "برجسته"}
              </button>
              <button onClick={() => remove(review)} disabled={busyId === review.id} className="mr-auto flex items-center gap-1 rounded-full border border-[#d58a9e]/40 px-2 py-1 text-[7.5px] font-bold text-[#a53b58] disabled:opacity-50 dark:text-[#eb9cb2]">
                <Trash className="h-2.5 w-2.5" /> حذف
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="surface flex flex-col items-center rounded-2xl px-4 py-12 text-center">
          <MessageSquareQuote className="h-8 w-8 text-[var(--muted)] opacity-40" />
          <p className="mt-3 text-[10px] text-[var(--muted)]">نظری با این فیلتر پیدا نشد.</p>
        </div>
      ) : null}
    </div>
  );
}

function ReplyBox({ reviewId, onReply }: { reviewId: string; onReply: (reviewId: string, reply: ReviewView["replies"][number]) => void }) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (value.trim().length < 4) return toast.error("پاسخ را کامل‌تر بنویس");
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/reviews/${reviewId}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: value.trim() }),
      });
      const data = (await response.json()) as { reply?: ReviewView["replies"][number]; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error ?? "ثبت پاسخ انجام نشد");
      onReply(reviewId, { ...data.reply, createdAt: new Date().toISOString() });
      setValue("");
      toast.success("پاسخ فروشنده ثبت شد");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ثبت پاسخ انجام نشد");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-2 flex items-center gap-1.5">
      <input value={value} onChange={(event) => setValue(event.target.value)} className="field !py-1.5 !text-[8.5px]" placeholder="پاسخ فروشنده..." />
      <button disabled={busy} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--jade)] text-white disabled:opacity-50" aria-label="ارسال پاسخ">
        {busy ? <LoaderCircle className="h-3 w-3 animate-spin" /> : <Send className="h-3 w-3" />}
      </button>
    </form>
  );
}
