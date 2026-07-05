"use client";

import XPBar from "./XPBar";
import Coins from "./Coins";
import Inventory from "./Inventory";

export default function HUD() {
  return (
    <div className="fixed left-6 top-24 z-40 flex flex-col gap-4">

      <XPBar />

      <Coins />

      <Inventory />

    </div>
  );
}