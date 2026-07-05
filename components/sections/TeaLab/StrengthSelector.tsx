interface StrengthSelectorProps {
  strength: string;
  setStrength: React.Dispatch<React.SetStateAction<string>>;
}

const strengthOptions = [
  {
    title: "Mild",
    description: "Smooth & Light",
    color: "bg-green-500",
  },
  {
    title: "Medium",
    description: "Balanced Flavor",
    color: "bg-yellow-500",
  },
  {
    title: "Strong",
    description: "Bold & Intense",
    color: "bg-red-500",
  },
];

export default function StrengthSelector({
  strength,
  setStrength,
}: StrengthSelectorProps) {
  return (
    <div className="mb-10 rounded-3xl bg-[#141414] p-8 shadow-lg">
      <h3 className="mb-6 text-2xl font-bold text-white">
        💪 Select Tea Strength
      </h3>

      <div className="grid gap-5 md:grid-cols-3">
        {strengthOptions.map((item) => (
          <button
            key={item.title}
            onClick={() => setStrength(item.title)}
            className={`rounded-2xl border p-6 text-left transition-all duration-300 ${
              strength === item.title
                ? "border-yellow-400 bg-yellow-500/10 shadow-lg shadow-yellow-500/20"
                : "border-gray-700 hover:border-yellow-400 hover:-translate-y-1"
            }`}
          >
            <div
              className={`mb-4 h-4 w-4 rounded-full ${item.color}`}
            />

            <h4 className="text-xl font-semibold text-white">
              {item.title}
            </h4>

            <p className="mt-2 text-sm text-gray-400">
              {item.description}
            </p>

            {strength === item.title && (
              <span className="mt-4 inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                Selected
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}