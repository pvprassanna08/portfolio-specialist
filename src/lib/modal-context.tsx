"use client";

import React, { createContext, useContext, useState } from "react";
import BookingModal from "@/components/ui/booking-modal";

// We will build the ContactModal in a future step, 
// for now, we just prepare the logic to open/close it.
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
      {/* Calendly Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
      
      {/* Contact Form Modal Placeholder */}
      {/* We will insert the <ContactModal /> here in a later step once built */}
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