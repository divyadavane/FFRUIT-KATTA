"use client";

import React from "react";
import { motion } from "framer-motion";

interface FloatingFruitProps {
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export default function FloatingFruit({
  className,
  delay = 0,
  duration = 5,
  yOffset = 20,
}: FloatingFruitProps) {
  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, -yOffset, 0] }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
      className={className}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="opacity-20"
      >
        <path
          d="M32 12C20.9543 12 12 20.9543 12 32C12 43.0457 20.9543 52 32 52C43.0457 52 52 43.0457 52 32C52 20.9543 43.0457 12 32 12Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M32 8V12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M32 20C25.3726 20 20 25.3726 20 32"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
