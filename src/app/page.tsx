import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Framework from "@/components/sections/framework";
import CaseStudy from "@/components/sections/case-study";
import Process from "@/components/sections/process";
import About from "@/components/sections/about";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Framework />
      <CaseStudy />
      <Process />
      <About />
      {/* Final CTA and Footer coming next */}
    </main>
  );
}