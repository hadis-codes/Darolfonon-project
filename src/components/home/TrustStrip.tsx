import { BadgeCheck, CreditCard, RotateCcw, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  { icon: Truck, title: "ارسال سریع", text: "پست پیشتاز و پیک موتوری" },
  { icon: BadgeCheck, title: "اصالت کالا", text: "انتخاب مستقیم از ناشر و برند" },
  { icon: RotateCcw, title: "بازگشت آسان", text: "تا ۷ روز بعد از دریافت" },
  { icon: CreditCard, title: "پرداخت امن", text: "درگاه بانکی و تسویه شفاف" },
];

export function TrustStrip() {
  return (
    <Reveal className="container-page relative z-20 -mt-1">
      <div className="glass grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--line)] sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.title} className="flex items-center gap-2.5 bg-[var(--surface-soft)] px-3 py-3 sm:px-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--jade-soft)] text-[var(--jade)]">
              <item.icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[9.5px] font-extrabold text-[var(--ink)]">{item.title}</p>
              <p className="mt-0.5 truncate text-[8px] text-[var(--muted)]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
