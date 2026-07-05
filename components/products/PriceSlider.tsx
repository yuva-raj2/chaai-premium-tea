interface PriceSliderProps {
  maxPrice: number;
  setMaxPrice: (price: number) => void;
}

export default function PriceSlider({
  maxPrice,
  setMaxPrice,
}: PriceSliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">
          Maximum Price
        </h3>

        <span className="rounded-full bg-yellow-500 px-4 py-1 text-black font-bold">
          ₹{maxPrice}
        </span>
      </div>

      <input
        type="range"
        min={300}
        max={1000}
        step={50}
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        className="w-full accent-yellow-500"
      />

      <div className="flex justify-between text-sm text-gray-400">
        <span>₹300</span>
        <span>₹1000</span>
      </div>
    </div>
  );
}