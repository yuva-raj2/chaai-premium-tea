export default function EstateStats() {
  const stats = [
    { value: "120+", label: "Acres" },
    { value: "60+", label: "Years" },
    { value: "100%", label: "Organic" },
    { value: "40+", label: "Countries Exported" },
  ];

  return (
    <div className="mt-20 grid gap-8 md:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl bg-[#141414] p-8 text-center"
        >
          <h3 className="text-5xl font-bold text-yellow-400">
            {item.value}
          </h3>

          <p className="mt-4 text-gray-400">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}