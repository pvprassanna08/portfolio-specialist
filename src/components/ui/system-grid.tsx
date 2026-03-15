"use client";

import React from "react";
import { motion } from "framer-motion";

const SystemGrid = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-white dark:bg-[#030303]">
      {/* The Grid Pattern - Ensuring it covers 100% and repeats */}
      <div 
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.1]" 
        style={{
          backgroundImage: `linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Radial Gradient - Subtler vignette so the grid is visible everywhere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.8)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />

      {/* Animated Beams (Data Flow) */}
      <div className="absolute inset-0">
        {/* Horizontal Beam */}
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-[30%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"
        />

        {/* Vertical Beam */}
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: 2
          }}
          className="absolute left-[40%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent"
        />

        {/* Soft Ambient Pulses */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default SystemGrid;