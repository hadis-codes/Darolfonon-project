import type { Metadata } from "next";
import { Suspense } from "react";
import { MockGateway } from "@/components/checkout/MockGateway";

export const metadata: Metadata = {
  title: "درگاه پرداخت آزمایشی",
  description: "شبیه‌سازی پرداخت سفارش دارالفنون؛ موفقیت یا انصراف از پرداخت.",
  robots: { index: false, follow: false },
};

export default function MockPaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page grid min-h-[60vh] place-items-center">
          <div className="h-56 w-full max-w-xl skeleton rounded-3xl" />
        </div>
      }
    >
      <MockGateway />
    </Suspense>
  );
}
