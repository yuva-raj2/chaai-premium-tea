interface CountryCardProps {
  flag: string;
  country: string;
  shipping: string;
  tea: string;
}

export default function CountryCard({
  flag,
  country,
  shipping,
  tea,
}: CountryCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#141414] p-6 transition duration-300 hover:-translate-y-2 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-500/20">
      <div className="text-5xl">{flag}</div>

      <h3 className="mt-4 text-2xl font-bold text-white">
        {country}
      </h3>

      <p className="mt-3 text-gray-400">
        🚢 Shipping: {shipping}
      </p>

      <p className="mt-2 text-yellow-400">
        🍃 Popular Tea: {tea}
      </p>
    </div>
  );
}