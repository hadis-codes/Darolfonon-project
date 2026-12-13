import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist/WishlistView";

export const metadata: Metadata = {
  title: "لیست علاقه‌مندی‌ها",
  description: "قفسه‌ی دلخواه تو در دارالفنون؛ کتاب‌ها و لوازمی که ذخیره کرده‌ای، همراه با یادداشت شخصی.",
};

export default function WishlistPage() {
  return <WishlistView />;
}
