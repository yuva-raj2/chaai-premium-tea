"use client";

import { motion } from "framer-motion";
import HeroBackground from "../hero/HeroBackground";
import FogLayer from "../effects/FogLayer";
import ScrollIndicator from "../hero/ScrollIndicator";
import WeatherProvider from "../weather/WeatherProvider";
import FloatingLeaves from "../particles/FloatingLeaves";
import HUD from "../hud/HUD";
export default function PressStart() {
  return (
    <main className="relative h-screen overflow-hidden">

      <HeroBackground />
      <WeatherProvider/>
      <FogLayer />
      <FloatingLeaves/>
      <div className="absolute inset-0 bg-black/55" />
      <HUD/>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-7xl font-bold md:text-9xl"
        >
          VALPARAI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-2xl text-gray-200"
        >
          Premium Tea Export
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.08,
            boxShadow: "0px 0px 30px #FFD700",
          }}
          whileTap={{
            scale: 0.95,
          }}
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-12 rounded-full border-2 border-yellow-400 bg-yellow-400 px-12 py-5 text-xl font-bold text-black"
        >
          PRESS START
        </motion.button>

        <ScrollIndicator />

      </div>

    </main>
  );
}