import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ArtProduct = {
  name: string;
  type: string;
  tone: string;
  pattern: string;
  author?: string | null;
  publisher?: string | null;
  brand?: string | null;
  purpose?: string | null;
  genre?: string | null;
  grade?: string | null;
  field?: string | null;
};

const palettes: Record<
  string,
  { bg: string; ink: string; accent: string; secondary: string; deep: string; glow: string; page: string }
> = {
  jade: {
    bg: "linear-gradient(145deg,#0a392d 0%,#145845 55%,#22735a 100%)",
    ink: "#f5f1e4",
    accent: "#dcb76a",
    secondary: "#9fcdb8",
    deep: "#082a22",
    glow: "rgba(111,190,158,.28)",
    page: "#eee7d4",
  },
  gold: {
    bg: "linear-gradient(145deg,#f7ebc8 0%,#e7cd8d 55%,#c9a452 100%)",
    ink: "#3a2d15",
    accent: "#7f5a1e",
    secondary: "#8a6a2e",
    deep: "#5f4517",
    glow: "rgba(255,245,205,.65)",
    page: "#fbf5e3",
  },
  rose: {
    bg: "linear-gradient(145deg,#faeef1 0%,#ecc9d3 55%,#cf94a5 100%)",
    ink: "#542336",
    accent: "#973f5a",
    secondary: "#8a5261",
    deep: "#6d2c42",
    glow: "rgba(255,235,240,.7)",
    page: "#fff7f8",
  },
  navy: {
    bg: "linear-gradient(145deg,#0e253a 0%,#1d405c 55%,#2e5a79 100%)",
    ink: "#f2f6f8",
    accent: "#d9b76f",
    secondary: "#a6c2d3",
    deep: "#0a1c2c",
    glow: "rgba(119,174,207,.25)",
    page: "#eae5d9",
  },
  cream: {
    bg: "linear-gradient(145deg,#fbf7ec 0%,#eee3c8 55%,#d8c59a 100%)",
    ink: "#443821",
    accent: "#936d29",
    secondary: "#8f7a4e",
    deep: "#6d5a30",
    glow: "rgba(255,252,240,.7)",
    page: "#fffdf8",
  },
  ink: {
    bg: "linear-gradient(145deg,#161f1c 0%,#273932 55%,#38564b 100%)",
    ink: "#f5f2e8",
    accent: "#cfad60",
    secondary: "#9fb8ab",
    deep: "#0f1714",
    glow: "rgba(153,198,174,.18)",
    page: "#eae3d2",
  },
  sage: {
    bg: "linear-gradient(145deg,#e5efe1 0%,#c1d6bb 55%,#91b18e 100%)",
    ink: "#243d2b",
    accent: "#6f5522",
    secondary: "#507353",
    deep: "#3f5b43",
    glow: "rgba(244,252,239,.75)",
    page: "#fbfdf8",
  },
  terracotta: {
    bg: "linear-gradient(145deg,#71362a 0%,#9c4f3a 55%,#bf7456 100%)",
    ink: "#fcf5e9",
    accent: "#e9c47d",
    secondary: "#e5b39b",
    deep: "#55281f",
    glow: "rgba(238,157,111,.26)",
    page: "#f3e9d7",
  },
  lilac: {
    bg: "linear-gradient(145deg,#f4eef8 0%,#ddcdea 55%,#bea5d5 100%)",
    ink: "#3e3056",
    accent: "#775892",
    secondary: "#78668c",
    deep: "#584271",
    glow: "rgba(255,249,255,.7)",
    page: "#fffaff",
  },
  sky: {
    bg: "linear-gradient(145deg,#e4f0f5 0%,#c1dbe7 55%,#95bfd2 100%)",
    ink: "#1c3e50",
    accent: "#8d642a",
    secondary: "#426d81",
    deep: "#30586a",
    glow: "rgba(246,253,255,.75)",
    page: "#fbfeff",
  },
};

function CoverPattern({ variant, color }: { variant: string; color: string }) {
  const common = { fill: "none", stroke: color, strokeWidth: 1.1, opacity: 0.26 };
  switch (variant) {
    case "sun":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="100" cy="78" r="38" {...common} />
          <circle cx="100" cy="78" r="56" {...common} opacity=".14" strokeDasharray="2 6" />
          {Array.from({ length: 18 }).map((_, i) => (
            <line
              key={i}
              x1="100"
              y1="78"
              x2={Math.round((100 + 78 * Math.cos((i * Math.PI) / 9)) * 100) / 100}
              y2={Math.round((78 + 78 * Math.sin((i * Math.PI) / 9)) * 100) / 100}
              {...common}
              opacity=".12"
            />
          ))}
          <path d="M20 226c40-22 80-22 120 0s60 20 60 20" {...common} />
        </svg>
      );
    case "waves":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          {[195, 215, 235, 255].map((y, i) => (
            <path key={y} d={`M-20 ${y} C 30 ${y - 28}, 65 ${y + 20}, 110 ${y - 6} S 180 ${y - 46}, 225 ${y - 8}`} {...common} opacity={0.1 + i * 0.05} />
          ))}
          <circle cx="156" cy="62" r="30" {...common} opacity=".15" />
        </svg>
      );
    case "stars":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          {[
            [34, 45, 1.4],
            [154, 34, 1],
            [172, 91, 1.8],
            [26, 142, 1],
            [144, 188, 1.5],
            [46, 232, 1.2],
            [171, 244, 1.1],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={color} opacity=".5" />
          ))}
          <path d="M34 45 154 34 172 91 46 232 171 244" {...common} opacity=".12" />
          <path d="M100 104c10-22 14 4 30 8-16 6-18 30-30 8-12 22-14-2-30-8 16-4 18-30 30-8Z" {...common} opacity=".22" />
        </svg>
      );
    case "leaf":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M174 24c-76 42-94 112-120 218" {...common} />
          <path d="M167 42c-8 0-15-7-17-17 10-1 17 6 17 17Z" {...common} />
          <path d="M150 65c-4-8 1-17 11-21 3 9-2 17-11 21Z" {...common} />
          <path d="M132 93c-8-2-12-11-8-20 8 3 12 11 8 20Z" {...common} />
          <path d="M113 124c-8-3-11-12-7-21 9 4 12 12 7 21Z" {...common} />
          <path d="M96 158c-8-3-11-12-7-21 8 4 11 12 7 21Z" {...common} />
          <path d="M79 193c-8-3-10-12-6-20 8 3 10 11 6 20Z" {...common} />
          <circle cx="47" cy="74" r="34" {...common} opacity=".12" />
        </svg>
      );
    case "bloom":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          {[
            [40, 54, 13],
            [159, 79, 9],
            [61, 219, 10],
            [166, 218, 14],
          ].map(([x, y, r], i) => (
            <g key={i} opacity=".28" stroke={color} fill="none">
              {Array.from({ length: 5 }).map((_, p) => (
                <ellipse key={p} cx={x} cy={y - r} rx={r * 0.55} ry={r} transform={`rotate(${p * 72} ${x} ${y})`} />
              ))}
              <circle cx={x} cy={y} r={r * 0.35} fill={color} opacity=".4" />
            </g>
          ))}
          <path d="M40 66c40 54 32 110 81 148" {...common} opacity=".14" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <g {...common} opacity=".14">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h${i}`} x1="0" y1={i * 35} x2="200" y2={i * 35} />
            ))}
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 34} y1="0" x2={i * 34} y2="280" />
            ))}
          </g>
          <circle cx="156" cy="196" r="46" {...common} opacity=".18" />
          <circle cx="156" cy="196" r="64" {...common} opacity=".1" strokeDasharray="3 5" />
        </svg>
      );
    case "brush":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M22 196c42-62 74 22 110-38 22-36 38-18 50-56 6 44-4 94-42 125-45 37-99 23-118-31Z" fill={color} opacity=".13" />
          <path d="M62 37c34 13 45 43 39 76-22-2-41-17-48-38-5-16 0-29 9-38Z" fill="none" stroke={color} opacity=".2" />
          <path d="M151 49c15 8 21 23 17 40-16-2-27-12-31-25-3-8 4-12 14-15Z" fill="none" stroke={color} opacity=".2" />
        </svg>
      );
    case "constellation":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M27 60 74 38 121 72 168 49 150 113 178 154 118 168 89 214 47 189 26 143Z" {...common} opacity=".15" />
          {[
            [27, 60, 2.4],
            [74, 38, 1.4],
            [121, 72, 2],
            [168, 49, 1.3],
            [150, 113, 1.8],
            [178, 154, 1.2],
            [118, 168, 2],
            [89, 214, 1.4],
            [47, 189, 1.7],
            [26, 143, 1.2],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={color} opacity=".55" />
          ))}
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M42 255V119a58 58 0 0 1 116 0v136" {...common} />
          <path d="M59 255V126a41 41 0 0 1 82 0v129" {...common} opacity=".18" />
          <path d="M76 255V133a24 24 0 0 1 48 0v122" {...common} opacity=".12" />
          <circle cx="100" cy="44" r="4" fill={color} opacity=".45" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 280" className="absolute inset-0 h-full w-full" aria-hidden>
          <circle cx="150" cy="56" r="42" {...common} opacity=".2" />
          <circle cx="150" cy="56" r="68" {...common} opacity=".1" strokeDasharray="2 6" />
          <path d="M28 224h144" {...common} opacity=".18" />
          <path d="M46 238h108" {...common} opacity=".12" />
        </svg>
      );
  }
}

function BookVisual({ product }: { product: ArtProduct }) {
  const palette = palettes[product.tone] ?? palettes.jade;
  const isEdu = product.type === "educational";
  const label = isEdu ? product.field ?? "کمک‌درسی" : product.genre ?? "کتاب";
  const author = isEdu ? product.publisher : product.author;

  return (
    <div className="absolute inset-0" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-x-[9%] bottom-[8%] top-[8%] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
        <div
          className="absolute bottom-[1.5%] left-[4.5%] top-[1.5%] w-[10%] rounded-l-[6px]"
          style={{ background: `repeating-linear-gradient(180deg, ${palette.page} 0 2px, #d8cfb9 2px 3px, ${palette.page} 3px 5px)`, boxShadow: "-2px 3px 10px rgba(0,0,0,.22)" }}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-[3px_10px_10px_3px]"
          style={{
            background: palette.bg,
            boxShadow: `14px 22px 34px -12px rgba(4,18,14,.5), inset 8px 0 18px rgba(0,0,0,.16), inset -1px 0 0 ${palette.accent}55`,
          }}
        >
          <div className="absolute inset-y-0 right-0 w-[6%] bg-gradient-to-l from-black/30 via-black/5 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[2.5%] bg-white/10" />
          <CoverPattern variant={product.pattern} color={palette.accent} />
          <div className="relative flex h-full flex-col p-[8%]">
            <div className="flex items-start justify-between gap-1">
              <span
                className="rounded-full px-2 py-[3px] font-bold uppercase tracking-wider"
                style={{
                  fontSize: "clamp(5px,3.2cqw,10px)",
                  background: `${palette.accent}24`,
                  border: `0.5px solid ${palette.accent}66`,
                  color: palette.ink,
                }}
              >
                {label}
              </span>
              <span className="text-center leading-none" style={{ color: palette.accent, fontSize: "clamp(4px,2.4cqw,8px)" }}>
                دارالفنون
              </span>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <span className="mb-[6%] h-px w-8" style={{ background: palette.accent, opacity: 0.7 }} />
              <h3
                className="line-clamp-3 w-full font-bold leading-[1.6]"
                style={{
                  color: palette.ink,
                  fontSize: "clamp(10px,7.2cqw,26px)",
                  textShadow: product.tone === "gold" || product.tone === "cream" || product.tone === "sage" ? "none" : "0 1px 12px rgba(0,0,0,.18)",
                }}
              >
                {product.name}
              </h3>
              <span className="mt-[6%] h-px w-10" style={{ background: palette.accent, opacity: 0.55 }} />
              {isEdu && product.grade ? (
                <span
                  className="mt-[7%] rounded-full px-3 py-1"
                  style={{ border: `0.5px solid ${palette.accent}55`, color: palette.ink, opacity: 0.8, fontSize: "clamp(5px,2.8cqw,9px)" }}
                >
                  {product.grade} {product.field ? `· ${product.field}` : ""}
                </span>
              ) : null}
            </div>

            <div className="text-center leading-tight" style={{ color: palette.ink, opacity: 0.8 }}>
              <p className="line-clamp-1 font-semibold" style={{ fontSize: "clamp(5px,3.2cqw,10px)" }}>
                {author}
              </p>
              {!isEdu && product.publisher ? (
                <p className="mt-0.5 line-clamp-1" style={{ fontSize: "clamp(4px,2.5cqw,8px)", opacity: 0.7 }}>
                  {product.publisher}
                </p>
              ) : null}
            </div>
          </div>
          <div className="absolute right-[2%] top-0 h-[26%] w-[5%]">
            <div className="h-full w-full" style={{ background: palette.accent, clipPath: "polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)", opacity: 0.9 }} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[3%] left-[14%] h-[4%] w-[64%] rounded-full bg-black/25 blur-md" />
    </div>
  );
}

function PenScene({ palette }: { palette: (typeof palettes)[string] }) {
  const pens = [
    { color: palette.deep, cap: palette.accent, rotate: -24, left: "27%", h: "66%", w: "10%" },
    { color: palette.secondary, cap: palette.ink, rotate: -7, left: "46%", h: "72%", w: "10%" },
    { color: palette.accent, cap: palette.deep, rotate: 14, left: "64%", h: "62%", w: "9%" },
  ];
  return (
    <div className="absolute inset-0">
      <div className="absolute bottom-[18%] left-1/2 h-[34%] w-[62%] -translate-x-1/2 rounded-[50%] blur-xl" style={{ background: palette.glow }} />
      {pens.map((pen, i) => (
        <div
          key={i}
          className="absolute top-1/2 rounded-full transition-transform duration-500 group-hover:-translate-y-1"
          style={{
            left: pen.left,
            width: pen.w,
            height: pen.h,
            transform: `translateY(-50%) rotate(${pen.rotate}deg)`,
            background: `linear-gradient(90deg, rgba(255,255,255,.2), ${pen.color} 18%, ${pen.color} 72%, rgba(0,0,0,.25))`,
            boxShadow: "4px 10px 14px rgba(0,0,0,.25), inset 1px 0 0 rgba(255,255,255,.25)",
            transitionDelay: `${i * 40}ms`,
          }}
        >
          <div className="absolute -top-[5%] left-0 h-[18%] w-full rounded-t-full" style={{ background: pen.cap }} />
          <div className="absolute -top-[3%] left-[15%] h-[27%] w-[15%] rounded-full" style={{ background: "rgba(255,255,255,.35)" }} />
          <div className="absolute bottom-0 left-1/2 h-[7%] w-[38%] -translate-x-1/2 rounded-b-full" style={{ background: palette.ink, opacity: 0.85 }} />
          <div className="absolute bottom-[8%] left-1/2 h-[20%] w-[70%] -translate-x-1/2 rounded-sm" style={{ background: "rgba(255,255,255,.14)" }} />
        </div>
      ))}
      <Sparkles color={palette.accent} />
    </div>
  );
}

function MarkerScene({ palette }: { palette: (typeof palettes)[string] }) {
  const colors = ["#f4b8c8", "#d4c2ef", "#b7dfcb", "#f3d69a", "#b9d9ed"];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative flex h-[58%] w-[70%] items-end justify-center gap-[3%]">
        {colors.map((color, i) => (
          <div
            key={color}
            className="relative h-[80%] w-[15%] rounded-[4px] transition-transform duration-500 group-hover:-translate-y-2"
            style={{
              background: `linear-gradient(90deg, ${color}, #ffffffbb 38%, ${color})`,
              transform: `rotate(${(i - 2) * 6}deg) translateY(${Math.abs(i - 2) * 4}%)`,
              boxShadow: "5px 10px 16px rgba(0,0,0,.2)",
              transitionDelay: `${i * 35}ms`,
            }}
          >
            <div className="absolute top-0 h-[19%] w-full rounded-t-[4px]" style={{ background: palette.deep, opacity: 0.9 }} />
            <div className="absolute top-[22%] left-0 h-[3%] w-full" style={{ background: palette.accent, opacity: 0.55 }} />
            <div className="absolute bottom-[7%] left-1/2 h-[30%] w-[60%] -translate-x-1/2 rounded-sm bg-white/30" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-[16%] h-[3%] w-[60%] rounded-full bg-black/25 blur-md" />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function NotebookScene({ palette }: { palette: (typeof palettes)[string] }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="relative h-[70%] w-[51%] rotate-[-7deg] rounded-r-[10px] rounded-l-[3px] transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:-translate-y-1"
        style={{
          background: palette.bg,
          boxShadow: "18px 24px 30px -12px rgba(0,0,0,.42), inset 5px 0 12px rgba(0,0,0,.18)",
          border: `1px solid ${palette.accent}33`,
        }}
      >
        <div className="absolute inset-y-0 right-0 w-[7%] bg-black/15" />
        <div className="absolute inset-y-0 left-0 w-[5%]" style={{ background: "repeating-linear-gradient(180deg,#f5edda 0 2px,#d9cfb9 2px 3px)" }} />
        <div className="absolute inset-0 p-[15%] text-center" style={{ containerType: "inline-size" }}>
          <p style={{ color: palette.ink, fontSize: "clamp(5px,4cqw,10px)", letterSpacing: "0.2em", opacity: 0.75 }}>DAROLFONON</p>
          <div className="mx-auto my-[10%] h-px w-[40%]" style={{ background: palette.accent }} />
          <p className="font-display leading-tight" style={{ color: palette.ink, fontSize: "clamp(12px,11cqw,28px)" }}>
            {palette === palettes.gold ? "روزهای خوب" : "برنامه‌ی من"}
          </p>
          <div className="mt-[14%] space-y-[7%]">
            {[82, 64, 74, 50].map((w, i) => (
              <div key={i} className="h-px rounded" style={{ width: `${w}%`, background: palette.ink, opacity: 0.2 }} />
            ))}
          </div>
          <div
            className="absolute bottom-[8%] right-[10%] flex h-[15%] w-[15%] items-center justify-center rounded-full border"
            style={{ borderColor: `${palette.accent}80`, color: palette.accent }}
          >
            <span style={{ fontSize: "clamp(4px,2.5cqw,7px)" }}>۱۴۰۵</span>
          </div>
        </div>
        <div className="absolute bottom-0 right-[14%] top-0 w-[2.5%]" style={{ background: palette.accent, opacity: 0.75 }} />
      </div>
      <div
        className="absolute bottom-[14%] right-[25%] h-[54%] w-[4.5%] rotate-[32deg] rounded-full transition-transform duration-500 group-hover:rotate-[26deg]"
        style={{ background: `linear-gradient(180deg,${palette.deep},${palette.ink})`, boxShadow: "3px 5px 10px rgba(0,0,0,.3)" }}
      >
        <div className="absolute left-0 top-0 h-[16%] w-full rounded-full" style={{ background: palette.accent }} />
      </div>
      <div className="absolute bottom-[13%] h-[3%] w-[58%] rounded-full bg-black/25 blur-md" />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function PencilScene({ palette }: { palette: (typeof palettes)[string] }) {
  const colors = [palette.accent, palette.secondary, "#d9a08c", "#7da790", "#c4a9d4"];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[66%] w-[58%]">
        {colors.map((color, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 w-[8%] origin-bottom rounded-t-sm transition-transform duration-500 group-hover:-translate-y-2"
            style={{
              height: "90%",
              background: `linear-gradient(90deg,rgba(0,0,0,.2),${color} 30%,${color} 70%,rgba(255,255,255,.25))`,
              transform: `translate(-50%,-50%) rotate(${(i - 2) * 15}deg) translateY(-8%)`,
              boxShadow: "4px 8px 12px rgba(0,0,0,.18)",
              transitionDelay: `${i * 30}ms`,
            }}
          >
            <div className="absolute bottom-0 left-0 h-[9%] w-full rounded-b-sm" style={{ background: palette.ink }} />
            <div className="absolute bottom-[8%] left-0 h-[14%] w-full bg-[#eac9a5]" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
            <div className="absolute -top-[2%] left-[10%] h-[4%] w-[80%] rounded-full bg-black/30" />
          </div>
        ))}
      </div>
      <div className="absolute bottom-[13%] h-[3%] w-[54%] rounded-full bg-black/20 blur-md" />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function KitScene({ palette }: { palette: (typeof palettes)[string] }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[52%] w-[70%]">
        <div
          className="absolute bottom-0 left-1/2 h-[70%] w-full -translate-x-1/2 rounded-[28%_28%_16%_16%/42%_42%_20%_20%] transition-transform duration-500 group-hover:-translate-y-1"
          style={{ background: palette.bg, boxShadow: "10px 18px 28px rgba(0,0,0,.3), inset 0 2px 0 rgba(255,255,255,.22)" }}
        >
          <div className="absolute inset-x-[10%] top-[28%] h-[2px]" style={{ background: palette.accent, opacity: 0.65 }} />
          <div className="absolute inset-x-0 top-[18%] flex justify-center">
            <div className="h-3 w-8 rounded-full" style={{ background: palette.accent }} />
          </div>
        </div>
        <div className="absolute bottom-[58%] left-[28%] h-[48%] w-[5%] rotate-[18deg] rounded-full" style={{ background: palette.accent }} />
        <div className="absolute bottom-[58%] left-[42%] h-[55%] w-[5%] rotate-[5deg] rounded-full" style={{ background: palette.secondary }} />
        <div className="absolute bottom-[58%] left-[57%] h-[45%] w-[5%] -rotate-[13deg] rounded-full" style={{ background: palette.ink, opacity: 0.8 }} />
      </div>
      <Sparkles color={palette.accent} />
    </div>
  );
}

function GoodiesScene({ palette }: { palette: (typeof palettes)[string] }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[18%] top-[24%] h-[52%] w-[22%] rotate-[-18deg] rounded-sm border border-white/30 bg-white/90 shadow-xl">
        <div className="absolute inset-x-0 top-0 h-[32%]" style={{ background: palette.bg }} />
        <div className="absolute inset-x-[18%] top-[42%] h-px bg-black/20" />
        <div className="absolute inset-x-[18%] top-[55%] h-px w-[50%] bg-black/10" />
        <div className="absolute bottom-[12%] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full" style={{ background: palette.accent }} />
      </div>
      <div className="absolute right-[18%] top-[32%] h-[40%] w-[20%] rotate-[12deg] rounded-sm bg-white/80 shadow-lg">
        <div className="absolute inset-x-0 top-0 h-[28%]" style={{ background: palette.accent, opacity: 0.7 }} />
        <div className="absolute inset-[15%] rounded-full border border-black/10" />
      </div>
      <div className="absolute bottom-[22%] right-[25%] h-[16%] w-[20%] rotate-[-10deg] rounded-sm" style={{ background: palette.secondary }} />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function PaletteScene({ palette }: { palette: (typeof palettes)[string] }) {
  const colors = ["#e15f56", "#e9b949", "#6aa98a", "#5b8ec4", "#b76ca4", "#e8d6b0"];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="relative h-[48%] w-[68%] -rotate-[8deg] rounded-[50%] transition-transform duration-500 group-hover:-translate-y-1"
        style={{ background: "linear-gradient(140deg,#e9d2a7,#c79e64)", boxShadow: "14px 20px 28px -8px rgba(0,0,0,.35), inset 2px 2px 8px rgba(255,255,255,.5)" }}
      >
        <div className="absolute left-[20%] top-[24%] h-[40%] w-[18%] rounded-[50%]" style={{ background: "rgba(70,40,20,.25)", boxShadow: "inset 2px 2px 6px rgba(0,0,0,.3)" }} />
        {colors.map((color, i) => (
          <div
            key={color}
            className="absolute rounded-[50%]"
            style={{
              width: "13%",
              height: "18%",
              left: `${40 + (i % 3) * 18}%`,
              top: `${20 + Math.floor(i / 3) * 32}%`,
              background: `radial-gradient(circle at 35% 30%, #ffffff88, ${color} 45%, ${color})`,
              boxShadow: "inset -1px -1px 4px rgba(0,0,0,.2)",
            }}
          />
        ))}
      </div>
      <div
        className="absolute bottom-[26%] right-[12%] h-[58%] w-[5%] rotate-[38deg] rounded-full transition-transform duration-500 group-hover:rotate-[30deg]"
        style={{ background: "linear-gradient(90deg,#5b3b26,#9d6a3e 45%,#5b3b26)", boxShadow: "5px 7px 12px rgba(0,0,0,.3)" }}
      >
        <div className="absolute -top-[6%] left-1/2 h-[18%] w-[180%] -translate-x-1/2 rounded-full" style={{ background: palette.ink }} />
      </div>
      <Sparkles color={palette.accent} />
    </div>
  );
}

function BrushJarScene({ palette }: { palette: (typeof palettes)[string] }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[74%] w-[54%]">
        {[
          { c: palette.accent, r: -22, h: "68%", l: "18%" },
          { c: palette.secondary, r: -6, h: "82%", l: "38%" },
          { c: palette.ink, r: 12, h: "70%", l: "58%" },
          { c: palette.deep, r: 25, h: "58%", l: "74%" },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute bottom-[32%] w-[5.5%] origin-bottom rounded-full transition-transform duration-500 group-hover:-translate-y-2"
            style={{
              left: b.l,
              height: b.h,
              background: "linear-gradient(90deg,#7d5433,#c89a63 50%,#6d4528)",
              transform: `rotate(${b.r}deg)`,
              boxShadow: "3px 5px 10px rgba(0,0,0,.22)",
              transitionDelay: `${i * 35}ms`,
            }}
          >
            <div className="absolute -top-[8%] left-1/2 h-[22%] w-[130%] -translate-x-1/2 rounded-[50%]" style={{ background: b.c }} />
          </div>
        ))}
        <div className="absolute bottom-0 left-1/2 h-[35%] w-[66%] -translate-x-1/2 rounded-b-[18px] rounded-t-[6px] border border-white/30 bg-white/15 backdrop-blur-sm" style={{ boxShadow: "inset 0 4px 12px rgba(255,255,255,.16), 0 12px 20px rgba(0,0,0,.28)" }}>
          <div className="absolute inset-x-0 top-[18%] h-px bg-white/30" />
        </div>
      </div>
      <div className="absolute inset-x-[20%] bottom-[12%] h-[8%] rounded-full bg-black/25 blur-xl" />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function CanvasScene({ palette }: { palette: (typeof palettes)[string] }) {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[72%] w-[62%]">
        <div className="absolute bottom-0 left-[18%] h-[72%] w-[5%] origin-bottom rotate-[16deg] rounded-full" style={{ background: "#9d7445" }} />
        <div className="absolute bottom-0 right-[18%] h-[72%] w-[5%] origin-bottom -rotate-[16deg] rounded-full" style={{ background: "#9d7445" }} />
        <div
          className="absolute inset-x-0 top-[2%] h-[66%] rounded-sm border-[6px] border-[#d9bf93] bg-[#fbf8ef] shadow-2xl"
          style={{ boxShadow: "10px 16px 28px rgba(0,0,0,.3)" }}
        >
          <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden>
            <rect width="200" height="130" fill="#f8f3e6" />
            <circle cx="140" cy="42" r="20" fill={palette.accent} opacity=".85" />
            <path d="M0 108C42 67 61 93 94 73s59-9 106 27v30H0Z" fill="#3c705b" opacity=".85" />
            <path d="M0 118c48-23 79 1 108-12s58-5 92 5v19H0Z" fill="#1b5342" opacity=".9" />
            <path d="M18 98c18-21 40-25 57-12" stroke="#d8a34a" strokeWidth="2" fill="none" opacity=".7" />
          </svg>
        </div>
        <div className="absolute bottom-[15%] left-[8%] h-[20%] w-[12%] rounded-md border border-white/20 bg-white/20">
          <div className="absolute inset-x-[20%] top-[18%] h-[60%]" style={{ background: palette.accent, opacity: 0.7 }} />
        </div>
      </div>
      <Sparkles color={palette.accent} />
    </div>
  );
}

function PaintTubesScene({ palette }: { palette: (typeof palettes)[string] }) {
  const colors = ["#d46a55", "#dfb64d", "#5f9b7b", "#5d86bd"];
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[56%] w-[64%]">
        {colors.map((c, i) => (
          <div
            key={c}
            className="absolute bottom-0 w-[22%] rounded-t-[10px] rounded-b-[4px] transition-transform duration-500 group-hover:-translate-y-1"
            style={{
              left: `${6 + i * 23}%`,
              height: `${62 + (i % 2) * 16}%`,
              background: `linear-gradient(90deg,#ded7c8,#f7f3e8 40%,#c9beab)`,
              transform: `rotate(${(i - 1.5) * 5}deg)`,
              boxShadow: "8px 12px 18px rgba(0,0,0,.24)",
              transitionDelay: `${i * 40}ms`,
            }}
          >
            <div className="absolute inset-x-[16%] top-[12%] h-[26%] rounded-sm" style={{ background: c }} />
            <div className="absolute inset-x-[16%] bottom-[14%] flex flex-col items-center gap-[3px]">
              <div className="h-px w-[80%] bg-black/20" />
              <div className="h-px w-[60%] bg-black/15" />
            </div>
            <div className="absolute -top-[12%] left-1/2 h-[14%] w-[50%] -translate-x-1/2 rounded-sm bg-[#3b403e]" />
            <div className="absolute -top-[21%] left-1/2 h-[10%] w-[22%] -translate-x-1/2 rounded-full" style={{ background: c }} />
          </div>
        ))}
      </div>
      <div className="absolute left-[18%] top-[22%] h-[18%] w-[18%] rotate-12 rounded-[50%] opacity-50 blur-lg" style={{ background: palette.accent }} />
      <Sparkles color={palette.accent} />
    </div>
  );
}

function Sparkles({ color }: { color: string }) {
  return (
    <>
      {[
        [12, 16, 2],
        [85, 11, 1.4],
        [92, 74, 2],
        [8, 62, 1.2],
        [19, 89, 1.6],
      ].map(([l, t, s], i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{ left: `${l}%`, top: `${t}%`, width: s * 2, height: s * 2, background: color, opacity: 0.55, boxShadow: `0 0 8px ${color}` }}
        />
      ))}
    </>
  );
}

export function ProductArt({
  product,
  className,
  detail = false,
}: {
  product: ArtProduct;
  className?: string;
  detail?: boolean;
}) {
  const palette = palettes[product.tone] ?? palettes.jade;
  const isBook = product.type === "book" || product.type === "educational";
  const purpose = product.purpose ?? "";

  let scene: React.ReactNode;
  if (isBook) {
    scene = <BookVisual product={product} />;
  } else if (product.type === "stationery") {
    if (/پلنر|یادداشت|ژورنال|جزوه|کلاس/.test(purpose)) scene = <NotebookScene palette={palette} />;
    else if (/هایلایت/.test(purpose)) scene = <MarkerScene palette={palette} />;
    else if (/مداد|طراحی/.test(purpose)) scene = <PencilScene palette={palette} />;
    else if (/جامدادی|ابزار|تراش/.test(purpose)) scene = <KitScene palette={palette} />;
    else if (/بوکمارک|استیکر/.test(purpose)) scene = <GoodiesScene palette={palette} />;
    else scene = <PenScene palette={palette} />;
  } else {
    if (/قلم‌مو/.test(purpose)) scene = <BrushJarScene palette={palette} />;
    else if (/بوم/.test(purpose)) scene = <CanvasScene palette={palette} />;
    else if (/طراحی|پاستل|مداد/.test(purpose)) scene = <PencilScene palette={palette} />;
    else if (/گواش|اکریلیک|رنگ/.test(purpose)) scene = <PaintTubesScene palette={palette} />;
    else scene = <PaletteScene palette={palette} />;
  }

  const ambientStyle: CSSProperties = {
    background: `radial-gradient(circle at 50% 30%, ${palette.glow}, transparent 62%)`,
  };

  return (
    <div
      className={cn("paper-grain relative h-full w-full overflow-hidden", className)}
      style={{ background: palette.bg }}
    >
      <div className="absolute inset-0" style={ambientStyle} />
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `linear-gradient(${palette.accent} 1px,transparent 1px),linear-gradient(90deg,${palette.accent} 1px,transparent 1px)`,
          backgroundSize: detail ? "54px 54px" : "34px 34px",
          maskImage: "radial-gradient(circle at 50% 50%, black, transparent 80%)",
        }}
      />
      <div className="absolute -left-[25%] -top-[30%] h-[70%] w-[70%] rounded-full border border-white/10" />
      <div className="absolute -bottom-[35%] -right-[20%] h-[75%] w-[75%] rounded-full border border-white/10" />
      {scene}
      <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-black/20 to-transparent" />
      <div className="absolute bottom-[5%] left-1/2 flex -translate-x-1/2 items-center gap-1.5 text-[7px] font-semibold tracking-[0.2em]" style={{ color: palette.ink, opacity: 0.55 }}>
        <span className="h-1 w-1 rounded-full" style={{ background: palette.accent }} />
        DAROLFONON
        <span className="h-1 w-1 rounded-full" style={{ background: palette.accent }} />
      </div>
    </div>
  );
}
