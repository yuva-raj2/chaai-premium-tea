interface TeaPreviewProps {
  tea: string;
  strength: string;
  flavors: string[];
}

export default function TeaPreview({
  tea,
  strength,
  flavors,
}: TeaPreviewProps) {
  const calculatePrice = () => {
    switch (tea) {
      case "Royal Orthodox Tea":
        return 799;

      case "Premium Green Tea":
        return 649;

      case "Masala Chai":
        return 499;

      default:
        return 599;
    }
  };

  const price = calculatePrice() + flavors.length * 50;

  return (
    <div className="sticky top-24 h-fit rounded-3xl bg-[#141414] p-8 shadow-xl">

      <p className="mb-3 uppercase tracking-[8px] text-yellow-400">
        Live Preview
      </p>

      <h2 className="mb-8 text-4xl font-bold">
        Your Signature Blend
      </h2>

      <div className="space-y-6">

        {/* Tea */}

        <div className="rounded-2xl bg-[#1B1B1B] p-5">

          <p className="text-sm text-gray-400">
            Tea Base
          </p>

          <h3 className="mt-2 text-xl font-semibold">
            {tea}
          </h3>

        </div>

        {/* Strength */}

        <div className="rounded-2xl bg-[#1B1B1B] p-5">

          <p className="text-sm text-gray-400">
            Strength
          </p>

          <h3 className="mt-2 text-xl font-semibold">
            {strength}
          </h3>

        </div>

        {/* Flavors */}

        <div className="rounded-2xl bg-[#1B1B1B] p-5">

          <p className="text-sm text-gray-400 mb-4">
            Selected Flavors
          </p>

          {flavors.length === 0 ? (
            <p className="text-gray-500">
              No flavors selected
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {flavors.map((flavor) => (
                <span
                  key={flavor}
                  className="rounded-full bg-yellow-500 px-4 py-2 text-sm font-semibold text-black"
                >
                  {flavor}
                </span>
              ))}
            </div>
          )}

        </div>

        {/* Price */}

        <div className="rounded-2xl bg-[#1B1B1B] p-5">

          <p className="text-sm text-gray-400">
            Estimated Price
          </p>

          <h2 className="mt-2 text-4xl font-bold text-yellow-400">
            ₹{price}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            + ₹50 for each additional flavor
          </p>

        </div>

        {/* Button */}

        <button className="w-full rounded-2xl bg-yellow-500 py-5 text-lg font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-400">
          🍵 Craft My Tea
        </button>

      </div>

    </div>
  );
}