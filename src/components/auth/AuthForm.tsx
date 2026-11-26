"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type AuthMode = "login" | "register";

export default function AuthForm({ mode }: { mode: AuthMode }) {
  const [message, setMessage] = useState("");
  const isRegister = mode === "register";
  const fieldClassName =
    "mt-2 w-full rounded-xl border border-slate-200 bg-[#FAFDFB] px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#68AB36] focus:ring-4 focus:ring-[#7AC144]/15";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    if (
      isRegister &&
      formData.get("password") !== formData.get("confirmPassword")
    ) {
      setMessage("Passwords do not match. Please check and try again.");
      return;
    }

    setMessage(
      "Authentication is not connected yet. No credentials were sent.",
    );
  };

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F5FAF3_55%,#FFFFFF_100%)] px-4 py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-[#7AC144]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#68AB36]/10 blur-3xl"
      />

      <section
        aria-labelledby="auth-heading"
        className="relative w-full max-w-md"
      >
        <div className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_24px_65px_-25px_rgba(15,23,42,0.18)] sm:p-9">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F6EA] text-[#16843A]">
            <svg
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 18L7.5 6H10.5L14 14.5L17 6H20L16.5 18H13.5L10 9.5L7 18H4Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <h1
            id="auth-heading"
            className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl"
          >
            {isRegister ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {isRegister
              ? "Start managing your workflows with NextFlow."
              : "Log in to continue to your NextFlow workspace."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {isRegister && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="text-sm font-semibold text-slate-700"
                >
                  Full name
                </label>
                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  className={fieldClassName}
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="text-sm font-semibold text-slate-700"
              >
                Email address
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                className={fieldClassName}
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="text-sm font-semibold text-slate-700"
              >
                Password
              </label>
              <input
                id="auth-password"
                name="password"
                type="password"
                autoComplete={isRegister ? "new-password" : "current-password"}
                minLength={8}
                required
                placeholder="At least 8 characters"
                className={fieldClassName}
              />
            </div>

            {isRegister && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="text-sm font-semibold text-slate-700"
                >
                  Confirm password
                </label>
                <input
                  id="auth-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  placeholder="Enter your password again"
                  className={fieldClassName}
                />
              </div>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7AC144] px-6 py-3.5 text-sm font-bold text-[#123B27] shadow-[0_10px_22px_-10px_rgba(104,171,54,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#68AB36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B8023]"
            >
              {isRegister ? "Create account" : "Login"}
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
            </button>

            {message && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-5 text-amber-900"
              >
                {message}
              </p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isRegister ? "Already have an account?" : "New to NextFlow?"}{" "}
            <Link
              href={isRegister ? "/login" : "/register"}
              className="font-bold text-[#166534] underline-offset-4 hover:underline"
            >
              {isRegister ? "Login" : "Create an account"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
