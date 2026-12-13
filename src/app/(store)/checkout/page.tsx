import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";

export const metadata: Metadata = {
  title: "تسویه حساب",
  description: "تکمیل اطلاعات ارسال، اعمال کد تخفیف و پرداخت امن سفارش در دارالفنون.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}
