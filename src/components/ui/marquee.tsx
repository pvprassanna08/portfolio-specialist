"use client";

import React from "react";
import { motion } from "framer-motion";

const capabilities = [
  "Web Development",
  "Admin Dashboards",
  "Automation Tools",
  "API Integrations",
  "Business Systems",
  "Internal Tools",
  "Data Dashboards",
  "Workflow Automation",
  "WhatsApp Notifications",
  "Custom CRM Build",
];

const Marquee = () => {
  // We duplicate the array to ensure a seamless loop
  const duplicatedCapabilities = [...capabilities, ...capabilities];

  return (
    <div className="relative w-full py-10 bg-white dark:bg-black border-y border-gray-100 dark:border-gray-900 overflow-hidden">
      {/* Gradient Fades for the edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white dark:from-black to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white dark:from-black to-transparent z-10" />

      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 30,
          ease: "linear",
          repeat: Infinity,
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {duplicatedCapabilities.map((item, index) => (
          <div
            key={index}
            className="flex items-center px-8"
          >
            <span className="text-sm font-black uppercase tracking-[0.3em] text-gray-300 dark:text-gray-700 hover:text-blue-500 transition-colors cursor-default">
              {item}
            </span>
            {/* Decorative dot between items */}
            <div className="ml-16 w-1.5 h-1.5 rounded-full bg-blue-500/30" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;