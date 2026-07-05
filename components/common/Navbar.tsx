"use client";

import { motion } from "framer-motion";
import Link from "next/link";
export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
     className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between p-6">

        <h1 className="text-2xl font-bold text-yellow-400">
          VALPARAI
        </h1>

        <div className="glass rounded-full px-6 py-3">

          <ul className="flex gap-8">

            <li>Journey</li>

            

<Link href="/products">Tea</Link>

            <li>Lab</li>

            <li>Cart</li>

          </ul>

        </div>

      </div>

    </motion.nav>
  );
}