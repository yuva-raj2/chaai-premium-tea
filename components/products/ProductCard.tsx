import Image from "next/image";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({
  name,
  price,
  image,
  category,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-[#141414] shadow-xl transition hover:-translate-y-2 hover:shadow-yellow-500/20">

      <div className="relative h-72">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-700 hover:scale-110"
        />
      </div>

      <div className="p-6">
        <span className="rounded-full bg-yellow-500 px-3 py-1 text-sm text-black">
          {category}
        </span>

        <h2 className="mt-4 text-2xl font-bold text-white">
          {name}
        </h2>

        <p className="mt-2 text-xl font-bold text-yellow-400">
          ₹{price}
        </p>

        <button className="mt-6 w-full rounded-full bg-yellow-500 py-3 font-semibold text-black transition hover:bg-yellow-400">
          View Product
        </button>
      </div>
    </div>
  );
}