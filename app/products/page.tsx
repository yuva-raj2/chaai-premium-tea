import ProductGrid from "@/components/products/ProductGrid";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#08110C] pt-32 pb-20">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mb-16 text-center">

          <p className="mb-4 uppercase tracking-[8px] text-yellow-400">
            Premium Collection
          </p>

          <h1 className="text-5xl font-bold text-white md:text-6xl">
            Premium Tea Collection
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            Explore handcrafted premium teas sourced directly from the
            mist-covered plantations of Valparai.
          </p>

        </div>

        <ProductGrid />

      </div>

    </main>
  );
}