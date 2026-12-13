import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="df-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#17654f" />
          <stop offset="1" stopColor="#0a2e25" />
        </linearGradient>
        <linearGradient id="df-logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#eeda9d" />
          <stop offset="0.55" stopColor="#d3ac58" />
          <stop offset="1" stopColor="#b08230" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#df-logo-bg)" />
      <rect x="1" y="1" width="62" height="62" rx="17" fill="none" stroke="rgba(232,202,131,.25)" />
      <path
        d="M32 18c-5.6-3.1-11.7-3.3-18-1.1v29.4c6.3-2.2 12.4-2 18 1.1 5.6-3.1 11.7-3.3 18-1.1V16.9c-6.3-2.2-12.4-2-18 1.1Z"
        fill="none"
        stroke="url(#df-logo-gold)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M32 19.2v27.8" stroke="url(#df-logo-gold)" strokeWidth="1.7" />
      <path d="M22.5 25c3.1-.7 6-.4 8.5 1" stroke="#e5f1e8" strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
      <path d="M22.5 30.5c3.1-.7 6-.4 8.5 1" stroke="#e5f1e8" strokeWidth="1.3" strokeLinecap="round" opacity=".42" />
      <path d="M41.5 25c-3.1-.7-6-.4-8.5 1" stroke="#e5f1e8" strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
      <path d="M32 17.5c0-4 2.4-6.4 6.4-7.2.3 4-2 6.6-6.4 7.2Z" fill="#dcece3" />
      <path d="M31 16.5c-2.4-2.4-2.7-5-.8-7.6 2.7 1.8 3.2 4.4.8 7.6Z" fill="#c4933b" />
    </svg>
  );
}

export function Logo({
  light = false,
  compact = false,
  className,
}: {
  light?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="دارالفنون، صفحه اصلی">
      <LogoMark className={cn("shrink-0 transition-transform duration-500 group-hover:-rotate-3", compact ? "h-9 w-9" : "h-11 w-11")} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display leading-none",
            compact ? "text-[1.55rem]" : "text-[1.8rem] sm:text-[2rem]",
            light ? "text-[#f6f1e3]" : "text-[var(--ink)]"
          )}
        >
          دارالفنون
        </span>
        <span
          className={cn(
            "mt-1.5 text-[7.5px] font-semibold tracking-[0.3em] transition-colors",
            light ? "text-[#d8bd7e]" : "text-[var(--muted)]"
          )}
        >
          BOOKS · ART · STATIONERY
        </span>
      </span>
    </Link>
  );
}
