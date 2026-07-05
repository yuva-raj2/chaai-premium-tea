import ProductCard from "./ProductCard";
import { products } from "./products";

export default function FeaturedTea() {
  return (
    <section className="bg-[#08110C] py-28">

      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-6 text-center text-5xl font-bold">
          Premium Tea Collection
        </h2>

        <p className="mx-auto mb-20 max-w-3xl text-center text-gray-400">
          Discover handcrafted premium teas sourced directly from
          the mist-covered tea gardens of Valparai.
        </p>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}