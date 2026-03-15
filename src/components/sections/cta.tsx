"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle } from "lucide-react";
import { useModals } from "@/lib/modal-context";

const CTA = () => {
  // Extract both open functions from our context
  const { openBookingModal, openContactModal } = useModals();

  return (
    <section className="py-24 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-[2rem] bg-blue-600 p-8 md:p-16 text-center text-white shadow-2xl overflow-hidden"
        >
          {/* Decorative Background Glows */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] bg-white/10 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-black/20 blur-[60px] rounded-full" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-white">
              Ready to simplify your <br />
              <span className="text-blue-200 font-medium italic">business operations?</span>
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
              If you need a website, dashboard, or automation system for your business, 
              let&apos;s talk about what you&apos;re trying to build.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={openBookingModal}
                size="lg" 
                className="bg-white text-blue-600 hover:bg-blue-50 border-none px-8 gap-2 h-14 text-base rounded-full shadow-lg active:scale-95 transition-transform"
              >
                <Calendar size={18} /> Book Discovery Call
              </Button>
              
              {/* Changed "Submit Project Brief" to "Contact Now" */}
              <Button 
                onClick={openContactModal}
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 px-8 h-14 text-base rounded-full active:scale-95 transition-transform gap-2"
              >
                <MessageCircle size={18} /> Contact Now
              </Button>
            </div>

            <p className="mt-8 text-sm text-blue-200/70 font-medium tracking-wide uppercase">
              No Obligation • 15-Minute System Consultation
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;