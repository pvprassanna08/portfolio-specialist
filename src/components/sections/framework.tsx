"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Zap, BarChart3, Layers } from "lucide-react";

const modules = [
  {
    title: "Omni-Channel Capture",
    description: "Unified lead ingestion from social, web, and third-party aggregators into a single high-speed entry point.",
    icon: <Layers className="text-blue-500" size={24} />,
  },
  {
    title: "Automated Nurture",
    description: "Behavior-triggered communication flows that keep prospects engaged without manual intervention.",
    icon: <Zap className="text-blue-500" size={24} />,
  },
  {
    title: "Conversion Logic",
    description: "Smart scoring and routing that ensures your admissions team focuses only on the highest-intent leads.",
    icon: <ShieldCheck className="text-blue-500" size={24} />,
  },
  {
    title: "Insight Analytics",
    description: "Real-time dashboards tracking every dollar from initial click to final enrollment deposit.",
    icon: <BarChart3 className="text-blue-500" size={24} />,
  },
];

const Framework = () => {
  return (
    <section id="framework" className="py-24 px-6 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4"
          >
            The Framework
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
          >
            A 4-part system built for <br />
            <span className="text-gray-400 font-medium italic">unprecedented growth.</span>
          </motion.h3>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex gap-6 group"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center border border-blue-100 dark:border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  {module.icon}
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                  {module.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {module.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Framework;