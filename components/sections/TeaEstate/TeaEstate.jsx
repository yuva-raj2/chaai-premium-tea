import EstateCard from "./components/EstateCard";
import EstateStats from "./components/EstateStats";

export default function TeaEstate() {
  return (
    <section className="bg-[#08130F] py-28">

      <div className="mx-auto max-w-7xl px-8">

        <h2 className="mb-6 text-center text-5xl font-bold">
          Explore Our Estate
        </h2>

        <p className="mx-auto mb-20 max-w-3xl text-center text-gray-400">
          Journey through the mist-covered tea plantations,
          discover our heritage, and experience the birthplace
          of premium Valparai tea.
        </p>

        <div className="grid gap-10 lg:grid-cols-2">

          <EstateCard
            title="Tea Plantation"
            description="Walk through endless green landscapes where every tea leaf is carefully cultivated."
            image="/images/estate/estate1.png"
          />

          <EstateCard
            title="Tea Factory"
            description="Witness traditional craftsmanship combined with modern processing techniques."
            image="/images/estate/estate2.png"
          />

        </div>

        <EstateStats />

      </div>

    </section>
  );
}