import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackOrderView } from "@/components/order/TrackOrderView";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description: "وضعیت سفارش دارالفنون را با کد سفارش پیگیری کن؛ پرداخت، آماده‌سازی، ارسال و تحویل.",
};

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-16">
          <div className="skeleton h-48 rounded-3xl" />
        </div>
      }
    >
      <TrackOrderView />
    </Suspense>
  );
}
