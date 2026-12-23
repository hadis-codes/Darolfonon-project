import type { ProductView } from "@/lib/types";
import { formatNumber } from "@/lib/utils";

export type ProductSpecItem = {
  label: string;
  value: string;
};

export function getProductSpecs(product: ProductView): ProductSpecItem[] {
  const specs: { label: string; value: string | number | null | undefined }[] = [];

  if (product.type === "educational") {
    specs.push(
      { label: "رشته / مقطع تحصیلی", value: product.field },
      { label: "پایه تحصیلی", value: product.grade },
      { label: "درس هدف", value: product.subject },
      { label: "نوع منبع آموزشی", value: product.resourceType },
      { label: "ناشر", value: product.publisher },
      { label: "مؤلف / گردآورنده", value: product.author },
      { label: "تعداد صفحه", value: product.pages ? `${formatNumber(product.pages)} صفحه` : null },
      { label: "نوع جلد", value: product.coverType },
      { label: "گرماژ کاغذ", value: product.paperWeight }
    );
  } else if (product.type === "book") {
    specs.push(
      { label: "نویسنده / پدیدآور", value: product.author },
      { label: "مترجم", value: product.translator },
      { label: "ناشر تخصصی", value: product.publisher },
      { label: "ژانر و موضوع", value: product.genre },
      { label: "حال‌وهوای اثر", value: product.mood },
      { label: "ماهیت اثر", value: product.translationType },
      { label: "تعداد صفحه", value: product.pages ? `${formatNumber(product.pages)} صفحه` : null },
      { label: "نوع جلد", value: product.coverType },
      { label: "گرماژ و نوع کاغذ", value: product.paperWeight }
    );
  } else if (product.type === "stationery") {
    specs.push(
      { label: "برند سازنده", value: product.brand },
      { label: "نوع کاربری", value: product.purpose },
      { label: "ضخامت نوک", value: product.tipSize },
      { label: "نوع و رنگ جوهر", value: product.inkType },
      { label: "گرماژ کاغذ", value: product.paperWeight },
      { label: "فرم صحافی و جلد", value: product.coverType },
      { label: "تعداد برگ / صفحه", value: product.pages ? `${formatNumber(product.pages)} برگ` : null }
    );
  } else {
    specs.push(
      { label: "برند سازنده", value: product.brand },
      { label: "کاربرد تخصصی", value: product.purpose },
      { label: "گرماژ بوم / مقوا", value: product.paperWeight },
      { label: "مشخصات بسته", value: product.coverType },
      { label: "تعداد اقلام / برگ", value: product.pages ? `${formatNumber(product.pages)} عدد` : null }
    );
  }

  return specs
    .filter((s): s is { label: string; value: string | number } => Boolean(s.value))
    .map((s) => ({ label: s.label, value: String(s.value) }));
}

export function getPrimaryMeta(product: ProductView): string {
  if (product.type === "educational") {
    return [product.grade, product.publisher || product.field].filter(Boolean).join(" · ");
  }
  if (product.type === "book") {
    return [product.author, product.publisher].filter(Boolean).join(" · ");
  }
  return [product.brand, product.purpose].filter(Boolean).join(" · ");
}