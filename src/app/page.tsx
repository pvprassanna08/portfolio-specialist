import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Framework from "@/components/sections/framework";
import CaseStudy from "@/components/sections/case-study";
import Process from "@/components/sections/process";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      <Framework />
      <CaseStudy />
      <Process />
      {/* About and CTA sections coming next */}
    </main>
  );
}