import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/lalezar/arabic.css";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { AppToaster } from "@/components/providers/AppToaster";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "دارالفنون | کتاب، لوازم‌التحریر و لوازم هنری",
    template: "%s | دارالفنون",
  },
  description:
    "دارالفنون؛ فروشگاه آنلاین کتاب، لوازم‌التحریر و لوازم هنری. از مهد کودک تا دانشگاه، برای هر مسیر یادگیری و هر لحظه‌ی خلق کردن.",
  keywords: ["دارالفنون", "کتاب", "لوازم تحریر", "لوازم هنری", "کتاب کمک درسی", "کنکور", "خرید کتاب"],
  openGraph: {
    title: "دارالفنون | کتاب، تحریر، هنر",
    description: "از کلمه تا رنگ؛ هر آنچه برای یاد گرفتن و خلق کردن لازم داری.",
    type: "website",
    locale: "fa_IR",
    siteName: "دارالفنون",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#071711" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('df-theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <StoreProvider>
            {children}
            <AppToaster />
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
