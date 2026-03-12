"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  UserPlus, 
  Globe, 
  LayoutDashboard, 
  Zap, 
  CheckCircle,
  ArrowRight
} from "lucide-react";

const nodes = [
  { 
    id: "inquiry", 
    label: "Customer Inquiry", 
    icon: <UserPlus size={20} />, 
    tooltip: "Customer shows interest via social media or ads" 
  },
  { 
    id: "website", 
    label: "Website / Form", 
    icon: <Globe size={20} />, 
    tooltip: "Lead data is captured through a clean, fast interface" 
  },
  { 
    id: "dashboard", 
    label: "Admin Dashboard", 
    icon: <LayoutDashboard size={20} />, 
    tooltip: "Business owners see and manage all inquiries in one place" 
  },
  { 
    id: "automation", 
    label: "Automation", 
    icon: <Zap size={20} />, 
    tooltip: "System sends auto-reminders and updates via WhatsApp/Email" 
  },
  { 
    id: "operations", 
    label: "Business Operations", 
    icon: <CheckCircle size={20} />, 
    tooltip: "Manual work reduced; business runs on autopilot" 
  },
];

const SystemFlow = () => {
  return (
    <div className="w-full pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 relative">
        
        {/* Connection Lines (Desktop Only) */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 dark:bg-gray-800 -translate-y-1/2 hidden md:block -z-10" />

        {nodes.map((node, index) => (
          <React.Fragment key={node.id}>
            {/* Node Container */}
            <div className="relative group flex flex-col items-center">
              {/* Tooltip */}
              <div className="absolute -top-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none w-48 text-center bg-black dark:bg-white text-white dark:text-black text-[10px] p-2 rounded-lg shadow-xl z-20 font-medium">
                {node.tooltip}
                <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-black dark:bg-white rotate-45" />
              </div>

              {/* Animated "Data Dot" */}
              {index < nodes.length - 1 && (
                <motion.div
                  initial={{ left: "50%" }}
                  animate={{ left: "150%" }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "linear",
                    delay: index * 0.5 
                  }}
                  className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full blur-[2px] hidden md:block z-0"
                />
              )}

              {/* Icon Circle */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 rounded-2xl bg-white dark:bg-black border-2 border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-500 group-hover:text-blue-500 group-hover:border-blue-500 transition-all duration-300 shadow-sm group-hover:shadow-blue-500/20 z-10"
              >
                {node.icon}
              </motion.div>

              {/* Label */}
              <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors text-center max-w-[80px]">
                {node.label}
              </span>
            </div>

            {/* Mobile Arrow */}
            {index < nodes.length - 1 && (
              <div className="md:hidden text-gray-300 py-2">
                <ArrowRight size={20} className="rotate-90 md:rotate-0" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default SystemFlow;