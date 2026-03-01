import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Framework from "@/components/sections/framework";
import CaseStudy from "@/components/sections/case-study";
import Process from "@/components/sections/process";
import About from "@/components/sections/about";
import CTA from "@/components/sections/cta";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Framework />
      <CaseStudy />
      <Process />
      <About />
      <CTA />
      {/* Footer coming next */}
    </main>
  );
}