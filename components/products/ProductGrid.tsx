"use client";

import { useMemo, useState } from "react";

import ProductCard from "./ProductCard";
import ProductSearch from "./ProductSearch";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";
import PriceSlider from "./PriceSlider";
import EmptyState from "./EmptyState";
import { products } from "@/lib/products";

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [maxPrice,setMaxPrice]=useState(1000);
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
  let filtered = [...products];

  if (selectedCategory !== "All") {
    filtered = filtered.filter(
      (item) => item.category === selectedCategory
    );
  }

  if (search) {
    filtered = filtered.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  filtered = filtered.filter(
    (item) => item.price <= maxPrice
  );

  switch (sort) {
    case "low":
      filtered.sort((a, b) => a.price - b.price);
      break;

    case "high":
      filtered.sort((a, b) => b.price - a.price);
      break;

    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return filtered;
}, [search, selectedCategory, maxPrice, sort]);
return (
  <section className="mt-16">

    {/* Search & Sort */}
    <div className="grid gap-6 lg:grid-cols-3">

      <div className="lg:col-span-2">
        <ProductSearch
          search={search}
          setSearch={setSearch}
        />
      </div>

      <SortDropdown
        sort={sort}
        setSort={setSort}
      />

    </div>

    {/* Category Filter */}
    <div className="mt-8">
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
    </div>

    {/* Price Slider */}
    <div className="mt-8 rounded-3xl bg-[#141414] p-6">
      <PriceSlider
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />
    </div>

    {/* Product Count */}
    <div className="mt-8 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center">

      <h2 className="text-xl font-semibold text-white">
        Showing
        <span className="mx-2 text-yellow-400">
          {filteredProducts.length}
        </span>
        Products
      </h2>

      <span className="rounded-full border border-yellow-500 bg-yellow-500/10 px-5 py-2 text-sm font-semibold text-yellow-400">
        {selectedCategory}
      </span>

    </div>

    {/* Products */}
    {filteredProducts.length === 0 ? (
      <EmptyState />
    ) : (
      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
          />
        ))}
      </div>
    )}

  </section>
);
}