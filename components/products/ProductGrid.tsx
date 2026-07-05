"use client";

import { useMemo, useState } from "react";

import ProductCard from "./ProductCard";
import ProductSearch from "./ProductSearch";
import CategoryFilter from "./CategoryFilter";
import SortDropdown from "./SortDropdown";

import { products } from "@/lib/products";

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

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
  }, [search, selectedCategory, sort]);

  return (
    <section className="mt-16">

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

      <div className="mt-8">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
          />
        ))}

      </div>

    </section>
  );
}