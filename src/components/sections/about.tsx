"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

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
            {/* 
                NOTE: Replace the src below with your actual professional headshot later.
                For now, we use a high-quality placeholder.
            */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-mono text-sm p-12 text-center">
              [ High-Resolution Professional Image of Lead-to-Admission Specialist ]
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-white">
              <p className="text-sm font-bold uppercase tracking-widest mb-1">Based in</p>
              <p className="text-lg opacity-90 text-black dark:text-white">Remote / Worldwide</p>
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
              The Specialist
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">
              Turning technical complexity into <span className="text-gray-400">institutional growth.</span>
            </h3>
            
            <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                With over [X] years of experience at the intersection of EdTech and marketing automation, 
                I specialize in building the "connective tissue" that modern admissions teams need to thrive.
              </p>
              <p>
                My approach isn't just about installing software; it's about architecting systems that 
                respect the student journey while maximizing every dollar of your marketing spend.
              </p>
              <p>
                I bridge the gap between high-level strategy and deep-level technical execution, 
                ensuring your CRM, lead sources, and communication channels work as one unified engine.
              </p>
            </div>

            <div className="mt-10 flex gap-6">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">100k+</span>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Leads Processed</span>
              </div>
              <div className="w-px h-12 bg-gray-200 dark:bg-gray-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">50+</span>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">System Audits</span>
              </div>
              <div className="w-px h-12 bg-gray-200 dark:bg-gray-800" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-black dark:text-white">15M+</span>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-tighter">Rev Generated</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;