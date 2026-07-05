"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={{ scale: 1.08 }}
      transition={{
        duration: 20,
        repeat: Infinity,
        repeatType: "reverse",
      }}
      className="absolute inset-0"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
}