import Image from "next/image";

interface EstateCardProps {
  title: string;
  description: string;
  image: string;
}

export default function EstateCard({
  title,
  description,
  image,
}: EstateCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-[#121212] shadow-xl transition duration-500 hover:-translate-y-3">

      <div className="relative h-72">

        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

      </div>

      <div className="p-8">

        <h3 className="mb-4 text-2xl font-bold">
          {title}
        </h3>

        <p className="text-gray-400 leading-7">
          {description}
        </p>

      </div>

    </div>
  );
}