"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

    setIsSubmitting(false);

    if (signInError) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/40">
            <Lock size={22} className="text-gold" />
          </span>
          <h1 className="mt-4 font-display text-xl font-bold text-cream">لوحة تحكم المتجر</h1>
          <p className="mt-1 text-sm text-cream/50">دخول مخصص للتاجر فقط</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-card bg-white p-6 shadow-navy">
          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-600">
              <AlertCircle size={15} />
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-navy mb-2">البريد الإلكتروني</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              dir="ltr"
              className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              placeholder="owner@store.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-bold text-navy mb-2">كلمة المرور</label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              dir="ltr"
              className="w-full rounded-xl border border-navy/15 px-4 py-3 text-sm outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-bold text-cream hover:bg-navy-light transition-colors disabled:opacity-60"
          >
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            تسجيل الدخول
          </button>
        </form>
      </div>
    </div>
  );
}
