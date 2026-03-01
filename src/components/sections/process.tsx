"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Terminal, LineChart } from "lucide-react";

const steps = [
  {
    title: "System Audit",
    description: "I map your existing lead flow, identifying every leak and technical bottleneck in your current admissions process.",
    icon: <Search className="text-blue-500" size={24} />,
    color: "bg-blue-500"
  },
  {
    title: "Architecture Design",
    description: "Creating the blueprint for your automated engine, including CRM workflows, lead scoring logic, and attribution tracking.",
    icon: <PenTool className="text-blue-500" size={24} />,
    color: "bg-blue-500"
  },
  {
    title: "Technical Implementation",
    description: "Building the custom connectors and automation scripts. I handle the API integrations and CRM configuration.",
    icon: <Terminal className="text-blue-500" size={24} />,
    color: "bg-blue-500"
  },
  {
    title: "Optimization & Scale",
    description: "Launch and iterative testing. We use real-time data to refine the automation and maximize your ROI.",
    icon: <LineChart className="text-blue-500" size={24} />,
    color: "bg-blue-500"
  }
];

const Process = () => {
  return (
    <section id="process" className="py-24 px-6 bg-gray-50 dark:bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <h2 className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4 text-center">
            The Methodology
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-center">
            How we build your <br />
            <span className="text-gray-400 font-medium italic text-3xl md:text-5xl">conversion engine.</span>
          </h3>
        </div>

        {/* Timeline Stepper */}
        <div className="relative">
          {/* Vertical Line - Hidden on small screens, visible on md+ */}
          <div className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col md:flex-row gap-8 items-start"
              >
                {/* Step Number Bubble */}
                <div className="z-10 flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-black border-2 border-blue-500 flex items-center justify-center font-bold text-blue-500 shadow-xl">
                  {index + 1}
                </div>

                {/* Content Card */}
                <div className="flex-1 p-8 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 hover:border-blue-500/30 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10">
                      {step.icon}
                    </div>
                    <h4 className="text-xl font-bold">{step.title}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;