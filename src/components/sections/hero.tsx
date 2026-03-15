"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Monitor, 
  LayoutDashboard, 
  Zap, 
  Settings,
  Calendar,
  MessageCircle
} from "lucide-react";
import SystemFlow from "./system-flow";
import { useModals } from "@/lib/modal-context";

const capabilities = [
  { icon: <Monitor size={18} />, label: "Business Websites" },
  { icon: <LayoutDashboard size={18} />, label: "Admin Dashboards" },
  { icon: <Zap size={18} />, label: "Automation Tools" },
  { icon: <Settings size={18} />, label: "Operational Systems" },
];

const Hero = () => {
  // Extract both open functions from our context
  const { openBookingModal, openContactModal } = useModals();

  return (
    <section className="relative flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl text-center space-y-8">
        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-balance leading-[1.1]"
        >
          Websites & Automation Systems for <span className="text-blue-600">Growing Businesses</span>
        </motion.h1>

        {/* Subtext */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 max-w-2xl mx-auto"
        >
          <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
            I build websites, dashboards, and automation systems that help businesses manage their operations more efficiently and reduce manual work.
          </p>
          <p className="text-gray-500 dark:text-gray-400">
            From customer inquiries to internal dashboards, I design simple systems that make daily business tasks easier to manage.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button 
            onClick={openBookingModal}
            size="lg" 
            className="gap-2 h-14 px-8 text-base rounded-full"
          >
            <Calendar size={18} /> Book a Call
          </Button>
          
          {/* Changed View My Work to Contact Now and connected the function */}
          <Button 
            onClick={openContactModal}
            variant="outline" 
            size="lg" 
            className="h-14 px-8 text-base rounded-full border-gray-200 dark:border-gray-800 gap-2"
          >
            <MessageCircle size={18} /> Contact Now
          </Button>
        </motion.div>

        {/* Capability Row */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">
            What I Build
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {capabilities.map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-sm font-medium text-gray-600 dark:text-gray-300"
              >
                <span className="text-blue-500">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Real Animated Diagram */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-20 w-full max-w-5xl rounded-3xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm relative overflow-visible shadow-2xl"
      >
         <SystemFlow />
      </motion.div>
    </section>
  );
};

export default Hero;