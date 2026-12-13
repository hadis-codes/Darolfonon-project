import type { ProductView } from "@/lib/types";

export function getProductSpecs(product: ProductView): { label: string; value: string }[] {
  const specs: { label: string; value: string | null | undefined }[] = [];

  if (product.type === "educational") {
    specs.push(
      { label: "مقطع / رشته", value: product.field },
      { label: "پایه تحصیلی", value: product.grade },
      { label: "درس", value: product.subject },
      { label: "نوع منبع", value: product.resourceType },
      { label: "ناشر", value: product.publisher },
      { label: "نویسنده / مولف", value: product.author },
      { label: "تعداد صفحه", value: product.pages ? product.pages.toLocaleString("fa-IR") : null },
      { label: "نوع جلد", value: product.coverType },
      { label: "گرماژ کاغذ", value: product.paperWeight }
    );
  } else if (product.type === "book") {
    specs.push(
      { label: "نویسنده", value: product.author },
      { label: "ناشر", value: product.publisher },
      { label: "مترجم", value: product.translator },
      { label: "ژانر", value: product.genre },
      { label: "حال‌وهوا", value: product.mood },
      { label: "نوع اثر", value: product.translationType },
      { label: "تعداد صفحه", value: product.pages ? product.pages.toLocaleString("fa-IR") : null },
      { label: "نوع جلد", value: product.coverType },
      { label: "گرماژ کاغذ", value: product.paperWeight }
    );
  } else if (product.type === "stationery") {
    specs.push(
      { label: "برند", value: product.brand },
      { label: "کاربرد", value: product.purpose },
      { label: "ضخامت نوک", value: product.tipSize },
      { label: "نوع جوهر", value: product.inkType },
      { label: "گرماژ کاغذ", value: product.paperWeight },
      { label: "نوع جلد", value: product.coverType },
      { label: "تعداد صفحه", value: product.pages ? product.pages.toLocaleString("fa-IR") : null }
    );
  } else {
    specs.push(
      { label: "برند", value: product.brand },
      { label: "کاربرد", value: product.purpose },
      { label: "گرماژ کاغذ", value: product.paperWeight },
      { label: "نوع جلد", value: product.coverType },
      { label: "تعداد صفحه", value: product.pages ? product.pages.toLocaleString("fa-IR") : null }
    );
  }

  return specs.filter((spec): spec is { label: string; value: string } => Boolean(spec.value));
}

export function getPrimaryMeta(product: ProductView) {
  if (product.type === "educational") return [product.grade, product.field].filter(Boolean).join(" · ");
  if (product.type === "book") return [product.author, product.publisher].filter(Boolean).join(" · ");
  return [product.brand, product.purpose].filter(Boolean).join(" · ");
}
