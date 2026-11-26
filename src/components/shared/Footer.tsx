"use client";

import Link from "next/link";

/* ---------- SVG Icons ---------- */

const ArrowUp = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

/* ---------- Brand Icons ---------- */

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const LinkIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.71-1.71" />
  </svg>
);

/* ---------- Main Footer Component ---------- */

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800/80 bg-[#080F20] font-sans">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[10%] h-64 w-64 rounded-full bg-[#16C964]/[0.12] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-6 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-12 sm:grid-cols-3 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#16D66B] text-[#062413] shadow-[0_0_28px_rgba(22,214,107,0.42)]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 18L7.5 6H10.5L14 14.5L17 6H20L16.5 18H13.5L10 9.5L7 18H4Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                NextFlow
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
              AI-powered automation and real-time analytics designed for modern teams.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/60 bg-cyan-300/[0.04] text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.12)] transition-all hover:-translate-y-0.5 hover:border-cyan-300/80 hover:bg-cyan-300/10 hover:text-cyan-100"
                aria-label="Twitter"
              >
                <TwitterIcon />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-500/70 bg-white/[0.04] text-slate-200 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/70 bg-emerald-400/[0.04] text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.12)] transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-400/10 hover:text-emerald-100"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </Link>
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-white/[0.04] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Website"
              >
                <LinkIcon />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="mb-5 text-sm font-bold text-white">Product</h3>
            <ul className="space-y-3">
              {[
                ["Features", "/#features"],
                ["Solutions", "/#solutions"],
                ["Pricing", "/#pricing"],
                ["FAQ", "/#faq"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 transition-colors hover:text-emerald-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold text-white">Company</h3>
            <ul className="space-y-3">
              {["About", "Blog", "Careers"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-emerald-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold text-white">Legal</h3>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Security"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-emerald-300"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-700/80 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400 sm:text-sm">
            © 2026 NextFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
          
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-400/10 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              aria-label="Scroll to top"
            >
              <ArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}