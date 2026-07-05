interface TeaSelectorProps {
  tea: string;
  setTea: React.Dispatch<React.SetStateAction<string>>;
}

const teaOptions = [
  "Royal Orthodox Tea",
  "Premium Green Tea",
  "Masala Chai",
];

export default function TeaSelector({
  tea,
  setTea,
}: TeaSelectorProps) {
  return (
    <div className="mb-10 rounded-3xl bg-[#141414] p-8 shadow-lg">
      <h3 className="mb-6 text-2xl font-bold text-white">
        🍃 Choose Your Tea Base
      </h3>

      <div className="space-y-4">
        {teaOptions.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all duration-300 ${
              tea === option
                ? "border-yellow-400 bg-yellow-500/10"
                : "border-gray-700 hover:border-yellow-400"
            }`}
          >
            <div className="flex items-center gap-4">
              <input
                type="radio"
                name="tea"
                value={option}
                checked={tea === option}
                onChange={() => setTea(option)}
                className="h-5 w-5 accent-yellow-400"
              />

              <span className="text-lg text-white">
                {option}
              </span>
            </div>

            {tea === option && (
              <span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-semibold text-black">
                Selected
              </span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
}