"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 w-full bg-transparent py-2.5 font-sans"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div
          className={`relative flex h-[4.5rem] items-center justify-between gap-3 rounded-full border px-3 backdrop-blur-2xl transition-all duration-300 sm:px-5 lg:px-7 ${
            isScrolled
              ? "border-slate-200/80 bg-white shadow-[0_16px_40px_-24px_rgba(15,23,42,0.28)]"
              : "border-slate-200/70 bg-white shadow-[0_12px_36px_-24px_rgba(15,23,42,0.2)]"
          }`}
        >
        {/* Brand */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-slate-950"
          onClick={closeMobileMenu}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7AC144] to-[#16843A] text-white shadow-[0_6px_18px_-8px_rgba(22,132,58,0.65)] ring-1 ring-white/70 transition-all duration-200 group-hover:-rotate-3">
            <svg
              className="h-6 w-6"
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
          <span className="text-xl font-extrabold tracking-tight">
            NextFlow
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-slate-200/70 bg-white p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-slate-700 transition-all hover:bg-white/90 hover:text-[#166534] hover:shadow-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full px-2 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:text-[#166534]"
          >
            Login
          </Link>
          <span
            aria-hidden="true"
            className="h-7 w-px bg-gradient-to-b from-transparent via-slate-300/80 to-transparent"
          />
          <Link
            href="/get-started"
            className="inline-flex items-center rounded-full border border-white/50 bg-gradient-to-r from-[#7AC144] to-[#68AB36] px-5 py-2.5 text-sm font-bold text-[#123B27] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_20px_-10px_rgba(104,171,54,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_12px_24px_-10px_rgba(104,171,54,0.75)] active:scale-[0.98]"
          >
            Get Started Free
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-[#166534] md:hidden"
        >
          {isMobileMenuOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute inset-x-3 top-[calc(100%-0.25rem)] rounded-3xl border border-slate-200/80 bg-white p-3 shadow-[0_20px_45px_-24px_rgba(15,23,42,0.32)] backdrop-blur-2xl md:hidden">
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#F3FAF4] hover:text-[#166534]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mx-auto mt-3 max-w-7xl border-t border-slate-200/70 pt-3">
            <Link
              href="/login"
              onClick={closeMobileMenu}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#F3FAF4] hover:text-[#166534]"
            >
              Login
            </Link>
            <Link
              href="/get-started"
              onClick={closeMobileMenu}
              className="mt-2 flex items-center justify-center rounded-full border border-white/50 bg-gradient-to-r from-[#7AC144] to-[#68AB36] px-6 py-3 text-center text-sm font-bold text-[#123B27] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_20px_-10px_rgba(104,171,54,0.65)] transition-colors hover:from-[#68AB36] hover:to-[#16843A]"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
      </div>
    </header>
  );
}
