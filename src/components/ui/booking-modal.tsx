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
        <InlineWidget
          /* 
             REPLACE the URL below with your actual copied Calendly link.
             Example: url="https://calendly.com/prassanna/15min"
          */
          url="https://calendly.com/pvprassanna08/30min" 
          styles={{
            height: "700px",
            width: "100%",
          }}
          pageSettings={{
            backgroundColor: "ffffff",
            hideEventTypeDetails: false,
            hideLandingPageDetails: false,
            primaryColor: "2563eb",
            textColor: "1f2937",
          }}
        />
      </div>
    </Modal>
  );
};

export default BookingModal;