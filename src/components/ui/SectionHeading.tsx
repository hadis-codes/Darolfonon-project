import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "مشاهده همه",
  align = "start",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "flex flex-col items-center")}>
        {eyebrow ? <span className="eyebrow mb-3">{eyebrow}</span> : null}
        <h2 className="section-title text-balance">{title}</h2>
        {description ? <p className="mt-3 text-pretty text-sm leading-7 text-[var(--muted)] sm:text-[15px]">{description}</p> : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-2 text-xs font-bold text-[var(--ink-soft)] transition-all hover:border-[var(--gold)] hover:text-[var(--jade)] sm:self-auto"
        >
          {linkLabel}
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
