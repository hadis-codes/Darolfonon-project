import Link from "next/link";
import { ArrowLeft, Backpack, BookOpen, GraduationCap, Pencil, Ruler, Sparkles, Star } from "lucide-react";

function StudentIllustration() {
  return (
    <svg viewBox="0 0 260 280" className="h-full w-full drop-shadow-2xl" aria-hidden>
      <defs>
        <linearGradient id="student-jacket" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#2c8c6f" />
          <stop offset="1" stopColor="#145a47" />
        </linearGradient>
        <linearGradient id="student-bag" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e8c97d" />
          <stop offset="1" stopColor="#bf8f35" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="255" rx="70" ry="12" fill="#071d17" opacity=".22" />
      <circle cx="130" cy="132" r="103" fill="#f3e8c7" opacity=".12" />
      <circle cx="130" cy="132" r="80" fill="#f3e8c7" opacity=".1" />
      <path d="M92 215c-6 17-8 28-9 37h25l5-37Z" fill="#253c34" />
      <path d="M139 215c4 15 7 27 9 37h25l-8-37Z" fill="#253c34" />
      <path d="M80 244c0-5 4-8 9-8h20c5 0 7 4 6 9-1 4-4 6-9 6H87c-4 0-7-3-7-7Z" fill="#f4efe2" />
      <path d="M161 241c0-4 3-7 8-7h19c6 0 9 4 8 9-.1 4-3 6-8 6h-19c-5 0-8-3-8-8Z" fill="#f4efe2" />
      <rect x="58" y="137" width="32" height="80" rx="14" fill="url(#student-bag)" transform="rotate(6 74 177)" />
      <path d="M68 146c3-10 11-16 20-17" stroke="#8e6725" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M87 191c-14 0-23 6-25 19 12 4 24 1 33-8Z" fill="#d6ae5c" />
      <path d="M97 121c-10 6-16 18-18 34-2 16 2 44 9 69h84c8-30 10-58 4-80-5-19-17-28-35-32Z" fill="url(#student-jacket)" />
      <path d="M110 125c7 12 15 19 27 21 11-2 20-8 27-19" stroke="#0c3f32" strokeWidth="3" fill="none" opacity=".45" />
      <path d="M126 129c5 13 7 26 5 40" stroke="#e9e2d1" strokeWidth="2" opacity=".25" />
      <path d="M86 156c-12 12-19 29-20 48 0 8 4 12 10 12 5 0 9-4 10-10 2-14 7-27 16-37" fill="#2a8669" />
      <path d="M191 157c11 12 17 27 18 44 0 8-4 12-10 12-5 0-9-4-10-10-2-13-7-24-14-33" fill="#17614c" />
      <circle cx="129" cy="82" r="38" fill="#edc29c" />
      <path d="M94 75c0-23 15-37 36-37 22 0 36 14 37 36-8-2-16-7-21-14-10 10-27 16-52 15Z" fill="#2a211b" />
      <path d="M100 67c-10 2-14 12-10 21 3 7 8 9 14 6" fill="#2a211b" />
      <path d="M160 58c8 8 8 21 2 31 7 12 5 25-3 33-4 4-9 4-12-1-12-19-10-43 4-62Z" fill="#2a211b" />
      <circle cx="164" cy="86" r="5" fill="#edc29c" />
      <path d="M113 82c0 3 2 5 5 5s5-2 5-5" stroke="#2a211b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M139 82c0 3 2 5 5 5s5-2 5-5" stroke="#2a211b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M123 99c4 4 10 4 14 0" stroke="#a7604f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="110" cy="92" rx="7" ry="4" fill="#df9a83" opacity=".35" />
      <ellipse cx="151" cy="92" rx="7" ry="4" fill="#df9a83" opacity=".35" />
      <path d="M188 182l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" fill="#e8c97d" opacity=".8" />
      <path d="M73 100l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#e8c97d" opacity=".6" />
      <path d="M143 160h45v55h-45z" fill="#f8f2e2" rx="3" />
      <path d="M143 160h45v55h-45Z" fill="#f8f2e2" />
      <path d="M143 160h7v55h-7Z" fill="#d8b368" />
      <path d="M158 173h20M158 180h20M158 187h14" stroke="#b7a37c" strokeWidth="2" strokeLinecap="round" />
      <path d="M133 214c3 7 7 10 13 8" stroke="#edc29c" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

function BackpackFriend() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 240 260" className="h-[88%] w-[88%] drop-shadow-2xl" aria-hidden>
          <defs>
            <linearGradient id="bag-body" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#f6eed8" />
              <stop offset="1" stopColor="#e2cda3" />
            </linearGradient>
            <linearGradient id="bag-pocket" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#2c8c6f" />
              <stop offset="1" stopColor="#0d3f32" />
            </linearGradient>
          </defs>
          <ellipse cx="120" cy="238" rx="62" ry="10" fill="#4e3b1b" opacity=".15" />
          <path d="M71 95c0-31 22-53 49-53s49 22 49 53" fill="none" stroke="#b99b58" strokeWidth="11" strokeLinecap="round" />
          <rect x="52" y="87" width="136" height="144" rx="38" fill="url(#bag-body)" />
          <rect x="65" y="104" width="110" height="112" rx="28" fill="none" stroke="#c7aa68" strokeWidth="2" opacity=".6" />
          <path d="M84 87v31M156 87v31" stroke="#b99b58" strokeWidth="7" strokeLinecap="round" />
          <rect x="82" y="160" width="76" height="55" rx="18" fill="url(#bag-pocket)" />
          <path d="M100 160v-12c0-12 8-19 20-19s20 7 20 19v12" fill="none" stroke="#d6ae5c" strokeWidth="3" />
          <circle cx="120" cy="183" r="8" fill="#e8c97d" />
          <path d="M120 183v12" stroke="#6d4d18" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="125" r="4.5" fill="#243f36" />
          <circle cx="140" cy="125" r="4.5" fill="#243f36" />
          <path d="M110 138c6 6 14 6 20 0" stroke="#8c5e36" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="90" cy="134" rx="7" ry="4" fill="#df9a83" opacity=".4" />
          <ellipse cx="150" cy="134" rx="7" ry="4" fill="#df9a83" opacity=".4" />
          <path d="M176 122l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#d6ae5c" />
          <path d="M64 58l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#d6ae5c" opacity=".7" />
        </svg>
      </div>
      <span className="absolute right-[8%] top-[8%] grid h-10 w-10 -rotate-12 place-items-center rounded-xl bg-[#0d3f32] text-[#e8c97d] shadow-lg float-medium">
        <Pencil className="h-4 w-4" />
      </span>
      <span className="absolute left-[6%] top-[35%] grid h-9 w-9 rotate-12 place-items-center rounded-full bg-white text-[#0d3f32] shadow-lg float-slow">
        <Ruler className="h-4 w-4" />
      </span>
      <span className="absolute bottom-[10%] right-[5%] grid h-9 w-9 -rotate-6 place-items-center rounded-lg bg-[#d6ae5c] text-[#10221d] shadow-lg float-medium">
        <BookOpen className="h-4 w-4" />
      </span>
    </div>
  );
}

export function SchoolBanners() {
  return (
    <section className="container-page">
      <div className="grid gap-3 lg:grid-cols-2">
        <Link
          href="/shop/educational"
          className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-[#0b3a2e] p-6 text-[#f4efe2] shadow-xl transition-transform duration-500 hover:-translate-y-1 sm:min-h-[330px] sm:p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(223,189,112,.18),transparent_45%),radial-gradient(circle_at_85%_100%,rgba(80,154,131,.2),transparent_45%)]" />
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="relative z-10 flex h-full flex-col">
            <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-wide text-[#dfbd70]">
              <GraduationCap className="h-3.5 w-3.5" /> مسیر کنکور ۱۴۰۵
            </span>
            <h3 className="mt-2 max-w-[280px] font-display text-[2.2rem] leading-[1.25] sm:text-[2.6rem]">
              با این کتاب‌ها<br /><span className="text-[#dfbd70]">کنکور رو قورت بده!</span>
            </h3>
            <p className="mt-2 max-w-[240px] text-[10px] leading-6 text-white/55">درس‌نامه، تست و جمع‌بندی، کنار هم و بدون سردرگمی.</p>
            <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[#dfbd70] px-4 py-2 text-[9px] font-extrabold text-[#10221d]">
              شروع مسیر <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
            </span>
          </div>
          <div className="absolute -left-4 bottom-0 h-[88%] w-[47%] opacity-95 transition-transform duration-700 group-hover:scale-[1.03] sm:left-2">
            <StudentIllustration />
          </div>
          <span className="absolute left-[8%] top-[10%] grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[#dfbd70] backdrop-blur">
            <Star className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/shop/stationery"
          className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#f8f0db,#e9d8ae)] p-6 text-[#29362a] shadow-xl transition-transform duration-500 hover:-translate-y-1 dark:bg-[linear-gradient(135deg,#2e2918,#171f16)] dark:text-[#f0ead9] sm:min-h-[330px] sm:p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(13,63,50,.12),transparent_45%)]" />
          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full border border-[#0d3f32]/10" />
          <div className="relative z-10 flex h-full flex-col">
            <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-wide text-[#8a6524] dark:text-[#d6b56b]">
              <Backpack className="h-3.5 w-3.5" /> کیف مدرسه، راحت‌تر از همیشه
            </span>
            <h3 className="mt-2 max-w-[290px] font-display text-[2.2rem] leading-[1.25] sm:text-[2.6rem]">
              هر چیزی که<br /><span className="text-[#8a6524] dark:text-[#dfbd70]">مدرسه لازم داره.</span>
            </h3>
            <p className="mt-2 max-w-[230px] text-[10px] leading-6 text-[#536052] dark:text-white/50">از دفتر و خودکار تا استیکر و بوکمارک؛ با کیفیتی که دوام بیاورد.</p>
            <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0d3f32] px-4 py-2 text-[9px] font-extrabold text-[#f4efe2]">
              خرید لوازم مدرسه <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
            </span>
          </div>
          <div className="absolute -left-4 bottom-0 h-[85%] w-[46%] transition-transform duration-700 group-hover:scale-[1.03]">
            <BackpackFriend />
          </div>
          <Sparkles className="absolute left-[12%] top-[12%] h-4 w-4 text-[#8a6524]/30" />
        </Link>
      </div>
    </section>
  );
}
