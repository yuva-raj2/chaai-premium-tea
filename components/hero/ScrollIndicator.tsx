"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      animate={{ y: [0, 12, 0] }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <div className="h-12 w-7 rounded-full border-2 border-white flex justify-center">
        <motion.div
          animate={{ y: [0, 18, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="mt-2 h-3 w-3 rounded-full bg-yellow-400"
        />
      </div>

      <p className="mt-3 text-sm text-gray-300">
        Scroll to Begin
      </p>
    </motion.div>
  );
}