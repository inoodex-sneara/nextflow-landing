import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { features } from "@/lib/features";

type FeaturePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return features.map((feature) => ({ slug: feature.slug }));
}

export async function generateMetadata({
  params,
}: FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = features.find((item) => item.slug === slug);

  if (!feature) {
    return { title: "Feature Not Found — NextFlow" };
  }

  return {
    title: `${feature.title} — NextFlow`,
    description: feature.description,
  };
}

function FeatureMark({ slug, className }: { slug: string; className?: string }) {
  const iconProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (slug) {
    case "subscription-billing":
      return (
        <svg {...iconProps}>
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20M6 15h4" />
        </svg>
      );
    case "customer-onboarding":
      return (
        <svg {...iconProps}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M19 8v6m3-3h-6" />
        </svg>
      );
    case "webhook-api-sync":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="6" cy="17" r="2.5" />
          <circle cx="18" cy="17" r="2.5" />
          <path d="m10.9 7.3-3.8 7.4m5.9-7.4 3.8 7.4M8.5 17h7" />
        </svg>
      );
    case "role-based-access":
      return (
        <svg {...iconProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "attendance-reports":
      return (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18M8 14h3m-3 3h7" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path d="M4 12h16M12 4v16" />
        </svg>
      );
  }
}

function ArrowRight() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function AccentWord({
  text,
  inverse = false,
}: {
  text: string;
  inverse?: boolean;
}) {
  const words = text.trim().split(/\s+/);
  const accent = words.pop() ?? "";
  const prefix = words.join(" ");

  return (
    <span className={inverse ? "text-[#A7E687]" : "text-[#16843A]"}>
      {prefix && `${prefix} `}
      <span className="relative inline-block whitespace-nowrap">
        {accent}
        <span
          className={`absolute -bottom-1 left-0 h-1 w-full -rotate-2 rounded-full ${
            inverse ? "bg-[#8BD154]" : "bg-[#7AC144]"
          }`}
        />
      </span>
    </span>
  );
}

function FeatureArtwork({
  feature,
}: {
  feature: (typeof features)[number];
}) {
  return (
    <div className="relative mx-auto h-[260px] w-full max-w-[36rem] sm:h-[320px]">
      <div className="absolute inset-[8%] rounded-full bg-[#68AB36]/20 blur-[55px]" />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 560 330"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="280"
            cy="164"
            rx="255"
            ry="92"
            stroke="url(#orbit)"
            strokeWidth="1.5"
            transform="rotate(-10 280 164)"
          />
          <ellipse
            cx="280"
            cy="164"
            rx="204"
            ry="70"
            stroke="#68AB36"
            strokeOpacity=".2"
            transform="rotate(16 280 164)"
          />
          <path
            d="M42 195c100-112 169-98 232-24 64 74 134 72 244-24"
            stroke="#68AB36"
            strokeOpacity=".34"
            strokeWidth="1.5"
          />
          <circle cx="65" cy="183" r="5" fill="#68AB36" />
          <circle cx="485" cy="154" r="5" fill="#68AB36" />
          <circle cx="190" cy="77" r="3" fill="#8BD154" />
          <circle cx="388" cy="258" r="3" fill="#8BD154" />
          <defs>
            <linearGradient id="orbit" x1="30" y1="170" x2="530" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8BD154" stopOpacity=".15" />
              <stop offset=".48" stopColor="#42C56A" />
              <stop offset="1" stopColor="#8BD154" stopOpacity=".15" />
            </linearGradient>
          </defs>
        </svg>
      <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[28px] border border-white/90 bg-gradient-to-br from-white via-[#F8FFF5] to-[#DDF4D6] text-[#16843A] shadow-[0_28px_50px_-22px_rgba(22,101,52,0.48)] sm:h-36 sm:w-36 sm:rounded-[34px]">
        <div className="absolute inset-2 rounded-[22px] border border-white/90 bg-gradient-to-br from-white to-[#E8F8E3] sm:rounded-[28px]" />
        <FeatureMark slug={feature.slug} className="relative h-14 w-14 drop-shadow-[0_6px_8px_rgba(22,101,52,0.18)] sm:h-[4.5rem] sm:w-[4.5rem]" />
        <span className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-[#68AB36] text-white shadow-lg">
          <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 2a1 1 0 0 1 1 1v6h6a1 1 0 1 1 0 2h-6v6a1 1 0 1 1-2 0v-6H3a1 1 0 1 1 0-2h6V3a1 1 0 0 1 1-1Z" />
          </svg>
        </span>
      </div>

      <div className="absolute left-0 top-[24%] z-20 w-[34%] rounded-xl border border-white/90 bg-white/95 p-2.5 shadow-[0_14px_28px_-18px_rgba(15,23,42,0.45)] backdrop-blur sm:p-3">
        <p className="truncate text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400 sm:text-[9px]">
          {feature.stats[0].label}
        </p>
        <p className="mt-1 truncate text-xs font-extrabold text-slate-800 sm:text-sm">
          {feature.stats[0].value}
        </p>
      </div>
      <div className="absolute right-0 top-[17%] z-20 w-[34%] rounded-xl border border-white/90 bg-white/95 p-2.5 shadow-[0_14px_28px_-18px_rgba(15,23,42,0.45)] backdrop-blur sm:p-3">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#68AB36]/10 text-[#16843A]">
            <FeatureMark slug={feature.slug} className="h-3.5 w-3.5" />
          </span>
          <p className="line-clamp-2 text-[9px] font-bold leading-3 text-slate-700 sm:text-[10px]">
            {feature.benefits[1]}
          </p>
        </div>
      </div>
      <div className="absolute bottom-[13%] left-[5%] z-20 w-[34%] rounded-xl border border-white/90 bg-white/95 p-2.5 shadow-[0_14px_28px_-18px_rgba(15,23,42,0.45)] backdrop-blur sm:p-3">
        <p className="truncate text-[8px] font-bold uppercase tracking-[0.1em] text-slate-400 sm:text-[9px]">
          Workflow
        </p>
        <p className="mt-1 line-clamp-2 text-[9px] font-bold leading-3 text-slate-700 sm:text-[10px]">
          {feature.benefits[0]}
        </p>
      </div>
      <div className="absolute bottom-[16%] right-0 z-20 flex w-[34%] items-center gap-2 rounded-xl border border-white/90 bg-white/95 p-2.5 shadow-[0_14px_28px_-18px_rgba(15,23,42,0.45)] backdrop-blur sm:p-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#68AB36]/10 text-[#16843A]">
          <FeatureMark slug={feature.slug} className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[8px] font-bold uppercase tracking-wide text-slate-400 sm:text-[9px]">
            {feature.stats[1].label}
          </span>
          <span className="mt-0.5 block truncate text-xs font-extrabold text-slate-800">
            {feature.stats[1].value}
          </span>
        </span>
      </div>
    </div>
  );
}

export default async function FeaturePage({ params }: FeaturePageProps) {
  const { slug } = await params;
  const feature = features.find((item) => item.slug === slug);

  if (!feature) notFound();

  const titleWords = feature.title.split(" ");
  const titleLead = titleWords.slice(0, -1).join(" ");
  const titleAccent = titleWords[titleWords.length - 1];
  const faqItems = [
    {
      question: `What can I do with ${feature.title}?`,
      answer: feature.detail,
    },
    {
      question: "How do I get started?",
      answer: `${feature.steps[0].title}: ${feature.steps[0].description} Start a free trial to explore the setup in your own workspace.`,
    },
    {
      question: "Can I change my plan later?",
      answer:
        "Yes. You can compare the available plans and choose the one that fits your team as it grows.",
    },
  ];

  return (
    <main className="flex flex-1 flex-col overflow-hidden bg-[#FBFCFA]">
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_75%_45%,rgba(122,193,68,0.16),transparent_42%),linear-gradient(180deg,#FFFFFF_0%,#F7FBF6_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full border-[30px] border-[#68AB36]/[0.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 hidden grid-cols-5 gap-3 opacity-40 sm:grid"
        >
          {Array.from({ length: 20 }, (_, index) => (
            <span key={index} className="h-1 w-1 rounded-full bg-[#68AB36]" />
          ))}
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:px-8 lg:py-10">
          <div className="relative z-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7AC144]/25 bg-[#7AC144]/15 px-3.5 py-1.5 text-xs font-bold text-[#267A32]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#68AB36] text-white">
                  <FeatureMark slug={feature.slug} className="h-3 w-3" />
                </span>
                {feature.label}
                {feature.popular && (
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] text-[#267A32]">
                    Popular
                  </span>
                )}
              </span>

              <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-[2.65rem] lg:text-[3.25rem]">
                {titleLead}{" "}
                <span className="relative inline-block text-[#16843A]">
                  {titleAccent}
                  <span className="absolute -bottom-1 left-0 h-1 w-full -rotate-2 rounded-full bg-[#7AC144]" />
                </span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                {feature.description}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/get-started"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7AC144] px-5 py-2.5 text-xs font-bold text-[#123B27] shadow-[0_8px_24px_-10px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] hover:shadow-[0_12px_28px_-10px_rgba(104,171,54,0.65)] sm:text-sm"
                >
                  Start Free Trial <ArrowRight />
                </Link>
                <Link
                  href="/#solutions"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white/85 px-5 py-2.5 text-xs font-bold text-slate-700 shadow-[0_4px_14px_-10px_rgba(15,23,42,0.25)] transition-all hover:-translate-y-0.5 hover:border-[#7AC144]/60 hover:text-[#267A32] sm:text-sm"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5 3.8c0-.6.7-1 1.2-.7l6.1 3.6a.8.8 0 0 1 0 1.4l-6.1 3.6c-.5.3-1.2-.1-1.2-.7V3.8Z" />
                  </svg>
                  Explore Platform
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-semibold text-slate-500 sm:text-xs">
                {["No credit card required", "90-day free trial"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5"
                  >
                    <svg
                      className="h-3.5 w-3.5 text-[#4B9D43]"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.26a1 1 0 0 1-1.42.003L3.3 9.21a1 1 0 1 1 1.4-1.43l4.08 3.995 6.51-6.48a1 1 0 0 1 1.414-.006Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <FeatureArtwork feature={feature} />
        </div>
      </section>

      <section className="relative px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7AC144]/15 px-3.5 py-1.5 text-xs font-bold text-[#267A32]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#68AB36]" />
              Powerful Features
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need for{" "}
              <AccentWord text={feature.promise} />
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
              {feature.detail}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {feature.benefits.map((benefit, index) => (
              <article
                key={benefit}
                className="group relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_14px_36px_-28px_rgba(15,23,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7AC144]/45 hover:shadow-[0_22px_45px_-28px_rgba(22,101,52,0.35)] sm:p-6"
              >
                <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#7AC144]/10 transition-transform duration-500 group-hover:scale-125" />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#68AB36]/10 text-[#16843A]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {index === 0 ? (
                      <path d="M5 12h14m-7-7 7 7-7 7" />
                    ) : index === 1 ? (
                      <path d="m5 12 4 4L19 6" />
                    ) : index === 2 ? (
                      <path d="M12 3v18m9-9H3" />
                    ) : (
                      <path d="M6 12h12M12 6l6 6-6 6" />
                    )}
                  </svg>
                </span>
                <p className="relative mt-5 text-base font-bold leading-6 text-slate-800">
                  {benefit}
                </p>
                <span className="relative mt-4 block text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                  Benefit 0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#7AC144]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4B8023]">
              How it works
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Get started in <AccentWord text="three simple steps" />
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              A clear path from setup to results with {feature.title}.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {feature.steps.map((step, index) => (
              <article
                key={step.title}
                className="relative rounded-[24px] border border-slate-200/80 bg-[#FBFCFA] p-6 shadow-[0_12px_32px_-25px_rgba(15,23,42,0.35)]"
              >
                {index < feature.steps.length - 1 && (
                  <span className="absolute right-[-14px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 md:flex">
                    <ArrowRight />
                  </span>
                )}
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#68AB36] text-sm font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(104,171,54,0.8)]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2FAEF] via-white to-[#E7F7E4] py-14 sm:py-20">
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#68AB36]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0C2118] p-5 text-white shadow-[0_24px_60px_-32px_rgba(12,33,24,0.75)] sm:p-7">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[28px] border-[#68AB36]/10" />
            <div className="relative flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#68AB36]" />
                <span className="text-xs font-semibold text-white/75">
                  {feature.title} preview
                </span>
              </div>
              <span className="rounded-full bg-[#68AB36]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A7E687]">
                Ready
              </span>
            </div>
            <div className="relative mt-5 space-y-3">
              {feature.steps.map((step, index) => (
                <div
                  key={step.title}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#68AB36]/20 text-xs font-bold text-[#A7E687]">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white/90">
                      {step.title}
                    </p>
                    <p className="mt-1 truncate text-[11px] text-white/45">
                      {step.description}
                    </p>
                  </div>
                  <svg
                    className="ml-auto h-4 w-4 shrink-0 text-[#8BD154]"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.26a1 1 0 0 1-1.42.003L3.3 9.21a1 1 0 1 1 1.4-1.43l4.08 3.995 6.51-6.48a1 1 0 0 1 1.414-.006Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              ))}
            </div>
            <div className="relative mt-5 flex items-center gap-3 rounded-xl bg-white/[0.06] p-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#68AB36] text-white">
                <FeatureMark slug={feature.slug} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">{feature.label}</p>
                <p className="mt-0.5 text-[11px] text-white/50">
                  Workflow preview
                </p>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#68AB36]/10 px-3 py-1.5 text-xs font-bold text-[#267A32]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#68AB36]" />
              Performance you can trust
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built for better{" "}
              <AccentWord text={`${feature.label.toLowerCase()}.`} />
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              {feature.detail}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {feature.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#68AB36]/15 bg-white/80 p-4 shadow-sm"
                >
                  <p className="text-2xl font-extrabold tracking-tight text-[#16843A]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2.5">
              {feature.benefits.slice(0, 3).map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#68AB36] text-white">
                    <svg
                      className="h-2.5 w-2.5"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m2 6 2.5 2.5L10 3" />
                    </svg>
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7AC144]/15 px-3 py-1.5 text-xs font-bold text-[#267A32]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#68AB36]" />
              Designed for your workflow
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
              {feature.title}, made <AccentWord text="simpler." />
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {feature.detail}
            </p>
            <div className="mt-6 rounded-[24px] border border-[#68AB36]/15 bg-gradient-to-br from-[#F3FAF0] to-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#68AB36] text-white shadow-sm">
                  <FeatureMark slug={feature.slug} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {feature.promise}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    One clear workspace for your team.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {feature.stats.map((stat) => (
                  <span
                    key={stat.label}
                    className="rounded-full border border-[#68AB36]/15 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    <span className="font-extrabold text-[#267A32]">
                      {stat.value}
                    </span>{" "}
                    {stat.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4B8023]">
              FAQ
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Frequently asked <AccentWord text="questions" />
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Find quick answers about {feature.title}.
            </p>
            <div className="mt-6 space-y-3">
              {faqItems.map((item, index) => (
                <details
                  key={item.question}
                  open={index === 0}
                  className="group rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-[0_8px_24px_-20px_rgba(15,23,42,0.4)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800 marker:hidden">
                    {item.question}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#267A32] transition-transform group-open:rotate-45">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <path d="M8 2v12M2 8h12" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-sm leading-6 text-slate-500">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] bg-[#0D3B25] px-6 py-8 shadow-[0_20px_55px_-30px_rgba(13,59,37,0.7)] sm:flex-row sm:items-center sm:px-10 sm:py-9">
          <div className="pointer-events-none absolute -right-12 -top-28 h-64 w-64 rounded-full border-[32px] border-[#68AB36]/15" />
          <div className="relative">
            <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Ready to upgrade your{" "}
              <AccentWord text={`${feature.label.toLowerCase()}?`} inverse />
            </p>
            <p className="mt-2 text-sm text-white/65 sm:text-base">
              Start your free trial and see what {feature.title} can do for your team.
            </p>
          </div>
          <Link
            href="/get-started"
            className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-[#7AC144] px-6 py-3 text-sm font-bold text-[#123B27] shadow-[0_8px_24px_-8px_rgba(104,171,54,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36]"
          >
            Get Started Free <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
