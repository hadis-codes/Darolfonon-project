"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import { cn } from "@/lib/utils";

function getTarget() {
  try {
    const stored = Number(localStorage.getItem("df_deal_deadline"));
    if (stored && stored > Date.now()) return stored;
  } catch {}
  const next = Date.now() + 24 * 60 * 60 * 1000;
  try {
    localStorage.setItem("df_deal_deadline", String(next));
  } catch {}
  return next;
}

export function Countdown({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [target, setTarget] = useState<number | null>(null);
  const [left, setLeft] = useState(24 * 60 * 60 * 1000);

  useEffect(() => {
    const t = getTarget();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
    setTarget(t);
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const total = Math.floor(left / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  const parts = [
    { value: hours, label: "ساعت" },
    { value: minutes, label: "دقیقه" },
    { value: seconds, label: "ثانیه" },
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {!compact ? (
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-soft)]">
          <Clock3 className="h-3.5 w-3.5 text-[var(--gold)]" />
          فرصت باقی‌مانده
        </span>
      ) : null}
      <div dir="ltr" className="flex items-center gap-1">
        {parts.map((part, i) => (
          <div key={part.label} className="flex items-center gap-1">
            <div className="flex min-w-[2.25rem] flex-col items-center rounded-lg border border-[var(--line)] bg-[var(--surface)] px-1.5 py-1">
              <span className="text-[13px] font-extrabold tabular-nums leading-none text-[var(--ink)]">
                {target === null ? "۰۰" : String(part.value).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}
              </span>
              {!compact ? <span className="mt-0.5 text-[7px] text-[var(--muted)]">{part.label}</span> : null}
            </div>
            {i < 2 ? <span className="text-xs font-bold text-[var(--gold)]">:</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
