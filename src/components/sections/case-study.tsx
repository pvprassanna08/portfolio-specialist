"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BarChart2, Users, Target } from "lucide-react";

const CaseStudy = () => {
  return (
    <section id="case-studies" className="py-24 px-6 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4">
            Proof of Concept
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
            Case Study: <span className="text-gray-400">The 42% Enrollment Lift</span>
          </h3>
        </div>

        {/* The "Dashboard" Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gray-50 dark:bg-[#0A0A0A] border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden"
        >
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Side: The Narrative & Metrics */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                    Institutional Growth
                  </span>
                </div>
                
                <h4 className="text-2xl font-bold mb-4">Higher Ed Automation Engine</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                  For this international medical academy, we replaced three disconnected 
                  legacy systems with a single automated "Lead-to-Admission" pipeline.
                </p>

                {/* Key Performance Indicators (KPIs) */}
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-gray-900">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Conversion</p>
                    <p className="text-2xl font-bold text-green-500">+42%</p>
                  </div>
                  <div className="p-4 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-gray-900">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Response Time</p>
                    <p className="text-2xl font-bold text-blue-500">-85%</p>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-start gap-3">
                      <div className="mt-1 p-1 bg-blue-500/20 rounded text-blue-600"><Target size={14}/></div>
                      <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Challenge:</strong> 60% lead leakage in the first 48 hours.</p>
                   </div>
                   <div className="flex items-start gap-3">
                      <div className="mt-1 p-1 bg-green-500/20 rounded text-green-600"><BarChart2 size={14}/></div>
                      <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Solution:</strong> Automated SMS triggers & dynamic lead scoring.</p>
                   </div>
                </div>
              </div>

              {/* Right Side: High-Fidelity "SaaS Dashboard" Mockup */}
              <div className="lg:col-span-7">
                <div className="bg-white dark:bg-black rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl h-full min-h-[400px] overflow-hidden flex flex-col">
                  {/* Dashboard Header */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-900 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50">
                    <div className="flex gap-4">
                       <div className="w-24 h-3 bg-gray-200 dark:bg-gray-800 rounded" />
                       <div className="w-16 h-3 bg-gray-100 dark:bg-gray-800 rounded" />
                    </div>
                    <div className="flex gap-2">
                       <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-800" />
                    </div>
                  </div>
                  
                  {/* Dashboard Content */}
                  <div className="p-6 flex-1 space-y-6">
                    {/* Visual Chart Placeholder */}
                    <div className="h-48 w-full bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 flex items-end p-4 gap-2">
                       <div className="flex-1 bg-blue-500/20 rounded-t h-[30%]" />
                       <div className="flex-1 bg-blue-500/40 rounded-t h-[50%]" />
                       <div className="flex-1 bg-blue-500/60 rounded-t h-[80%]" />
                       <div className="flex-1 bg-blue-500/30 rounded-t h-[40%]" />
                       <div className="flex-1 bg-blue-600 rounded-t h-[95%]" />
                    </div>

                    {/* Lead Activity List */}
                    <div className="space-y-3">
                       {[1, 2, 3].map((i) => (
                         <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-100 dark:border-gray-800">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded bg-gray-200 dark:bg-gray-800" />
                               <div className="w-32 h-3 bg-gray-200 dark:bg-gray-800 rounded" />
                            </div>
                            <div className="w-12 h-2 bg-green-500/50 rounded" />
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;