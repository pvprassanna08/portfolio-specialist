"use client";

import React, { createContext, useContext, useState } from "react";
import BookingModal from "@/components/ui/booking-modal";
import ContactModal from "@/components/ui/contact-modal"; // New Import

interface ModalContextType {
  openBookingModal: () => void;
  closeBookingModal: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openBookingModal = () => setIsBookingOpen(true);
  const closeBookingModal = () => setIsBookingOpen(false);

  const openContactModal = () => setIsContactOpen(true);
  const closeContactModal = () => setIsContactOpen(false);

  return (
    <ModalContext.Provider 
      value={{ 
        openBookingModal, 
        closeBookingModal, 
        openContactModal, 
        closeContactModal 
      }}
    >
      {children}
      
      {/* 1. Calendly Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
      
      {/* 2. Contact Form Modal - Now Connected */}
      <ContactModal isOpen={isContactOpen} onClose={closeContactModal} />
    </ModalContext.Provider>
  );
};

export const useModals = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModals must be used within a ModalProvider");
  }
  return context;
};