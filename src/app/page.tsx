import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Problem />
      {/* More sections coming soon */}
    </main>
  );
}