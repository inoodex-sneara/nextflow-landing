"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { features } from "@/lib/features";

gsap.registerPlugin(ScrollTrigger);

const featureIcons = [
  (
      <svg
        key="billing"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </svg>
  ),
  (
      <svg
        key="onboarding"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6" />
        <path d="M22 11h-6" />
      </svg>
  ),
  (
      <svg
        key="sync"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 2l4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="M7 22l-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
  ),
  (
      <svg
        key="access"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
  ),
  (
    <svg
      key="reports"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" />
      <path d="M16 3h5v5" />
      <path d="m10 14 11-11" />
      <path d="M7 17h4" />
      <path d="M7 13h2" />
    </svg>
  ),
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-feature-card]", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power4.out",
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

  // Spotlight Hover Effect Logic
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const visibleFeatures = features.filter(
    (feature) => feature.slug !== "attendance-reports",
  );

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative z-20 overflow-hidden bg-[#FBFCFA] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -top-16 left-[-4%] h-28 w-28 rounded-full border border-slate-200/60 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] bg-[size:12px_12px] opacity-70" />
      <div className="pointer-events-none absolute bottom-[-70px] right-[-70px] h-44 w-44 rounded-full border border-[#7AC144]/20 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] bg-[size:14px_14px]" />
      <div className="pointer-events-none absolute top-24 right-0 h-16 w-16 rounded-tl-full border-t-2 border-l-2 border-[#7AC144]/25" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-bold text-[#18802D] shadow-[0_4px_16px_-8px_rgba(15,23,42,0.3)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 20v-5" /><path d="M8 20v-8" /><path d="M13 20V9" /><path d="M18 20V5" /><path d="m3 12 5-4 5 2 7-7" />
            </svg>
            Powerful Features
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
            Everything you need to{" "}
            <span className="relative inline-block text-[#18802D]">
              scale
              <span className="absolute -right-1 -bottom-1 left-0 h-1.5 -rotate-1 rounded-full bg-[#68AB36]" />
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            Powerful features to help your SaaS grow faster and smarter.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {visibleFeatures.map((feature, index) => (
            <div
              key={feature.title}
              data-feature-card
              onMouseMove={handleMouseMove}
              className={`group relative min-h-[360px] overflow-hidden rounded-[28px] border p-7 transition-all duration-500 hover:-translate-y-2 sm:p-8 ${
                feature.popular
                  ? "border-[#68AB36]/70 bg-[#FBFEF8] shadow-[0_18px_45px_-25px_rgba(104,171,54,0.55)] lg:-translate-y-4"
                  : "border-slate-200/70 bg-white/95 shadow-[0_12px_32px_-22px_rgba(15,23,42,0.24)] hover:border-[#7AC144]/35 hover:shadow-[0_24px_55px_-28px_rgba(104,171,54,0.38)]"
              }`}
            >
              <div
                className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(320px circle at var(--mouse-x) var(--mouse-y), rgba(122,193,68,0.13), transparent 55%)`,
                }}
              />
              {feature.popular && (
                <div className="pointer-events-none absolute top-[-25px] right-[-25px] h-20 w-20 rounded-full border border-[#68AB36]/30" />
              )}
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border text-[#166534] shadow-[0_10px_24px_-14px_rgba(15,23,42,0.35)] transition-all duration-500 group-hover:-rotate-3 group-hover:border-[#7AC144]/30 group-hover:bg-[#68AB36] group-hover:text-white group-hover:shadow-[0_14px_30px_-12px_rgba(104,171,54,0.55)] ${
                    feature.popular ? "border-[#68AB36]/20 bg-white" : "border-slate-200/80 bg-white"
                  }`}>
                    {featureIcons[index]}
                  </div>
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 transition-colors duration-300 group-hover:text-[#4B8023]">
                    {feature.title}
                  </h3>
                  
                  <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              </div>

              <Link
                href={`/features/${feature.slug}`}
                aria-label={`Learn more about ${feature.title}`}
                className="absolute bottom-7 left-7 inline-flex items-center gap-2 rounded-full bg-[#7AC144] px-4 py-2 text-sm font-semibold text-[#123B27] shadow-sm shadow-[#7AC144]/25 transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#68AB36]"
              >
                <span>Learn more</span>
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}