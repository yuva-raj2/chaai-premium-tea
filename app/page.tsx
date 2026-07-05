import Hero from "@/components/sections/Hero/Hero";
import Story from "@/components/sections/Story/Story";
import TeaEstate from "@/components/sections/TeaEstate/TeaEstate";
import FeaturedTea from "@/components/sections/FeaturedTea/FeaturedTea";
import TeaLab from "@/components/sections/TeaLab/TeaLab";
import TestimonialSection from "@/components/sections/Testimonials/TestimonialSection";
import ExportJourney from "@/components/sections/ExportJourney/ExportJourney";
export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <TeaEstate />
      <FeaturedTea />
      <TeaLab />
      <TestimonialSection/>
      <ExportJourney/>
    </main>
  );
}