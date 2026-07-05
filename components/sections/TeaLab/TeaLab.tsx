"use client";

import { useState } from "react";

import TeaSelector from "./TeaSelector";
import StrengthSelector from "./StrengthSelector";
import FlavorSelector from "./FlavorSelector";
import TeaPreview from "./TeaPreview";

export default function TeaLab() {

  const [tea,setTea]=useState("Green Tea");

  const [strength,setStrength]=useState("Medium");

  const [flavors,setFlavors]=useState<string[]>([]);

  return(

<section className="bg-[#08130F] py-32">

<div className="mx-auto max-w-7xl px-8">

<h2 className="text-5xl font-bold text-center">
Tea Alchemist Lab
</h2>

<p className="mt-6 text-center text-gray-400 max-w-3xl mx-auto">

Craft your own signature tea blend inspired by the misty hills of Valparai.

</p>

<div className="mt-20 grid gap-12 lg:grid-cols-2">

<div>

<TeaSelector
tea={tea}
setTea={setTea}
/>

<StrengthSelector
strength={strength}
setStrength={setStrength}
/>

<FlavorSelector
flavors={flavors}
setFlavors={setFlavors}
/>

</div>

<TeaPreview

tea={tea}

strength={strength}

flavors={flavors}

/>

</div>

</div>

</section>

);

}