"use client";

import { motion } from "framer-motion";

export default function FogLayer() {
  return (
    <motion.div
      animate={{
        x: [-40, 40, -40],
        opacity: [0.2, 0.4, 0.2],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
      }}
      className="absolute inset-0 bg-white/10 backdrop-blur-2xl"
    />
  );
}