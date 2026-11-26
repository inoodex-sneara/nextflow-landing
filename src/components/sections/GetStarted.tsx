"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GetStarted() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-get-started-animate]", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <section
      id="get-started"
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F6FBF5_55%,#FFFFFF_100%)] py-14 sm:py-20"
    >
      {/* Subtle Ambient Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#7AC144]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#68AB36]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-24 hidden grid-cols-5 gap-2.5 opacity-25 lg:grid"
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-[#68AB36]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Two-Column Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div data-get-started-animate className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7AC144]/25 bg-[#E8F6EA] px-3.5 py-1.5 text-xs font-semibold text-[#166534]">
              <span className="h-2 w-2 rounded-full bg-[#16843A]" />
              Join 10,000+ Teams
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
              Get started free with
              <br />
              <span className="relative inline-block text-[#16843A]">
                NextFlow
                <svg
                  className="mx-auto mt-0.5 w-24"
                  viewBox="0 0 110 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4C30 9 75 9 107 4"
                    stroke="#68AB36"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              Create your workspace in under a minute and start automating your
              team&apos;s workflows right away.
            </p>

            {/* 3 Mini Highlight Cards */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F6EA] text-[#16843A]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
                  </svg>
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-900">No credit card</p>
                  <p className="text-[11px] text-slate-500">required</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F6EA] text-[#16843A]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-900">Free forever</p>
                  <p className="text-[11px] text-slate-500">plan</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-3.5 py-3 shadow-2xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8F6EA] text-[#16843A]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
                  </svg>
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-900">Join a growing</p>
                  <p className="text-[11px] text-slate-500">community</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div
            data-get-started-animate
            className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_65px_-25px_rgba(15,23,42,0.16)] sm:p-8 lg:col-span-6"
          >
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F6EA] text-[#16843A]">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h2 className="mt-4 text-2xl font-bold text-slate-950">
                  Your workspace is ready
                  {companyName.trim() ? ` for ${companyName.trim()}` : ""},{" "}
                  {name}!
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  We&apos;ve sent your free trial invite to{" "}
                  <span className="font-semibold text-slate-900">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setCompanyName("");
                  }}
                  className="mt-6 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#16843A] hover:bg-[#F3FAF4]"
                >
                  Register another workspace
                </button>
              </div>
            ) : (
              <>
                {/* Card Header */}
                <div className="flex items-center gap-3.5 pb-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F6EA] text-[#16843A]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M5 19V5h3.2l5.6 8.3V5H17v14h-3.2L8.2 10.7V19H5Z" />
                    </svg>
                  </span>
                  <div>
                    <h2 className="text-lg font-extrabold text-slate-950 sm:text-xl">
                      Create Your Account
                    </h2>
                    <p className="text-xs text-slate-500 sm:text-sm">
                      Start your journey with NextFlow today.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Full Name */}
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFDFB] px-3.5 py-2.5 transition-colors focus-within:border-[#16843A]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-400 shadow-2xs">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="get-started-name"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Full Name
                      </label>
                      <input
                        id="get-started-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-0.5 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Work Email */}
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFDFB] px-3.5 py-2.5 transition-colors focus-within:border-[#16843A]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-400 shadow-2xs">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="get-started-email"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Work Email
                      </label>
                      <input
                        id="get-started-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-0.5 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-[#FAFDFB] px-3.5 py-2.5 transition-colors focus-within:border-[#16843A]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-slate-400 shadow-2xs">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M3 21h18M5 21V7l8-4v18m6 0V11l-6-3" />
                        <path d="M9 9v.01M9 12v.01M9 15v.01m8 1v.01" />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="get-started-company"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Company Name
                      </label>
                      <input
                        id="get-started-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Your company name"
                        className="mt-0.5 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#7AC144] px-6 py-3.5 text-sm font-semibold text-[#123B27] shadow-[0_12px_24px_-10px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_16px_28px_-10px_rgba(104,171,54,0.65)] active:scale-[0.99]"
                  >
                    Get Started Free
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                    </svg>
                  </button>
                </form>

                <p className="mt-4 text-center text-[11px] text-slate-400">
                  By signing up, you agree to our{" "}
                  <Link href="/#faq" className="font-medium text-slate-600 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/#faq" className="font-medium text-slate-600 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </>
            )}
          </div>
        </div>

        {/* Bottom Newsletter Banner */}
        <div
          data-get-started-animate
          className="relative mt-14 overflow-hidden rounded-3xl border border-[#7AC144]/20 bg-gradient-to-r from-[#F4FAF3] via-white to-[#F2FAF1] p-6 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.18)] sm:p-8 lg:px-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              {/* Paper Plane Graphic */}
              <div className="hidden shrink-0 items-center sm:flex" aria-hidden="true">
                <svg className="h-12 w-16 text-[#68AB36]" viewBox="0 0 80 56" fill="none">
                  <path
                    d="M4 44 C14 34, 24 46, 34 36"
                    stroke="#7AC144"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M72 8 34 26l14 6 24-24Zm0 0L48 32v14l9-9"
                    fill="#7AC144"
                    fillOpacity="0.25"
                    stroke="#16843A"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F6EA] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#16843A]">
                  + Stay Updated
                </span>
                <h2 className="mt-2 text-lg font-extrabold text-slate-950 sm:text-xl">
                  Get the latest updates and resources
                </h2>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Sign up for our newsletter to receive product updates, tips, and more.
                </p>
              </div>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F6EA] px-5 py-3 text-sm font-semibold text-[#166534]">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 6 9 17l-5-5" />
                </svg>
                Subscribed! Check your inbox.
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:w-auto"
              >
                <div className="flex flex-1 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-2xs sm:w-64">
                  <svg className="h-4 w-4 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#7AC144] px-6 py-3 text-sm font-semibold text-[#123B27] shadow-[0_10px_20px_-8px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36]"
                >
                  Subscribe
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
