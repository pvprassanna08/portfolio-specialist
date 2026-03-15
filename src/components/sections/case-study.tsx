"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  MessageSquare, 
  Users, 
  CreditCard,
  AlertCircle
} from "lucide-react";

const CaseStudy = () => {
  return (
    // Changed bg-gray-50 dark:bg-[#050505] to bg-transparent
    <section id="case-studies" className="py-24 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4">
            Real-World Impact
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">
            Case Study: <span className="text-gray-400 font-medium">Chess Academy Management System</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: The Story */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800 shadow-sm"
            >
              <h4 className="flex items-center gap-2 text-xl font-bold mb-4 text-red-500">
                <AlertCircle size={20} /> The Problem
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                For a chess academy with over 350 students, tracking records and fees was a nightmare. Everything was done manually using spreadsheets and WhatsApp messages, leading to missed payments and hours of manual data entry.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-blue-600 text-white"
            >
              <h4 className="text-xl font-bold mb-6">The System I Built</h4>
              <ul className="space-y-4">
                {[
                  "Student management dashboard",
                  "Central database for 350+ records",
                  "Digital fee tracking system",
                  "Automated WhatsApp fee reminders",
                  "Admin interface for staff"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-blue-100">
                    <CheckCircle2 size={18} className="mt-1 flex-shrink-0 text-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                <Users className="text-blue-500 mb-2" size={24} />
                <p className="text-2xl font-bold">350+</p>
                <p className="text-xs text-gray-500 uppercase font-bold">Students Managed</p>
              </div>
              <div className="p-6 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-gray-800">
                <MessageSquare className="text-green-500 mb-2" size={24} />
                <p className="text-2xl font-bold text-green-500">Auto</p>
                <p className="text-xs text-gray-500 uppercase font-bold">WhatsApp Alerts</p>
              </div>
            </div>
          </div>

          {/* Right Side: Dashboard Visualization */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 sticky top-32"
          >
            <div className="bg-white dark:bg-black rounded-3xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden">
              {/* Browser Header */}
              <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Academy Admin Dashboard
                </div>
                <div className="w-10" />
              </div>
              
              {/* Dashboard Content Mockup */}
              <div className="p-8 space-y-8">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-20 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-pulse" />
                  ))}
                </div>
                
                {/* Main list mockup */}
                <div className="space-y-4">
                  <div className="h-6 w-1/4 bg-gray-100 dark:bg-gray-800 rounded mb-6" />
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800" />
                        <div className="space-y-2">
                          <div className="w-32 h-3 bg-gray-200 dark:bg-gray-800 rounded" />
                          <div className="w-20 h-2 bg-gray-100 dark:bg-gray-800 rounded" />
                        </div>
                      </div>
                      <div className="flex gap-2">
                         <div className="px-3 py-1 rounded bg-green-500/10 text-green-600 text-[10px] font-bold">PAID</div>
                         <div className="w-8 h-8 rounded bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                            <MessageSquare size={12} className="text-gray-400" />
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome Overlay */}
              <div className="p-6 bg-green-500 dark:bg-green-600 text-white flex justify-between items-center">
                <div className="flex gap-8">
                  <div>
                    <p className="text-[10px] font-bold uppercase opacity-80">Manual Work</p>
                    <p className="text-xl font-bold">-70%</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase opacity-80">Fee Tracking</p>
                    <p className="text-xl font-bold">100%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-bold text-sm">
                  Outcome: All students managed in one place <CheckCircle2 size={18} />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CaseStudy;