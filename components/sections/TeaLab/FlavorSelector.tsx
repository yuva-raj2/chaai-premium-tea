interface FlavorSelectorProps {
  flavors: string[];
  setFlavors: React.Dispatch<React.SetStateAction<string[]>>;
}

const flavorOptions = [
  {
    name: "Mint",
    icon: "🌿",
  },
  {
    name: "Lemon",
    icon: "🍋",
  },
  {
    name: "Jasmine",
    icon: "🌸",
  },
  {
    name: "Cardamom",
    icon: "🌱",
  },
  {
    name: "Ginger",
    icon: "🫚",
  },
  {
    name: "Honey",
    icon: "🍯",
  },
];

export default function FlavorSelector({
  flavors,
  setFlavors,
}: FlavorSelectorProps) {
  const toggleFlavor = (flavor: string) => {
    if (flavors.includes(flavor)) {
      setFlavors(flavors.filter((item) => item !== flavor));
    } else {
      setFlavors([...flavors, flavor]);
    }
  };

  return (
    <div className="rounded-3xl bg-[#141414] p-8 shadow-lg">
      <h3 className="mb-6 text-2xl font-bold text-white">
        🌿 Choose Your Flavors
      </h3>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {flavorOptions.map((flavor) => {
          const selected = flavors.includes(flavor.name);

          return (
            <button
              key={flavor.name}
              onClick={() => toggleFlavor(flavor.name)}
              className={`rounded-2xl border p-5 transition-all duration-300 ${
                selected
                  ? "border-yellow-400 bg-yellow-500/10 shadow-lg shadow-yellow-500/20"
                  : "border-gray-700 hover:border-yellow-400 hover:-translate-y-1"
              }`}
            >
              <div className="text-4xl">
                {flavor.icon}
              </div>

              <h4 className="mt-3 text-lg font-semibold text-white">
                {flavor.name}
              </h4>

              {selected && (
                <span className="mt-3 inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                  Added
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}