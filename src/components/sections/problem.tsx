"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardList, BellOff, IndianRupee, MonitorOff } from "lucide-react";

const problems = [
  {
    title: "Unprofessional Website",
    description: "Your website looks outdated or is hard to use on mobile, making customers lose trust in your business before they even talk to you.",
    icon: <MonitorOff className="text-red-500" size={24} />,
  },
  {
    title: "Manual Data Entry",
    description: "Spending hours every day typing data into spreadsheets or notebooks instead of focusing on growing your business.",
    icon: <ClipboardList className="text-red-500" size={24} />,
  },
  {
    title: "Forgotten Follow-ups",
    description: "Losing potential customers because inquiries get buried in WhatsApp chats and you forget to reply on time.",
    icon: <BellOff className="text-red-500" size={24} />,
  },
  {
    title: "Payment Tracking",
    description: "Hard to track who has paid, who is pending, and the stress of manually sending fee reminders every month.",
    icon: <IndianRupee className="text-red-500" size={24} />,
  },
];

const Problem = () => {
  return (
    // Changed bg-gray-50 dark:bg-[#050505] to bg-transparent
    <section id="problem" className="py-24 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.2em] text-blue-600 uppercase mb-4"
          >
            The Problem
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-6"
          >
            Is manual work <br />
            <span className="text-gray-400">slowing your business down?</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl"
          >
            Running a business is hard when you are buried in paperwork. 
            Small errors and forgotten tasks can cost you time and money every single day.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {problems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              // Note: We keep bg-white/bg-black on the cards themselves so they stay readable
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black hover:border-red-500/30 transition-all duration-300 group"
            >
              <div className="mb-4 p-3 w-fit rounded-lg bg-red-50 dark:bg-red-500/10 transition-colors group-hover:bg-red-100 dark:group-hover:bg-red-500/20">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;