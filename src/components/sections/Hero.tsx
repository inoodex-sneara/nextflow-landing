"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

/* ---------- Constants ---------- */

const HERO_IMAGE = "/RAME/frame.webp";

const TRUST_POINTS = ["No credit card required", "Cancel anytime"];

const DOT_PATTERN: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(rgba(100, 116, 139, 0.55) 1.25px, transparent 1.25px)",
  backgroundSize: "14px 14px",
};

/* ---------- Icons ---------- */

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#68AB36"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

/* ---------- Component ---------- */

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-animate]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-x-clip bg-gradient-to-b from-white via-white to-slate-50/60 pt-10 pb-0 sm:pt-16 sm:pb-4 lg:pt-24 lg:pb-0"
    >
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute top-8 left-6 hidden h-28 w-28 opacity-25 sm:block"
          style={DOT_PATTERN}
        />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#7AC144]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
          
          {/* Left: text */}
          <div className="order-2 text-left lg:order-1 lg:col-span-4 lg:pr-4">
            {/* Badge */}
            <div
              data-hero-animate
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7AC144]/30 bg-[#7AC144]/10 px-3.5 py-1.5 text-xs font-medium text-[#4d8a2a]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7AC144] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#68AB36]" />
              </span>
              New: AI-powered insights available
            </div>

            {/* Headline */}
            <h1
              data-hero-animate
              className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[2.4rem] lg:leading-[1.15] xl:text-[2.8rem]"
            >
              Scale Smarter with{" "}
              <span className="bg-gradient-to-r from-[#68AB36] to-[#7AC144] bg-clip-text text-transparent">
                Intelligent SaaS Operations
              </span>
            </h1>

            <p
              data-hero-animate
              className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base"
            >
              Streamline your workflows, unify real-time analytics, and empower
              your team to scale effortlessly. No engineering required.
            </p>

            {/* CTAs - Compact & No Wrapping */}
            <div
              data-hero-animate
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              {/* Primary Button */}
              <Link
                href="/get-started"
                className="group relative inline-flex w-full items-center justify-center whitespace-nowrap overflow-hidden rounded-full bg-[#7AC144] px-5 py-3 text-[13px] font-semibold text-[#123B27] shadow-[0_4px_14px_0_rgba(104,171,54,0.28)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_6px_20px_rgba(104,171,54,0.35)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                {/* Shine Effect Overlay */}
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
                <span className="relative z-10">Start 14-Day Free Trial</span>
              </Link>

              {/* Secondary Button */}
              <Link
                href="/#solutions"
                className="group inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-[#7AC144] bg-white/60 px-5 py-3 text-[13px] font-semibold text-slate-700 backdrop-blur-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-[#68AB36] hover:bg-white hover:text-slate-900 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                Explore Platform Capabilities
              </Link>
            </div>

            {/* Trust points */}
            <ul
              data-hero-animate
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm"
            >
              {TRUST_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: image */}
          <div
            data-hero-animate
            className="order-1 -mx-4 sm:-mx-6 lg:order-2 lg:col-span-8 lg:mx-0"
          >
            <div className="relative lg:-mr-8 xl:-mr-12">
              <div className="relative w-full lg:scale-105 lg:origin-right">
                <Image
                  src={HERO_IMAGE}
                  alt="Laptop and mobile attendance dashboard preview"
                  width={1024}
                  height={571}
                  priority
                  sizes="(max-width: 1024px) 100vw, 75vw"
                  className="h-auto w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}