"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    id: "operations",
    tab: "Operations",
    badge: "Operations Made Effortless",
    points: [
      "Eliminate manual handoffs across every department",
      "Connect approvals, intake forms, and SLA tracking",
      "Automate workflows with confidence",
    ],
  },
  {
    id: "engineering",
    tab: "Engineering",
    badge: "Engineering Velocity",
    points: [
      "Instant PR-to-issue status synchronization",
      "Automated incident escalation & postmortem drafts",
      "DORA metrics and sprint velocity tracking",
    ],
  },
  {
    id: "revenue",
    tab: "Revenue Teams",
    badge: "Predictable Revenue Ops",
    points: [
      "Zero-touch CRM enrichment from product events",
      "Automated churn-risk & expansion triggers",
      "Unified attribution across marketing & sales",
    ],
  },
];

const solutionScreenshots = [
  {
    title: "Executive Dashboard",
    src: "/slides/dashboard-overview.jpg",
    alt: "Executive attendance dashboard screenshot",
  },
  {
    title: "Live Punch Feed",
    src: "/slides/live-punch-feed.jpg",
    alt: "Live punch feed dashboard screenshot",
  },
];

const bottomHighlights = [
  {
    title: "Secure & Reliable",
    description: "Enterprise-grade security for your data.",
    icon: "shield",
  },
  {
    title: "Smart Automation",
    description: "Reduce manual work with powerful workflows.",
    icon: "layers",
  },
  {
    title: "Real-Time Sync",
    description: "Keep your systems in perfect sync.",
    icon: "bolt",
  },
  {
    title: "Flexible Integrations",
    description: "Connect with your favorite tools and APIs.",
    icon: "puzzle",
  },
];

function TabIcon({ id, className = "h-3.5 w-3.5" }: { id: string; className?: string }) {
  if (id === "engineering") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" />
      </svg>
    );
  }
  if (id === "revenue") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 13h4v7H4zm6-6h4v13h-4zm6-4h4v17h-4z" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
    </svg>
  );
}

function HighlightIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (icon === "layers") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Zm0 8.5 7.6-3.8L21 7.5 12 12 3 7.5l1.4-.8L12 10.5Zm0 4.5 7.6-3.8 1.4.8-9 4.5-9-4.5 1.4-.8L12 15Z" />
      </svg>
    );
  }
  if (icon === "bolt") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 10h-1.2a2.5 2.5 0 0 1 0-4H19a2 2 0 0 0-2-2h-1.2a2.5 2.5 0 0 1-4 0H10a2 2 0 0 0-2 2v1.2a2.5 2.5 0 0 1 0 4H7a2 2 0 0 0-2 2v1.2a2.5 2.5 0 0 1 4 0V19a2 2 0 0 0 2 2h1.2a2.5 2.5 0 0 1 4 0H17a2 2 0 0 0 2-2v-1.2a2.5 2.5 0 0 1 0-4H19a2 2 0 0 0 0-4Z" />
    </svg>
  );
}

export default function Solutions() {
  const [activeId, setActiveId] = useState(solutions[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeSolution =
    solutions.find((item) => item.id === activeId) ?? solutions[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-solutions-animate]", {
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

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F6FBF5_55%,#FFFFFF_100%)] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[30rem] w-[30rem] rounded-full bg-[#7AC144]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-14 hidden grid-cols-5 gap-2.5 opacity-25 lg:grid"
      >
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-[#68AB36]" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Two-Column Showcase */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div data-solutions-animate className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7AC144]/25 bg-[#7AC144]/10 px-3.5 py-1.5 text-xs font-semibold text-[#166534]">
              <span className="h-2 w-2 rounded-full bg-[#16843A]" />
              {activeSolution.badge}
            </span>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:leading-[1.08]">
              Solutions built
              <br />
              for{" "}
              <span className="text-[#16843A]">every </span>
              <span className="relative inline-block text-[#16843A]">
                team
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 140 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C40 3 95 2.5 137 7"
                    stroke="#68AB36"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
              Whether you run operations, engineering, or revenue, NextFlow
              adapts to the way your team already works.
            </p>

            {/* Team Switcher Tabs */}
            <div
              role="group"
              aria-label="Choose a team solution"
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              {solutions.map((item) => {
                const isActive = item.id === activeSolution.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#7AC144] text-[#123B27] shadow-[0_10px_20px_-8px_rgba(104,171,54,0.45)]"
                        : "border border-slate-200/80 bg-white text-slate-700 shadow-2xs hover:border-[#7AC144]/50 hover:text-[#166534]"
                    }`}
                  >
                    <TabIcon id={item.id} />
                    {item.tab}
                  </button>
                );
              })}
            </div>

            {/* Bullet Checklist */}
            <ul className="mt-6 space-y-3">
              {activeSolution.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16843A] text-white">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-2 rounded-full bg-[#7AC144] px-6 py-3 text-sm font-semibold text-[#123B27] shadow-[0_12px_24px_-10px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_16px_28px_-10px_rgba(104,171,54,0.65)] active:scale-[0.98]"
              >
                Explore {activeSolution.tab}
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
              <Link
                href="#pricing"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#7AC144] bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-[#68AB36] hover:bg-slate-50 active:scale-[0.98]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7AC144]/15 text-[#16843A]">
                  <svg className="ml-0.5 h-3 w-3" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                Watch Demo
              </Link>
            </div>
          </div>

          {/* Attendance console screenshots */}
          <div data-solutions-animate className="relative lg:col-span-7 lg:self-start">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] top-12 -z-10 h-3/4 rounded-full bg-[#7AC144]/10 blur-3xl"
            />
            <div className="relative mx-auto h-[340px] w-full sm:h-[540px] md:h-[600px] lg:h-[520px] xl:h-[560px] lg:max-w-[700px]">
              {solutionScreenshots.map((screenshot, index) => {
                const isFrontCard = index === 0;

                return (
                  <figure
                    key={screenshot.src}
                    className={`group absolute top-2 w-[54%] overflow-hidden rounded-[22px] border border-white bg-white p-2.5 shadow-[0_35px_80px_-35px_rgba(15,23,42,0.38)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[28px] sm:p-3 lg:w-[50%] ${
                      isFrontCard
                        ? "left-0 z-10 -rotate-[5deg] lg:left-[3%]"
                        : "left-[46%] top-6 z-0 rotate-[4deg] lg:left-[47%]"
                    }`}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden rounded-[15px] bg-[#090B10] sm:rounded-[20px]">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        fill
                        sizes="(max-width: 640px) 52vw, (max-width: 1024px) 42vw, 30vw"
                        className="object-contain"
                      />
                    </div>
                    <figcaption
                      className={`flex items-center gap-1.5 px-0.5 pb-0.5 pt-3 sm:gap-2 ${
                        isFrontCard ? "justify-between" : "justify-end"
                      }`}
                    >
                      <span className="whitespace-nowrap text-[10px] font-bold tracking-tight text-slate-950 sm:text-sm">
                        {screenshot.title}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#7AC144] px-2 py-1 text-[9px] font-bold text-[#123B27] shadow-[0_8px_18px_-8px_rgba(104,171,54,0.65)] sm:px-3 sm:py-1.5 sm:text-xs">
                        Preview
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom 4-Item Feature Strip */}
        <div
          data-solutions-animate
          className="mt-14 grid grid-cols-1 gap-6 rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_14px_40px_-28px_rgba(15,23,42,0.2)] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-8"
        >
          {bottomHighlights.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7AC144]/15 text-[#16843A]">
                <HighlightIcon icon={item.icon} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-950">{item.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
