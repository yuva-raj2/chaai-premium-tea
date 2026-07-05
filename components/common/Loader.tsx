"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black z-[999]">

      <motion.h1
        animate={{
          opacity: [0, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="text-5xl font-bold text-yellow-400"
      >
        Loading...
      </motion.h1>

    </div>
  );
}