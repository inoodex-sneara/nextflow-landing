"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "How does the 90-day free trial work?",
    answer:
      "You get full access to all Pro features for 90 days with no credit card required. At the end of your trial, you can choose a plan or continue on a paused workspace until you're ready.",
  },
  {
    question: "Can I switch plans or cancel anytime?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription directly from your workspace billing settings at any time—no long-term contracts or cancellation fees.",
  },
  {
    question: "What integrations does NextFlow support out of the box?",
    answer:
      "NextFlow connects natively with Slack, GitHub, Jira, Notion, Google Workspace, Stripe, and HubSpot, plus custom webhooks and a REST/GraphQL API for bespoke workflows.",
  },
  {
    question: "How is my company data secured?",
    answer:
      "All data is encrypted in transit with TLS 1.3 and at rest using AES-256. Enterprise plans also include SAML SSO, role-based access control, and full audit logging.",
  },
  {
    question: "Do you offer discounts for startups or annual billing?",
    answer:
      "Yes! Choosing annual billing saves 20% across all plans automatically. Early-stage startups and non-profits can also reach out to our team for custom credits.",
  },
];

function FaqIcon({ index }: { index: number }) {
  const iconProps = {
    className: "h-5 w-5",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (index) {
    case 0:
      return (
        <svg {...iconProps}>
          <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
        </svg>
      );
    case 1:
      return (
        <svg {...iconProps}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 10h18m-13 5h4" />
        </svg>
      );
    case 2:
      return (
        <svg {...iconProps}>
          <path d="M12 3a3 3 0 0 0-3 3v2H6a3 3 0 1 0 0 6h3v2a3 3 0 1 0 6 0v-2h3a3 3 0 1 0 0-6h-3V6a3 3 0 0 0-3-3Z" />
        </svg>
      );
    case 3:
      return (
        <svg {...iconProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path d="M20 12v9H4v-9m-2-5h20v5H2zm10 0v14M12 7H7.5a2.5 2.5 0 1 1 2.5-2c0 .7.5 2 2 2Zm0 0h4.5a2.5 2.5 0 1 0-2.5-2c0 .7-.5 2-2 2Z" />
        </svg>
      );
  }
}

export default function Faq() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    faqs[0].question,
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-faq-item]", {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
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
      id="faq"
      ref={sectionRef}
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#FFFFFF_0%,#F8FCF7_70%)] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-20 h-56 w-56 rounded-full bg-[#7AC144]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-28 h-72 w-72 rounded-full border border-[#68AB36]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-7 top-24 hidden grid-cols-4 gap-3 opacity-35 sm:grid"
      >
        {Array.from({ length: 16 }, (_, index) => (
          <span key={index} className="h-2 w-2 rounded-full bg-[#7AC144]/50" />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#68AB36]/10 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#267A32] shadow-[0_8px_24px_-18px_rgba(15,23,42,0.4)]">
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7.5" />
              <path d="M8.2 7.6a1.9 1.9 0 1 1 3.2 1.4c-.9.8-1.4 1.1-1.4 2.2m0 2.2h.01" />
            </svg>
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Got Questions?
            <br />
            We&apos;ve Got{" "}
            <span className="relative inline-block text-[#16843A]">
              Answers
              <span className="absolute -bottom-1 left-0 h-1 w-full -rotate-2 rounded-full bg-[#7AC144]" />
            </span>
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Find quick answers to common questions about NextFlow.
          </p>

        </div>

        <div className="mx-auto mt-8 max-w-4xl space-y-2.5 sm:mt-10 sm:space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openQuestion === item.question;

            return (
                <article
                  key={item.question}
                  data-faq-item
                  className={`rounded-2xl border bg-white/85 shadow-[0_10px_28px_-22px_rgba(15,23,42,0.38)] transition-all duration-200 ${
                    isOpen
                      ? "border-[#68AB36]/25 shadow-[0_16px_34px_-24px_rgba(22,101,52,0.24)]"
                      : "border-slate-200/80 hover:border-[#68AB36]/25"
                  }`}
                >
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    onClick={() =>
                      setOpenQuestion((previous) =>
                        previous === item.question ? null : item.question,
                      )
                    }
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center gap-3 px-3.5 py-3 text-left sm:gap-4 sm:px-5 sm:py-3.5"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors sm:h-11 sm:w-11 ${
                        isOpen
                          ? "bg-[#EAF7E8] text-[#16843A]"
                          : "bg-[#F3F8F2] text-slate-700"
                      }`}
                    >
                      <FaqIcon index={index} />
                    </span>
                    <span className="flex-1 text-sm font-bold leading-5 text-slate-900 sm:text-base">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all ${
                        isOpen
                          ? "text-[#16843A]"
                          : "text-slate-600 group-hover:text-[#16843A]"
                      }`}
                    >
                      <svg
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      className="pb-4 pr-4 pl-[4.25rem] text-sm leading-6 text-slate-600 sm:pb-5 sm:pl-[5rem] sm:pr-8"
                    >
                      {item.answer}
                    </div>
                  )}
                </article>
            );
          })}
        </div>

        <div className="relative mx-auto mt-8 flex max-w-7xl flex-col items-center gap-5 overflow-hidden rounded-[24px] border border-[#DDEFE0] bg-gradient-to-r from-[#EFF9F0] via-[#F8FCF8] to-[#EAF8EE] px-5 py-6 shadow-[0_16px_45px_-35px_rgba(22,101,52,0.4)] sm:mt-10 sm:flex-row sm:gap-6 sm:px-8 sm:py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-32 h-64 w-64 rounded-full border-[26px] border-white/60"
          />
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#168A43] shadow-[0_12px_28px_-18px_rgba(22,101,52,0.45)]">
            <svg
              className="h-8 w-8 -rotate-12"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 14.5 28 4l-7.5 24-5-9-11.5-4.5Z"
                fill="currentColor"
              />
              <path
                d="m15.5 19 6-6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="relative flex-1 text-center sm:text-left">
            <h3 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              Still have questions?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Our team is ready to help you find the right answer.
            </p>
          </div>
          <div className="relative hidden h-10 w-px bg-[#68AB36]/30 sm:block" />
          <Link
            href="/get-started"
            className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-[#7AC144] px-5 py-2.5 text-sm font-bold text-[#123B27] shadow-[0_8px_20px_-10px_rgba(104,171,54,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_10px_24px_-12px_rgba(104,171,54,0.6)]"
          >
            Talk to our team
            <svg
              className="h-4 w-4"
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
      </div>
    </section>
  );
}
