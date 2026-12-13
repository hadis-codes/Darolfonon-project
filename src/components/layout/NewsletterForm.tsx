"use client";

import { useState } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("ایمیل معتبر وارد کن");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast.success("به حلقه‌ی دارالفنون خوش آمدی", { description: "نامه‌های ماهانه‌ی کتاب و هنر برایت ارسال می‌شود." });
    }, 600);
  };

  return (
    <form onSubmit={submit} className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] p-1.5 backdrop-blur-md">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#dfbd70]">
        <Mail className="h-3.5 w-3.5" />
      </span>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="ایمیلت را بنویس..."
        className="min-w-0 flex-1 bg-transparent px-1 text-[11px] text-white outline-none placeholder:text-white/40"
        aria-label="ایمیل خبرنامه"
      />
      <button disabled={loading} className="flex shrink-0 items-center gap-1 rounded-full bg-[#dfbd70] px-3.5 py-2 text-[10px] font-extrabold text-[#10221d] transition-transform hover:scale-[1.02] disabled:opacity-60">
        {loading ? "..." : "عضویت"}
        <ArrowLeft className="h-3 w-3" />
      </button>
    </form>
  );
}
