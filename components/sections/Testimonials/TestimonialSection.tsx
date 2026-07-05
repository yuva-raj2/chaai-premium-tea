import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonials";

export default function TestimonialSection() {
  return (
    <section className="bg-[#0A0F0C] py-28">
      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-20 text-center">

          <p className="mb-4 uppercase tracking-[8px] text-yellow-400">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold text-white">
            What Tea Lovers Say
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Thousands of tea enthusiasts around the world trust our
            premium Valparai tea for its freshness, aroma, and authentic taste.
          </p>

        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              {...testimonial}
            />
          ))}

        </div>

      </div>
    </section>
  );
}