"use client";

import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
          >
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-mono text-sm p-12 text-center">
              [ Professional Image of the Developer ]
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white">
              <p className="text-sm font-bold uppercase tracking-widest mb-1">Status</p>
              <p className="text-lg opacity-90 text-black dark:text-white font-medium">Available for New Projects</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4">
              Behind the Systems
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Turning business ideas into <span className="text-gray-400">working systems.</span>
            </h3>
            
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p className="font-medium text-gray-900 dark:text-gray-100">
                I build websites and internal systems that help businesses run more smoothly.
              </p>
              <p>
                My work focuses on creating practical tools like admin dashboards, automation scripts, and business websites that reduce manual work and make daily operations easier.
              </p>
              <p>
                Instead of complicated software, I focus on building simple systems that businesses can actually use to manage their data and save time every day.
              </p>
            </div>

            {/* Practical Stats Bar */}
            <div className="mt-10 flex gap-6">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">50+</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Projects Delivered</span>
              </div>
              <div className="w-px h-12 bg-gray-200 dark:border-gray-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">100%</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Custom Built</span>
              </div>
              <div className="w-px h-12 bg-gray-200 dark:border-gray-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">Zero</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Manual Hassle</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;