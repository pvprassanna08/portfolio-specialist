"use client";

import React from "react";
import { motion } from "framer-motion";
import { Monitor, LayoutDashboard, Zap, Share2 } from "lucide-react";

const modules = [
  {
    title: "Website Development",
    description: "Building fast, clean, and professional websites that help your business stand out and attract customers.",
    icon: <Monitor className="text-blue-500" size={24} />,
  },
  {
    title: "Dashboard Development",
    description: "Creating custom internal tools to help you manage your student data, orders, or daily operations easily.",
    icon: <LayoutDashboard className="text-blue-500" size={24} />,
  },
  {
    title: "Automation",
    description: "Automating repetitive tasks like fee reminders, payment notifications, and WhatsApp alerts to save you time.",
    icon: <Zap className="text-blue-500" size={24} />,
  },
  {
    title: "System Integration",
    description: "Connecting your website, dashboards, and tools into one simple workflow that runs without manual effort.",
    icon: <Share2 className="text-blue-500" size={24} />,
  },
];

const Framework = () => {
  return (
    // Changed bg-white dark:bg-black to bg-transparent
    <section id="framework" className="py-24 px-6 bg-transparent overflow-hidden">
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
            My Approach
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
          >
            How I Build <br />
            <span className="text-gray-400 font-medium italic">Business Systems.</span>
          </motion.h3>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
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