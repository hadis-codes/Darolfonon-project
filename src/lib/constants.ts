export const SITE = {
  name: "دارالفنون",
  tagline: "کتاب، تحریر و هنر",
  description:
    "دارالفنون؛ فروشگاه کتاب، لوازم‌التحریر و لوازم هنری. از مهد کودک تا دانشگاه، برای هر مسیر یادگیری و هر لحظه‌ی خلق کردن.",
  phone: "۰۲۱-۶۶۴۰۱۲۳۴",
  phoneHref: "tel:+982166401234",
  mobile: "۰۹۱۲-۲۳۴-۵۶۷۸",
  mobileHref: "tel:+989122345678",
  email: "hello@darolfonon.ir",
  address: "تهران، خیابان انقلاب، روبه‌روی دانشگاه تهران، پلاک ۱۴۰۵",
  hours: "شنبه تا پنجشنبه، ۹ صبح تا ۸ شب",
  instagram: "https://instagram.com/hadis.carbon",
  instagramHandle: "@hadis.carbon",
  rubika: "https://web.rubika.ir/",
  eitaa: "https://eitaa.com/hadis.carbon",
};

export type CategoryKind = "educational" | "book" | "stationery" | "art";

export type CategoryMeta = {
  slug: CategoryKind;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  href: string;
  color: string;
  soft: string;
  icon: string;
  features: string[];
};

export const categories: CategoryMeta[] = [
  {
    slug: "educational",
    title: "کتاب‌های کمک‌درسی",
    shortTitle: "کمک‌درسی",
    subtitle: "از دبستان تا کنکور",
    description:
      "مسیر یادگیری را با منابع درست، کوتاه‌تر کن. درس‌نامه، تست، جمع‌بندی و کار و تمرین برای پایه‌ها و رشته‌های نظام آموزشی ایران.",
    href: "/shop/educational",
    color: "from-[#0c513f] to-[#1f7a61]",
    soft: "bg-[#e8f1eb] dark:bg-[#102d25]",
    icon: "Bookmark",
    features: ["ابتدایی و متوسطه", "تجربی، ریاضی، انسانی", "درس‌نامه و تست"],
  },
  {
    slug: "book",
    title: "کتاب‌های غیردرسی",
    shortTitle: "کتاب",
    subtitle: "دنیایی برای خواندن",
    description:
      "از رمان و شعر تا روان‌شناسی و تاریخ. کتاب‌هایی که با دقت انتخاب شده‌اند تا در قفسه‌ی شما بمانند و دوباره خوانده شوند.",
    href: "/shop/books",
    color: "from-[#1b3a5a] to-[#315d82]",
    soft: "bg-[#e9eef3] dark:bg-[#142331]",
    icon: "LibraryBig",
    features: ["رمان و کلاسیک", "روان‌شناسی و موفقیت", "تاریخ و فلسفه"],
  },
  {
    slug: "stationery",
    title: "لوازم‌التحریر",
    shortTitle: "تحریر",
    subtitle: "هر آنچه روی میز لازم است",
    description:
      "دفتر، خودکار، مداد و ابزارهایی که نوشتن را دلچسب‌تر می‌کنند. انتخابی برای مدرسه، دانشگاه و میز کار خلاق.",
    href: "/shop/stationery",
    color: "from-[#7a5b21] to-[#b28a3f]",
    soft: "bg-[#f6f0e3] dark:bg-[#2b2415]",
    icon: "PencilRuler",
    features: ["دفتر و پلنر", "نوشت‌افزار حرفه‌ای", "ابزار مطالعه"],
  },
  {
    slug: "art",
    title: "لوازم هنری",
    shortTitle: "هنر",
    subtitle: "رنگی از خودت",
    description:
      "آبرنگ، گواش، بوم و قلم‌مو. هر چیزی که برای خلق یک اثر تازه لازم داری، از برندهای معتبر تا انتخاب‌های مقرون‌به‌صرفه.",
    href: "/shop/art",
    color: "from-[#6d2f46] to-[#a34d67]",
    soft: "bg-[#f5e9ed] dark:bg-[#2d1b23]",
    icon: "Palette",
    features: ["آبرنگ و گواش", "ست‌های طراحی", "بوم و قلم‌مو"],
  },
];

export const categoryByType: Record<string, CategoryMeta> = {
  educational: categories[0],
  book: categories[1],
  stationery: categories[2],
  art: categories[3],
};

export const shopTypeBySlug: Record<string, string> = {
  educational: "educational",
  books: "book",
  stationery: "stationery",
  art: "art",
};

export const shopUrlByType: Record<string, string> = {
  educational: "/shop/educational",
  book: "/shop/books",
  stationery: "/shop/stationery",
  art: "/shop/art",
};

export const navLinks = [
  { href: "/", label: "خانه" },
  { href: "/shop/educational", label: "کمک‌درسی" },
  { href: "/shop/books", label: "کتاب" },
  { href: "/shop/stationery", label: "تحریر" },
  { href: "/shop/art", label: "هنر" },
  { href: "/community", label: "باشگاه کتاب‌خوان‌ها" },
];

export const grades = [
  "پیش‌دبستانی",
  "اول",
  "دوم",
  "سوم",
  "چهارم",
  "پنجم",
  "ششم",
  "هفتم",
  "هشتم",
  "نهم",
  "دهم",
  "یازدهم",
  "دوازدهم",
  "کنکور",
];

export const fields = ["ابتدایی", "متوسطه اول", "تجربی", "ریاضی", "انسانی", "فنی و حرفه‌ای"];

export const filterGroupLabels: Record<string, { label: string; order: number }> = {
  field: { label: "مقطع / رشته", order: 1 },
  grade: { label: "پایه تحصیلی", order: 2 },
  subject: { label: "درس", order: 3 },
  resourceType: { label: "نوع منبع", order: 4 },
  publisher: { label: "ناشر", order: 5 },
  genre: { label: "ژانر", order: 1 },
  translationType: { label: "ترجمه یا تألیف", order: 2 },
  mood: { label: "حال‌وهوای کتاب", order: 3 },
  author: { label: "نویسنده", order: 4 },
  brand: { label: "برند", order: 1 },
  purpose: { label: "کاربرد", order: 2 },
  tipSize: { label: "ضخامت نوک", order: 3 },
  inkType: { label: "نوع جوهر", order: 4 },
  paperWeight: { label: "گرماژ کاغذ", order: 5 },
};

export const filterGroupsByType: Record<string, string[]> = {
  educational: ["field", "grade", "subject", "resourceType", "publisher"],
  book: ["genre", "translationType", "mood", "author", "publisher"],
  stationery: ["brand", "purpose", "tipSize", "inkType", "paperWeight"],
  art: ["brand", "purpose", "paperWeight"],
  all: ["brand", "genre", "grade", "publisher", "purpose"],
};

export const priceRanges = [
  { label: "زیر ۲۰۰ هزار تومان", min: 0, max: 200000 },
  { label: "۲۰۰ تا ۵۰۰ هزار تومان", min: 200000, max: 500000 },
  { label: "۵۰۰ هزار تا ۱ میلیون", min: 500000, max: 1000000 },
  { label: "بالای ۱ میلیون تومان", min: 1000000, max: 5000000 },
];

export const sortOptions = [
  { value: "newest", label: "جدیدترین" },
  { value: "popular", label: "پرفروش‌ترین" },
  { value: "rating", label: "بیشترین امتیاز" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
];

export const educationStages = [
  {
    title: "ابتدایی",
    subtitle: "پایه اول تا ششم",
    grades: ["اول", "دوم", "سوم", "چهارم", "پنجم", "ششم"],
    icon: "Sprout",
    tone: "jade",
    href: `/shop/educational?field=${encodeURIComponent("ابتدایی")}`,
  },
  {
    title: "متوسطه اول",
    subtitle: "پایه هفتم تا نهم",
    grades: ["هفتم", "هشتم", "نهم"],
    icon: "Compass",
    tone: "gold",
    href: `/shop/educational?field=${encodeURIComponent("متوسطه اول")}`,
  },
  {
    title: "متوسطه دوم",
    subtitle: "تجربی، ریاضی، انسانی",
    grades: ["دهم", "یازدهم", "دوازدهم"],
    icon: "GraduationCap",
    tone: "navy",
    href: `/shop/educational?field=${["تجربی", "ریاضی", "انسانی", "فنی و حرفه‌ای"].map(encodeURIComponent).join(",")}`,
  },
  {
    title: "کنکور",
    subtitle: "جمع‌بندی و تست",
    grades: ["کنکور"],
    icon: "Target",
    tone: "rose",
    href: `/shop/educational?grade=${encodeURIComponent("کنکور")}`,
  },
];

export const bookGenres = [
  "رمان",
  "روان‌شناسی",
  "موفقیت",
  "فلسفه",
  "تاریخ",
  "کلاسیک",
  "شعر",
  "کودک و نوجوان",
  "دانشگاهی",
];

export const stationeryIcons = [
  "Pencil",
  "PenTool",
  "BookOpen",
  "Ruler",
  "Palette",
  "Brush",
  "Scissors",
  "Sticker",
  "NotebookPen",
  "Highlighter",
  "Paperclip",
  "Bookmark",
];

export const PAYMENT_GATEWAY = "درگاه پرداخت آزمایشی دارالفنون";
