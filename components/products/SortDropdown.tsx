interface SortDropdownProps {
  sort: string;
  setSort: (value: string) => void;
}

export default function SortDropdown({
  sort,
  setSort,
}: SortDropdownProps) {
  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="rounded-xl border border-gray-700 bg-[#141414] px-5 py-4 text-white outline-none"
    >
      <option value="default">Default</option>
      <option value="low">Price : Low to High</option>
      <option value="high">Price : High to Low</option>
      <option value="name">Name : A-Z</option>
    </select>
  );
}