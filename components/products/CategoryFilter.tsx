interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`rounded-full px-6 py-3 transition ${
            selectedCategory === category
              ? "bg-yellow-500 text-black font-semibold"
              : "bg-[#141414] text-white hover:bg-yellow-500 hover:text-black"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}