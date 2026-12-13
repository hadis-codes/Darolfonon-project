"use client";

import { useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { toast } from "sonner";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) return toast.error("نامت را بنویس");
    if (!email.includes("@")) return toast.error("ایمیل معتبر وارد کن");
    if (message.trim().length < 10) return toast.error("پیامت را کامل‌تر بنویس");
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim() }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "ارسال پیام انجام نشد");
      toast.success("پیامت رسید", { description: "در اولین فرصت کاری پاسخ می‌دهیم." });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ارسال پیام انجام نشد");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="surface rounded-2xl p-4 sm:p-5">
      <h3 className="text-[12px] font-extrabold">برایمان بنویس</h3>
      <p className="mt-1 text-[8.5px] text-[var(--muted)]">درباره سفارش، انتخاب کتاب یا همکاری؛ هر پیامی را می‌خوانیم.</p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">نام</span>
          <input value={name} onChange={(event) => setName(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="نام تو" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[8.5px] font-semibold">ایمیل</span>
          <input value={email} onChange={(event) => setEmail(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="you@example.com" dir="ltr" type="email" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-[8.5px] font-semibold">موضوع</span>
          <input value={subject} onChange={(event) => setSubject(event.target.value)} className="field !py-2.5 !text-[10px]" placeholder="مثلاً: پیشنهاد کتاب برای نوجوان" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-[8.5px] font-semibold">پیام</span>
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className="field resize-none !py-2.5 !text-[10px] leading-6" placeholder="پیامت را بنویس..." />
        </label>
      </div>
      <button disabled={sending} className="btn btn-primary mt-3 w-full !py-2.5 !text-[10px] disabled:opacity-60">
        {sending ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
        ارسال پیام
      </button>
    </form>
  );
}
