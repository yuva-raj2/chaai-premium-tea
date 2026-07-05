import ProductGrid from "@/components/products/ProductGrid";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#08110C] pt-32">

      <div className="mx-auto max-w-7xl px-8">

        <h1 className="text-center text-6xl font-bold text-white">
          Premium Tea Collection
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-center text-gray-400">
          Explore handcrafted teas sourced directly from the mist-covered
          plantations of Valparai.
        </p>

        <ProductGrid />

      </div>

    </main>
  );
}