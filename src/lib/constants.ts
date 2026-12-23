export const SITE = {
  name: "دارالفنون",
  tagline: "فروشگاه کتاب، لوازم‌التحریر و هنر",
  description:
    "دارالفنون؛ انتخابی شایسته برای اهل قلم و اندیشه. مرجع تخصصی کتاب‌های عمومی، منابع جامع کمک‌درسی، لوازم‌التحریر و وسایل تخصصی هنری.",
  phone: "۰۲۱-۶۶۴۰۱۲۳۴",
  phoneHref: "tel:+982166401234",
  mobile: "۰۹۱۲۲۳۴۵۶۷۸",
  mobileHref: "tel:+989122345678",
  email: "info@darolfonon.ir",
  address: "تهران، خیابان انقلاب، روبه‌روی دانشگاه تهران، پلاک ۱۴۰۵",
  hours: "شنبه تا پنجشنبه: ۹:۰۰ الی ۲۰:۳۰",
  instagram: "https://instagram.com/darolfonon_store",
  instagramHandle: "@darolfonon_store",
  rubika: "https://web.rubika.ir/",
  eitaa: "https://eitaa.com/darolfonon",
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
  accent: string;
  softBg: string;
  badgeBg: string;
  icon: string;
  aspectRatio: string;
  features: string[];
};

export const categories: CategoryMeta[] = [
  {
    slug: "educational",
    title: "کتاب‌های کمک‌درسی",
    shortTitle: "کمک‌درسی",
    subtitle: "از دبستان تا آزمون سراسری",
    description:
      "مسیر یادگیری را با منابع درست، کوتاه‌تر کن. درس‌نامه، تست، جمع‌بندی و کار و تمرین برای پایه‌ها و رشته‌های نظام آموزشی ایران.",
    href: "/shop/educational",
    color: "from-[#0c513f] to-[#1f7a61]",
    soft: "bg-[#edf4f0] dark:bg-[#122b22]",
    accent: "text-emerald-800 dark:text-emerald-300",
    softBg: "bg-[#edf4f0] dark:bg-[#122b22]",
    badgeBg: "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300",
    icon: "Bookmark",
    aspectRatio: "aspect-[3/4]",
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
    soft: "bg-[#edf3f8] dark:bg-[#142637]",
    accent: "text-sky-900 dark:text-sky-300",
    softBg: "bg-[#edf3f8] dark:bg-[#142637]",
    badgeBg: "bg-sky-100 text-sky-900 dark:bg-sky-950/80 dark:text-sky-300",
    icon: "LibraryBig",
    aspectRatio: "aspect-[3/4]",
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
    soft: "bg-[#faf4e9] dark:bg-[#2c2214]",
    accent: "text-amber-900 dark:text-amber-300",
    softBg: "bg-[#faf4e9] dark:bg-[#2c2214]",
    badgeBg: "bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300",
    icon: "PencilRuler",
    aspectRatio: "aspect-square",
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
    soft: "bg-[#f9eef1] dark:bg-[#311922]",
    accent: "text-rose-900 dark:text-rose-300",
    softBg: "bg-[#f9eef1] dark:bg-[#311922]",
    badgeBg: "bg-rose-100 text-rose-900 dark:bg-rose-950/80 dark:text-rose-300",
    icon: "Palette",
    aspectRatio: "aspect-square",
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
  { href: "/", label: "صفحه اصلی" },
  { href: "/shop/educational", label: "کمک‌درسی" },
  { href: "/shop/books", label: "کتاب عمومی" },
  { href: "/shop/stationery", label: "نوشت‌افزار" },
  { href: "/shop/art", label: "لوازم هنری" },
  { href: "/community", label: "حلقه کتاب‌خوان‌ها" },
];

export const grades = [
  "پیش‌دبستانی",
  "پایه اول",
  "پایه دوم",
  "پایه سوم",
  "پایه چهارم",
  "پایه پنجم",
  "پایه ششم",
  "پایه هفتم",
  "پایه هشتم",
  "پایه نهم",
  "پایه دهم",
  "پایه یازدهم",
  "پایه دوازدهم",
  "جامع و کنکور",
];

export const fields = ["ابتدایی", "متوسطه اول", "علوم تجربی", "ریاضی و فیزیک", "علوم انسانی", "فنی و حرفه‌ای"];

export const filterGroupLabels: Record<string, { label: string; order: number }> = {
  field: { label: "شاخه / رشته تحصیلی", order: 1 },
  grade: { label: "پایه تحصیلی", order: 2 },
  subject: { label: "عنوان درس", order: 3 },
  resourceType: { label: "نوع منبع آموزشی", order: 4 },
  publisher: { label: "ناشر", order: 5 },
  genre: { label: "موضوع و ژانر", order: 1 },
  translationType: { label: "اصالت اثر (تألیف/ترجمه)", order: 2 },
  mood: { label: "حال‌وهوای کتاب", order: 3 },
  author: { label: "پدیدآورنده", order: 4 },
  brand: { label: "برند سازنده", order: 1 },
  purpose: { label: "کاربری محصول", order: 2 },
  tipSize: { label: "ضخامت نوشتاری", order: 3 },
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
  { label: "کمتر از ۲۵۰ هزار تومان", min: 0, max: 250000 },
  { label: "۲۵۰ تا ۵۰۰ هزار تومان", min: 250000, max: 500000 },
  { label: "۵۰۰ هزار تا ۱ میلیون تومان", min: 500000, max: 1000000 },
  { label: "بیش از ۱ میلیون تومان", min: 1000000, max: 10000000 },
];

export const sortOptions = [
  { value: "newest", label: "تازه‌ترین‌ها" },
  { value: "popular", label: "پرفروش‌ترین‌ها" },
  { value: "rating", label: "محبوب‌ترین دیدگاه‌ها" },
  { value: "price-asc", label: "مناسب‌ترین قیمت" },
  { value: "price-desc", label: "بالاترین قیمت" },
];

export const educationStages = [
  {
    title: "دوره ابتدایی",
    subtitle: "پایه‌های اول تا ششم",
    grades: ["اول", "دوم", "سوم", "چهارم", "پنجم", "ششم"],
    icon: "Sprout",
    tone: "jade",
    href: `/shop/educational?field=${encodeURIComponent("ابتدایی")}`,
  },
  {
    title: "متوسطه اول",
    subtitle: "پایه‌های هفتم تا نهم",
    grades: ["هفتم", "هشتم", "نهم"],
    icon: "Compass",
    tone: "gold",
    href: `/shop/educational?field=${encodeURIComponent("متوسطه اول")}`,
  },
  {
    title: "متوسطه دوم",
    subtitle: "تجربی، ریاضی و انسانی",
    grades: ["دهم", "یازدهم", "دوازدهم"],
    icon: "GraduationCap",
    tone: "navy",
    href: `/shop/educational?field=${["تجربی", "ریاضی", "انسانی"].map(encodeURIComponent).join(",")}`,
  },
  {
    title: "کنکور سراسری",
    subtitle: "کتاب‌های جامع و جمع‌بندی",
    grades: ["کنکور"],
    icon: "Target",
    tone: "rose",
    href: `/shop/educational?grade=${encodeURIComponent("کنکور")}`,
  },
];

export const bookGenres = [
  "ادبیات داستانی و رمان",
  "روان‌شناسی و خودیاری",
  "فلسفه و علوم انسانی",
  "تاریخ و فرهنگ",
  "شعر و ادب کهن",
  "کودک و نوجوان",
  "دانشگاهی و تخصصی",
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