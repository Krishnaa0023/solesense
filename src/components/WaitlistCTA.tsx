"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type FormState = "idle" | "loading" | "success" | "error";

export default function WaitlistCTA() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setFormState("loading");
    setErrorMessage("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setFormState("success");
      setEmail("");
    } catch {
      setFormState("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="waitlist" className="py-24 md:py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative bg-black rounded-3xl p-10 md:p-16 overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white mb-2 leading-[0.95]">
              FEEL EVERY STEP.
            </h2>
            <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-6xl text-white/40 mb-6 leading-[0.95]">
              TRUST EVERY MILE.
            </h2>
            <p className="text-white/60 text-lg mb-10">
              Intelligence beneath your feet. Health for every generation.
            </p>

            {formState === "success" ? (
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-8 py-4">
                <CheckCircle2 className="text-accent" size={20} />
                <p className="text-white font-medium">You&apos;re on the list!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required suppressHydrationWarning className="flex-1 px-5 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder:text-white/40 border border-white/10 focus:outline-none focus:border-accent/50 transition-colors" />
                <button type="submit" disabled={formState === "loading"} className="bg-accent text-white font-semibold px-8 py-4 rounded-xl hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                  {formState === "loading" ? <Loader2 size={18} className="animate-spin" /> : <><span>Pre-order</span><ArrowRight size={16} /></>}
                </button>
              </form>
            )}
            {formState === "error" && <p className="text-white/60 text-sm mt-3">{errorMessage}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
