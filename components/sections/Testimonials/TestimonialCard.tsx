import Image from "next/image";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  country: string;
  rating: number;
  review: string;
  image: string;
}

export default function TestimonialCard({
  name,
  country,
  rating,
  review,
  image,
}: TestimonialCardProps) {
  return (
    <div className="group rounded-3xl border border-white/10 bg-[#141414] p-8 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-yellow-500/20">
      
      <div className="mb-6 flex items-center gap-5">
        <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-yellow-400">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h3 className="text-xl font-bold text-white">
            {name}
          </h3>

          <p className="text-sm text-gray-400">
            {country}
          </p>
        </div>
      </div>

      <div className="mb-6 flex gap-1">
        {Array.from({ length: rating }).map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      <p className="leading-8 text-gray-300 italic">
        "{review}"
      </p>
    </div>
  );
}