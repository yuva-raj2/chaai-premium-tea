"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingLeaves() {
  const [screenWidth, setScreenWidth] = useState(1200);
  const [screenHeight, setScreenHeight] = useState(800);

  useEffect(() => {
    setScreenWidth(window.innerWidth);
    setScreenHeight(window.innerHeight);
  }, []);

  return (
    <>
      {Array.from({ length: 12 }).map((_, index) => {
        const startX = Math.random() * screenWidth;
        const endX = Math.random() * screenWidth;

        return (
          <motion.div
            key={index}
            className="absolute text-xl"
            initial={{
              x: startX,
              y: -100,
              rotate: 0,
            }}
            animate={{
              x: endX,
              y: screenHeight + 100,
              rotate: 360,
            }}
            transition={{
              duration: 8 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          >
            🍃
          </motion.div>
        );
      })}
    </>
  );
}