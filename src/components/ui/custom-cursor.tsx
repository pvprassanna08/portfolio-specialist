"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  // Mouse position values
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics for smooth "lag" effect
  const springConfig = { damping: 25, stiffness: 250 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Hide cursor on mobile/touch devices
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if hovering a button or link
      if (target.closest("button") || target.closest("a")) {
        setIsHoveringClickable(true);
      } else {
        setIsHoveringClickable(false);
      }

      // Check if hovering a "View" area (cards)
      const viewArea = target.closest("[data-cursor='view']");
      if (viewArea) {
        setCursorText("VIEW");
      } else {
        setCursorText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        translateX: smoothX,
        translateY: smoothY,
      }}
      className="fixed top-0 left-0 w-6 h-6 rounded-full border border-blue-500 pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
      animate={{
        width: isHoveringClickable || cursorText ? 80 : 24,
        height: isHoveringClickable || cursorText ? 80 : 24,
        x: isHoveringClickable || cursorText ? -40 : -12,
        y: isHoveringClickable || cursorText ? -40 : -12,
        backgroundColor: isHoveringClickable ? "rgba(59, 130, 246, 0.2)" : "rgba(255, 255, 255, 0)",
      }}
    >
      {cursorText && (
        <span className="text-[10px] font-black tracking-widest text-white">
          {cursorText}
        </span>
      )}
      {/* Subtle Glow Effect */}
      <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-md -z-10" />
    </motion.div>
  );
};

export default CustomCursor;