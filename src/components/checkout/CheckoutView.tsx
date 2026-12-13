"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronLeft,
  CreditCard,
  LoaderCircle,
  Lock,
  MapPin,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ProductArt } from "@/components/brand/ProductArt";
import { useStore } from "@/components/providers/StoreProvider";
import type { CouponResult } from "@/lib/types";
import { FREE_SHIPPING_THRESHOLD, cn, formatPrice, shippingMethods } from "@/lib/utils";

const provinces = [
  "تهران",
  "اصفهان",
  "فارس",
  "خراسان رضوی",
  "آذربایجان شرقی",
  "آذربایجان غربی",
  "البرز",
  "گیلان",
  "مازندران",
  "خوزستان",
  "کرمان",
  "کرمانشاه",
  "قم",
  "یزد",
  "هرمزگان",
  "سیستان و بلوچستان",
  "همدان",
  "مرکزی",
  "گلستان",
  "اردبیل",
  "زنجان",
  "قزوین",
  "بوشهر",
  "کردستان",
  "لرستان",
  "چهارمحال و بختیاری",
  "کهگیلویه و بویراحمد",
  "سمنان",
  "خراسان شمالی",
  "خراسان جنوبی",
  "ایلام",
];

type FormState = {
  customerName: string;
  phone: string;
  email: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  note: string;
};

const initialForm: FormState = {
  customerName: "",
  phone: "",
  email: "",
  province: "",
  city: "",
  address: "",
  postalCode: "",
  note: "",
};

export function CheckoutView() {
  const router = useRouter();
  const { ready, cart, subtotal, count, setQuantity, removeItem } = useStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [shipping, setShipping] = useState<string>("post");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<CouponResult | null>(null);
  const [couponBusy, setCouponBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const shippingCost = useMemo(() => {
    const method = shippingMethods.find((item) => item.id === shipping) ?? shippingMethods[0];
    if (method.id === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
    return method.cost;
  }, [shipping, subtotal]);

  const discount = coupon?.discount ?? 0;
  const total = Math.max(0, subtotal + shippingCost - discount);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const setField = (key: keyof FormState, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const applyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponBusy(true);
    try {
      const response = await fetch("/api/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput.trim(), subtotal }),
      });
      const data = (await response.json()) as CouponResult & { error?: string };
      if (!response.ok) throw new Error(data.error ?? "کد تخفیف معتبر نیست");
      setCoupon(data);
      setCouponInput(data.code);
      toast.success(`کد ${data.code} اعمال شد`, { description: `${formatPrice(data.discount)} تومان تخفیف` });
    } catch (error) {
      setCoupon(null);
      toast.error(error instanceof Error ? error.message : "کد تخفیف معتبر نیست");
    } finally {
      setCouponBusy(false);
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!cart.length) return toast.error("سبد خرید خالی است");
    if (form.customerName.trim().length < 3) return toast.error("نام و نام خانوادگی را کامل وارد کن");
    if (!/^09\d{9}$/.test(form.phone.replace(/[^\d]/g, ""))) return toast.error("شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد");
    if (!form.province) return toast.error("استان را انتخاب کن");
    if (form.city.trim().length < 2) return toast.error("نام شهر را وارد کن");
    if (form.address.trim().length < 10) return toast.error("نشانی را کامل‌تر وارد کن");

    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          shippingMethod: shipping,
          couponCode: coupon?.code ?? null,
          items: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
        }),
      });
      const data = (await response.json()) as { order?: { code: string }; error?: string };
      if (!response.ok || !data.order) throw new Error(data.error ?? "ثبت سفارش انجام نشد");
      toast.success("سفارش ثبت شد", { description: "برای پرداخت به درگاه آزمایشی منتقل می‌شوی." });
      router.push(`/payment/mock?code=${data.order.code}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ثبت سفارش انجام نشد");
    } finally {
      setSubmitting(false);
    }
  };

  if (!ready) {
    return (
      <div className="container-page py-16">
        <div className="skeleton h-56 rounded-3xl" />
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <span className="relative grid h-24 w-24 place-items-center rounded-full bg-[var(--jade-soft)]">
          <ShoppingBag className="h-9 w-9 text-[var(--jade)]" />
          <Sparkles className="absolute -top-1 right-0 h-5 w-5 text-[var(--gold)]" />
        </span>
        <h1 className="mt-5 font-display text-3xl">سبدت خالی است</h1>
        <p className="mt-2 max-w-sm text-[11px] leading-6 text-[var(--muted)]">قبل از تسویه، چند انتخاب خوب از کتاب، تحریر یا هنر اضافه کن.</p>
        <div className="mt-5 flex gap-2">
          <Link href="/shop/books" className="btn btn-primary">
            دیدن کتاب‌ها <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link href="/shop" className="btn btn-outline">
            همه محصولات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-6 sm:py-8">
      <nav className="flex items-center gap-1.5 text-[8.5px] text-[var(--muted)]">
        <Link href="/" className="hover:text-[var(--jade)]">خانه</Link>
        <ChevronLeft className="h-3 w-3" />
        <span className="text-[var(--ink-soft)]">تسویه حساب</span>
      </nav>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="badge badge-jade"><Lock className="h-3 w-3" /> پرداخت امن</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl">یک قدم تا رسیدن سفارش</h1>
          <p className="mt-1 text-[10px] text-[var(--muted)]">
            {count.toLocaleString("fa-IR")} قلم در سبد · اطلاعات ارسال را کامل کن تا سفارش ثبت شود.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[8.5px] text-[var(--muted)]">
          {["سبد خرید", "اطلاعات و پرداخت", "رسید"].map((step, index) => (
            <span key={step} className="flex items-center gap-1.5">
              {index > 0 ? <span className="h-px w-4 bg-[var(--line)]" /> : null}
              <span className={cn("flex items-center gap-1 rounded-full px-2.5 py-1", index === 1 ? "bg-[var(--jade-soft)] font-bold text-[var(--jade)]" : "bg-[var(--surface)]")}>
                <span className={cn("grid h-3.5 w-3.5 place-items-center rounded-full text-[7px]", index <= 1 ? "bg-[var(--jade)] text-white" : "bg-[var(--line)]")}>
                  {(index + 1).toLocaleString("fa-IR")}
                </span>
                {step}
              </span>
            </span>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="mt-5 grid items-start gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <section className="surface rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold">
                <MapPin className="h-4 w-4 text-[var(--gold)]" /> اطلاعات گیرنده
              </h2>
              <span className="text-[8px] text-[var(--muted)]">همه‌ی فیلدهای ستاره‌دار الزامی‌اند</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="نام و نام خانوادگی *">
                <input value={form.customerName} onChange={(event) => setField("customerName", event.target.value)} className="field" placeholder="مثلاً سارا احمدی" autoComplete="name" />
              </Field>
              <Field label="شماره موبایل *">
                <input value={form.phone} onChange={(event) => setField("phone", event.target.value)} className="field" placeholder="۰۹۱۲۱۲۳۴۵۶۷" inputMode="tel" autoComplete="tel" dir="ltr" />
              </Field>
              <Field label="ایمیل (اختیاری)">
                <input value={form.email} onChange={(event) => setField("email", event.target.value)} className="field" placeholder="you@example.com" type="email" autoComplete="email" dir="ltr" />
              </Field>
              <Field label="استان *">
                <select value={form.province} onChange={(event) => setField("province", event.target.value)} className="field">
                  <option value="">انتخاب استان</option>
                  {provinces.map((province) => (
                    <option key={province} value={province}>{province}</option>
                  ))}
                </select>
              </Field>
              <Field label="شهر *">
                <input value={form.city} onChange={(event) => setField("city", event.target.value)} className="field" placeholder="مثلاً تهران" autoComplete="address-level2" />
              </Field>
              <Field label="کد پستی">
                <input value={form.postalCode} onChange={(event) => setField("postalCode", event.target.value)} className="field" placeholder="۱۰ رقم" inputMode="numeric" dir="ltr" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="نشانی کامل *">
                  <textarea value={form.address} onChange={(event) => setField("address", event.target.value)} rows={2} className="field resize-none" placeholder="خیابان، کوچه، پلاک، واحد..." autoComplete="street-address" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="یادداشت برای سفارش (اختیاری)">
                  <textarea value={form.note} onChange={(event) => setField("note", event.target.value)} rows={2} className="field resize-none" placeholder="مثلاً: کادوپیچ شود..." />
                </Field>
              </div>
            </div>
          </section>

          <section className="surface rounded-2xl p-4 sm:p-5">
            <h2 className="flex items-center gap-1.5 border-b border-[var(--line)] pb-3 text-[12px] font-extrabold">
              <Truck className="h-4 w-4 text-[var(--gold)]" /> روش ارسال
            </h2>
            <div className="mt-3 space-y-2">
              {shippingMethods.map((method) => {
                const active = shipping === method.id;
                const cost = method.id === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : method.cost;
                return (
                  <button
                    type="button"
                    key={method.id}
                    onClick={() => setShipping(method.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-right transition-all",
                      active ? "border-[var(--jade)] bg-[var(--jade-soft)]/45" : "border-[var(--line)] bg-[var(--surface-soft)] hover:border-[var(--gold)]"
                    )}
                  >
                    <span className={cn("grid h-4.5 w-4.5 place-items-center rounded-full border", active ? "border-[var(--jade)]" : "border-[var(--line)]")}>
                      {active ? <span className="h-2.5 w-2.5 rounded-full bg-[var(--jade)]" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-bold">{method.title}</span>
                      <span className="mt-0.5 block text-[8.5px] text-[var(--muted)]">{method.desc}</span>
                    </span>
                    <span className="shrink-0 text-[10px] font-extrabold">
                      {cost === 0 ? <span className="text-[var(--jade)]">رایگان</span> : `${formatPrice(cost)} تومان`}
                    </span>
                  </button>
                );
              })}
            </div>
            {remaining > 0 ? (
              <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-[var(--gold-soft)]/60 px-3 py-2 text-[8.5px] text-[#6f4f1d] dark:text-[#e8c97d]">
                <Truck className="h-3.5 w-3.5" /> با {formatPrice(remaining)} تومان خرید بیشتر، ارسال رایگان می‌شود.
              </p>
            ) : (
              <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-[var(--jade-soft)] px-3 py-2 text-[8.5px] font-semibold text-[var(--jade)]">
                <Check className="h-3.5 w-3.5" /> ارسال این سفارش رایگان است.
              </p>
            )}
          </section>

          <section className="surface rounded-2xl p-4 sm:p-5">
            <h2 className="flex items-center gap-1.5 border-b border-[var(--line)] pb-3 text-[12px] font-extrabold">
              <CreditCard className="h-4 w-4 text-[var(--gold)]" /> پرداخت
            </h2>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--jade)] bg-[var(--jade-soft)]/40 p-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--jade)] text-white">
                <CreditCard className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <p className="text-[10.5px] font-bold">درگاه پرداخت آزمایشی دارالفنون</p>
                <p className="mt-0.5 text-[8.5px] text-[var(--muted)]">پس از ثبت سفارش، پرداخت را در صفحه‌ی درگاه شبیه‌سازی می‌کنی.</p>
              </div>
              <Lock className="h-4 w-4 text-[var(--jade)]" />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "پرداخت امن" },
                { icon: PackageCheck, title: "بسته‌بندی ایمن" },
                { icon: BadgeCheck, title: "ضمانت اصالت" },
              ].map((item) => (
                <span key={item.title} className="flex items-center gap-1.5 rounded-lg border border-[var(--line)] px-2.5 py-2 text-[8px] text-[var(--muted)]">
                  <item.icon className="h-3.5 w-3.5 text-[var(--gold)]" /> {item.title}
                </span>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-3 lg:sticky lg:top-28">
          <div className="surface overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
              <h2 className="text-[11px] font-extrabold">خلاصه‌ی سفارش</h2>
              <span className="text-[8.5px] text-[var(--muted)]">{count.toLocaleString("fa-IR")} قلم</span>
            </div>

            <div className="border-b border-[var(--line)] px-4 py-3">
              <div className="mb-1.5 flex items-center justify-between text-[8.5px]">
                <span className="text-[var(--muted)]">{remaining > 0 ? `تا ارسال رایگان ${formatPrice(remaining)} تومان` : "ارسال رایگان فعال شد"}</span>
                <span className="font-bold text-[var(--gold)]">{Math.round(progress).toLocaleString("fa-IR")}٪</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                <motion.div animate={{ width: `${progress}%` }} className="h-full rounded-full bg-gradient-to-l from-[var(--gold)] to-[var(--jade)]" />
              </div>
            </div>

            <div className="max-h-[260px] space-y-2 overflow-y-auto px-4 py-3">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-2.5">
                  <Link href={`/product/${item.slug}`} className="h-16 w-12 shrink-0 overflow-hidden rounded-md">
                    <ProductArt product={item} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[9.5px] font-bold leading-4">{item.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="flex items-center rounded-full border border-[var(--line)]">
                        <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} className="grid h-5 w-5 place-items-center">
                          <Trash className="h-2.5 w-2.5 text-[var(--muted)]" />
                        </button>
                        <span className="w-5 text-center text-[9px] font-bold">{item.quantity.toLocaleString("fa-IR")}</span>
                        <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} className="grid h-5 w-5 place-items-center">
                          <Plus className="h-2.5 w-2.5 text-[var(--muted)]" />
                        </button>
                      </span>
                      <span className="text-[9px] font-extrabold">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <button type="button" onClick={() => removeItem(item.id)} className="self-start text-[var(--muted)] hover:text-[#b44b68]" aria-label="حذف">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--line)] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--gold-soft)] text-[var(--gold)]"><Tag className="h-3.5 w-3.5" /></span>
                <input
                  value={couponInput}
                  onChange={(event) => setCouponInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      void applyCoupon();
                    }
                  }}
                  placeholder="کد تخفیف"
                  className="field !rounded-lg !py-2 !text-[9.5px]"
                />
                <button type="button" onClick={() => void applyCoupon()} disabled={couponBusy} className="btn btn-outline !rounded-lg !px-3 !py-2 !text-[9px] disabled:opacity-60">
                  {couponBusy ? <LoaderCircle className="h-3 w-3 animate-spin" /> : "اعمال"}
                </button>
              </div>
              {coupon ? (
                <p className="mt-2 flex items-center justify-between rounded-lg bg-[var(--jade-soft)] px-2.5 py-1.5 text-[8.5px] font-semibold text-[var(--jade)]">
                  <span className="flex items-center gap-1"><Check className="h-3 w-3" /> {coupon.code} · {coupon.percent.toLocaleString("fa-IR")}٪ تخفیف</span>
                  <button type="button" onClick={() => setCoupon(null)} className="text-[var(--muted)]"><X className="h-3 w-3" /></button>
                </p>
              ) : (
                <p className="mt-2 text-[7.5px] text-[var(--muted)]">کدهای آزمایشی: DAROLFONON10 · BOOK20 · ART15</p>
              )}
            </div>

            <div className="space-y-2 border-t border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 text-[9.5px]">
              <Row label="جمع کالاها" value={`${formatPrice(subtotal)} تومان`} />
              <Row label="هزینه ارسال" value={shippingCost === 0 ? "رایگان" : `${formatPrice(shippingCost)} تومان`} valueClass={shippingCost === 0 ? "text-[var(--jade)]" : undefined} />
              {discount > 0 ? <Row label="تخفیف" value={`− ${formatPrice(discount)} تومان`} valueClass="text-[#a53b58] dark:text-[#eb9cb2]" /> : null}
              <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-2.5">
                <span className="text-[11px] font-bold">مبلغ قابل پرداخت</span>
                <span className="text-base font-extrabold">{formatPrice(total)} <span className="text-[8px] font-medium text-[var(--muted)]">تومان</span></span>
              </div>
            </div>

            <div className="p-3">
              <button type="submit" disabled={submitting} className="btn btn-primary w-full disabled:opacity-60">
                {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
                ثبت سفارش و پرداخت
              </button>
              <p className="mt-2 text-center text-[7.5px] leading-4 text-[var(--muted)]">
                با ثبت سفارش، <Link href="/about#returns" className="underline">شرایط بازگشت کالا</Link> را می‌پذیری.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2.5 text-[8px] text-[var(--muted)]">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]" />
            هر سفارش با یک بوکمارک کوچک و بسته‌بندی سازگار با محیط زیست ارسال می‌شود.
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[9px] font-semibold text-[var(--ink-soft)]">{label}</span>
      {children}
    </label>
  );
}

function Row({ label, value, valueClass }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between text-[var(--muted)]">
      <span>{label}</span>
      <span className={cn("font-semibold text-[var(--ink-soft)]", valueClass)}>{value}</span>
    </div>
  );
}
