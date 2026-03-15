"use client";

import React, { createContext, useContext, useState } from "react";
import BookingModal from "@/components/ui/booking-modal";

interface ModalContextType {
  openBookingModal: () => void;
  closeBookingModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBookingModal = () => setIsBookingOpen(true);
  const closeBookingModal = () => setIsBookingOpen(false);

  return (
    <ModalContext.Provider value={{ openBookingModal, closeBookingModal }}>
      {children}
      {/* We place the Modal here so it can be opened from anywhere */}
      <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />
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