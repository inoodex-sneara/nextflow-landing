import type { Metadata } from "next";
import GetStarted from "@/components/sections/GetStarted";

export const metadata: Metadata = {
  title: "Get Started Free — NextFlow",
  description:
    "Start your 90-day free trial with NextFlow. No credit card required.",
};

export default function GetStartedPage() {
  return (
    <main className="flex flex-1 flex-col bg-white font-sans">
      <GetStarted />
    </main>
  );
}
