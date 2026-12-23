import { Star, MessageSquareQuote, CheckCircle2 } from "lucide-react";
import type { ReviewView } from "@/lib/types";
import { formatDate, formatNumber } from "@/lib/utils";

interface CommunityReviewCardProps {
  review: ReviewView;
}

export function CommunityReviewCard({ review }: CommunityReviewCardProps) {
  return (
    <article className="flex flex-col h-full bg-white dark:bg-[#1a2320] border border-[#e8e2d8] dark:border-[#273530] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
      
      {/* سربرگ نقد: اطلاعات کتاب و نشان نقل‌قول */}
      <div className="flex items-start justify-between gap-3 mb-3 pb-3 border-b border-[#f1ece4] dark:border-[#25322d]">
        <div className="min-w-0">
          <span className="inline-block text-[11px] font-semibold text-[#0c4a3e] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded mb-1">
            درباره کتاب
          </span>
          <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">
            {review.bookTitle || "کتاب منتخب دارالفنون"}
          </h4>
          {review.bookPublisher && (
            <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">
              نشر {review.bookPublisher}
            </p>
          )}
        </div>
        <div className="p-2 rounded-xl bg-[#faf6f0] dark:bg-[#232c28] text-stone-400 shrink-0">
          <MessageSquareQuote className="w-5 h-5" />
        </div>
      </div>

      {/* امتیاز پنج‌ستاره */}
      <div className="flex items-center gap-1 mb-2.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < review.rating
                ? "fill-amber-400 text-amber-400"
                : "fill-stone-200 text-stone-200 dark:fill-stone-700 dark:text-stone-700"
            }`}
          />
        ))}
        <span className="text-xs font-semibold text-stone-600 dark:text-stone-300 mr-1.5">
          {formatNumber(review.rating)} از ۵
        </span>
      </div>

      {/* متن نظر کنترل‌شده و جلوگیری از سرریز */}
      <div className="flex-1 mb-4">
        {review.summary && (
          <p className="text-xs font-bold text-stone-800 dark:text-stone-200 mb-1 line-clamp-1">
            {review.summary}
          </p>
        )}
        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-4 text-justify">
          «{review.body}»
        </p>
      </div>

      {/* فوتر: نام نویسنده، تاریخ و وضعیت تایید */}
      <div className="mt-auto pt-3 border-t border-[#f1ece4] dark:border-[#25322d] flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-semibold text-stone-800 dark:text-stone-200 truncate">
            {review.authorName}
          </span>
          <span className="inline-flex items-center text-emerald-700 dark:text-emerald-400" title="خواننده تأییدشده">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </span>
        </div>
        <time className="shrink-0 font-medium">
          {formatDate(review.createdAt)}
        </time>
      </div>

      {/* بخش پاسخ مدیریت (در صورت وجود) */}
      {review.replies && review.replies.length > 0 && (
        <div className="mt-3 p-2.5 rounded-xl bg-[#f8f5ee] dark:bg-[#151e1b] border-r-2 border-[#0c4a3e] text-[11px]">
          <p className="font-bold text-[#0c4a3e] dark:text-emerald-400 mb-0.5">پاسخ دارالفنون:</p>
          <p className="text-stone-600 dark:text-stone-400 line-clamp-2 leading-normal">
            {review.replies[0].body}
          </p>
        </div>
      )}

    </article>
  );
}