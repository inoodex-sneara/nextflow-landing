"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter",
    description: "Everything small teams need to automate daily workflows.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    cta: "Start Free Trial",
    popular: false,
    features: [
      "Up to 5 team members",
      "1,000 automated tasks / mo",
      "Core analytics dashboard",
      "Email & chat support",
    ],
  },
  {
    name: "Pro",
    description: "Advanced AI automation and unified analytics for scaling teams.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    cta: "Start Free Trial",
    popular: true,
    features: [
      "Up to 25 team members",
      "Unlimited automated tasks",
      "Real-time custom reports",
      "All native integrations & API",
      "Priority 24/7 support",
    ],
  },
  {
    name: "Enterprise",
    description: "Custom infrastructure, security, and dedicated onboarding.",
    monthlyPrice: 129,
    yearlyPrice: 99,
    cta: "Start Free Trial",
    popular: false,
    features: [
      "Unlimited team members",
      "Custom SLA & uptime guarantee",
      "SSO, SAML & audit logs",
      "Dedicated account manager",
    ],
  },
];

function PlanIcon({ name }: { name: string }) {
  if (name === "Pro") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 2.5c3.5 0 6.5 2.9 6.5 6.5 0 3.7-2.8 7.5-7 9.9l-2.3-2.3c-.6-.6-.9-1.4-.9-2.2V12l-2.6-2.6c-.4-.4-.4-1 0-1.4l2.1-2.1c1.3-1.4 2.7-3.4 4.2-3.4Zm1.5 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM6.5 14.5l3 3-2.6 2.6c-.4.4-1 .4-1.4 0l-1.6-1.6c-.4-.4-.4-1 0-1.4l2.6-2.6Z" />
      </svg>
    );
  }
  if (name === "Enterprise") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4v18" />
        <path d="M12 21V11l7 2v8" />
        <path d="M8 9h1m-1 4h1m-1 4h1m6-2h1m-1 3h1" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
    </svg>
  );
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-pricing-card]", {
        y: 24,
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

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F6FBF5_55%,#FFFFFF_100%)] py-16 sm:py-24"
    >
      {/* Subtle Ambient Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#7AC144]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[#68AB36]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#16843A]" />
            Simple &amp; Transparent Pricing
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.85rem]">
            Simple, Transparent{" "}
            <span className="text-[#16843A]">Pricing</span>
          </h2>

          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Choose the perfect plan for your team. Upgrade anytime, no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`rounded-full px-5 py-1.5 text-sm font-semibold transition-all ${
                !isYearly
                  ? "bg-[#7AC144] text-[#123B27] shadow-sm"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`flex items-center gap-2 rounded-full px-5 py-1.5 text-sm font-semibold transition-all ${
                isYearly
                  ? "bg-[#7AC144] text-[#123B27] shadow-sm"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              Yearly
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isYearly
                    ? "bg-[#68AB36] text-[#123B27]"
                    : "bg-[#E8F6EA] text-[#16843A]"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                data-pricing-card
                className={`group relative flex flex-col rounded-3xl border bg-white p-7 transition-all duration-300 sm:p-8 ${
                  plan.popular
                    ? "border-[#7AC144] shadow-[0_24px_60px_-28px_rgba(22,132,58,0.28)]"
                    : "border-slate-200/80 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.18)] hover:border-[#7AC144]/60 hover:shadow-[0_20px_50px_-28px_rgba(22,132,58,0.2)]"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-[#16843A] px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
                    Most Popular
                  </span>
                )}

                {/* Icon + Title + Description */}
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F6EA] text-[#16843A]">
                    <PlanIcon name={plan.name} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                      {plan.description}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1.5 border-b border-slate-100 pb-6">
                  <span className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-[2.75rem]">
                    ${price}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    / month
                  </span>
                </div>

                {/* Features List */}
                <ul className="mt-6 flex-1 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-slate-700"
                    >
                      <svg
                        className="h-4 w-4 shrink-0 text-[#16843A]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href="/get-started"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#7AC144] px-6 py-3 text-sm font-semibold text-[#123B27] shadow-[0_10px_22px_-10px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_14px_26px_-10px_rgba(104,171,54,0.65)] active:scale-[0.98]"
                >
                  {plan.cta}
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
