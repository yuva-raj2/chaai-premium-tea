interface ProductSearchProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function ProductSearch({
  search,
  setSearch,
}: ProductSearchProps) {
  return (
    <input
      type="text"
      placeholder="🔍 Search Tea..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-xl border border-gray-700 bg-[#141414] p-4 text-white outline-none focus:border-yellow-400"
    />
  );
}