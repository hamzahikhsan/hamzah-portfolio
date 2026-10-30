"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.18,
        ease: [0.76, 0, 0.24, 1],
      }}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}
