import Faq from "@/components/sections/Faq";
import Features from "@/components/sections/Features";

import Hero from "@/components/sections/Hero";
import Pricing from "@/components/sections/Pricing";
import Solutions from "@/components/sections/Solutions";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-white font-sans">
      <Hero />
      <Features/>
      <Solutions />
      <Pricing />
      <Faq />
    </main>
  );
}
