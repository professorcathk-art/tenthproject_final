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
        className={`inline-flex h-14 min-w-36 flex-col items-center justify-center rounded-full bg-amber-400 px-6 text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.75)] transition hover:bg-amber-300 ${className}`}
      >
        <span className="text-sm font-bold leading-none">{locale === "en" ? "Register free" : "免費報名"}</span>
        <span className="mt-1 text-xs font-semibold leading-none">{locale === "en" ? "December session" : "12月分享會"}</span>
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
