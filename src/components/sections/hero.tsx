import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decorative Element (Subtle Gradient) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-xs font-medium tracking-wide">
          <Terminal size={14} className="text-blue-500" />
          <span className="text-gray-600 dark:text-gray-400 uppercase">
            Systems Architecture for Higher Ed
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-balance">
          Optimize your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">Lead-to-Admission</span> Pipeline
        </h1>

        {/* Sub-headline */}
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          I build high-performance conversion engines that turn inquiries into 
          enrolled students through automated systems and data-driven optimization.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="gap-2">
            Build My System <ArrowRight size={18} />
          </Button>
          <Button variant="outline" size="lg">
            View Framework
          </Button>
        </div>
      </div>

      {/* Visual Placeholder for System Flow Diagram */}
      <div className="mt-20 w-full max-w-5xl aspect-video rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 backdrop-blur-sm flex items-center justify-center relative group">
        <div className="text-gray-400 text-sm font-mono flex flex-col items-center gap-4">
          <div className="flex gap-8 items-center">
            <div className="p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">Lead Source</div>
            <ArrowRight size={20} className="text-gray-300" />
            <div className="p-6 rounded-lg border-2 border-blue-500 bg-blue-500/5 text-blue-500 font-bold">Your New System</div>
            <ArrowRight size={20} className="text-gray-300" />
            <div className="p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">Admission</div>
          </div>
          <p className="mt-4">[ Interactive System Flow Diagram Placeholder ]</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;