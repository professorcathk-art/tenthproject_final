"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useI18n } from "@/components/i18n/provider";

const DECEMBER_EVENT = "2026-12-10";

export function WebinarSignupButton({ className = "" }: { className?: string }) {
  const { dict, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "" });

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => {
      window.location.assign("/webinar");
    }, 900);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/webinar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, event: DECEMBER_EVENT }),
    });
    setLoading(false);
    if (!res.ok) {
      setError(dict.courses.webinarError);
      return;
    }
    setSubmitted(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setSubmitted(false);
          setError("");
        }}
        className={`group relative inline-flex min-h-[4.75rem] w-full items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-amber-200 via-amber-400 to-orange-400 px-5 py-3.5 text-left text-slate-950 shadow-[0_0_0_1px_rgba(255,255,255,0.55),0_14px_36px_-8px_rgba(245,158,11,0.95)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.7),0_20px_44px_-8px_rgba(245,158,11,1)] sm:w-auto ${className}`}
      >
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.7),transparent_42%)]" />
        <span className="relative flex min-w-[8.5rem] flex-col gap-1.5">
          <span className="text-[17px] font-bold leading-none tracking-[0.04em]">
            {locale === "en" ? "Register free" : "免費報名"}
          </span>
          <span className="text-[15px] font-semibold leading-none tracking-tight text-slate-900/80">
            {locale === "en" ? "December session" : "12月分享會"}
          </span>
        </span>
        <span className="relative flex h-12 min-w-12 flex-col items-center justify-center rounded-xl bg-slate-950 px-2.5 text-amber-200 shadow-inner">
          <span className="text-[11px] font-semibold leading-none tracking-wide">12/10</span>
          <span className="mt-1 text-sm font-bold leading-none">8pm</span>
        </span>
      </button>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (submitted) return;
          setOpen(next);
          if (!next) setError("");
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{locale === "en" ? "December sharing session" : "12月分享會"}</DialogTitle>
            <DialogDescription>{dict.courses.webinarWhen}</DialogDescription>
          </DialogHeader>
          {submitted ? (
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{dict.courses.webinarSuccess}</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="webinar-name">{dict.courses.webinarName} *</Label>
                <Input
                  id="webinar-name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="webinar-email">{dict.courses.webinarEmail} *</Label>
                <Input
                  id="webinar-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="webinar-whatsapp">{dict.courses.webinarWhatsapp} *</Label>
                <Input
                  id="webinar-whatsapp"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+852"
                  value={form.whatsapp}
                  onChange={(e) => setForm((current) => ({ ...current, whatsapp: e.target.value }))}
                />
              </div>
              {error ? <p className="text-sm text-red-600">{error}</p> : null}
              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? dict.courses.webinarSubmitting : dict.courses.webinarSubmit}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
