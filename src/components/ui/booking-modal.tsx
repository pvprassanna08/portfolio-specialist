"use client";

import React from "react";
import { InlineWidget } from "react-calendly";
import Modal from "./modal";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Schedule a Discovery Call">
      <div className="w-full min-h-[600px] bg-white">
        {/* 
            NOTE FOR PRASSANNA: 
            Replace the 'url' below with your actual Calendly link.
            Example: https://calendly.com/your-name/30min
        */}
        <InlineWidget
          url="https://calendly.com/acme-demos/30-minute-meeting"
          styles={{
            height: "700px",
            width: "100%",
          }}
          pageSettings={{
            backgroundColor: "ffffff",
            hideEventTypeDetails: false,
            hideLandingPageDetails: false,
            primaryColor: "2563eb", // This matches your blue-600 theme
            textColor: "1f2937",
          }}
        />
      </div>
    </Modal>
  );
};

export default BookingModal;