import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-white dark:bg-black">
      <div className="text-center max-w-3xl">
        <h1 className="text-4xl font-extrabold tracking-tight text-black dark:text-white sm:text-6xl mb-6">
          Lead-to-Admission Systems Specialist
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Building high-performance conversion engines for modern institutions.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary" size="lg">Get Started</Button>
          <Button variant="outline" size="lg">View Work</Button>
        </div>
      </div>
    </main>
  );
}