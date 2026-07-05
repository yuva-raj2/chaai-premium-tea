"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl font-bold tracking-[10px] text-yellow-400"
          >
            VALPARAI
          </motion.h1>

          <motion.p
            animate={{ opacity: [0.3,1,0.3] }}
            transition={{
              repeat: Infinity,
              duration:1.5
            }}
            className="mt-6 text-gray-400"
          >
            Entering the Mist...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}