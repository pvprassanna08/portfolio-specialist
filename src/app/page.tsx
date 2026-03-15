import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Framework from "@/components/sections/framework";
import CaseStudy from "@/components/sections/case-study";
import Process from "@/components/sections/process";
import About from "@/components/sections/about";
import CTA from "@/components/sections/cta";
import Marquee from "@/components/ui/marquee"; // New Import

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Marquee /> {/* Added between Hero and Problem */}
      <Problem />
      <Framework />
      <CaseStudy />
      <Process />
      <About />
      <CTA />
    </main>
  );
}