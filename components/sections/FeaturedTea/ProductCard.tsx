import Image from "next/image";

interface Props {
  name: string;
  price: string;
  image: string;
  badge: string;
}

export default function ProductCard({
  name,
  price,
  image,
  badge,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-[#141414] shadow-xl transition duration-500 hover:-translate-y-3 hover:shadow-yellow-500/20">

      <div className="relative h-80 overflow-hidden">

        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute left-5 top-5 rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black">
          {badge}
        </span>

      </div>

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          {name}
        </h3>

        <p className="mt-3 text-xl text-yellow-400">
          {price}
        </p>

        <button className="mt-8 w-full rounded-full bg-yellow-500 py-4 font-semibold text-black transition hover:bg-yellow-400">
          Add To Cart
        </button>

      </div>

    </div>
  );
}