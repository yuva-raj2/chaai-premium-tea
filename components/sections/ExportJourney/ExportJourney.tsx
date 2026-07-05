import CountryCard from "./CountryCard";
import { countries } from "./countries";

export default function ExportJourney() {
  return (
    <section className="bg-[#08120E] py-28">
      <div className="mx-auto max-w-7xl px-8">

        <div className="text-center">

          <p className="uppercase tracking-[8px] text-yellow-400">
            Global Journey
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            From Valparai To The World
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
            Our handcrafted tea reaches tea lovers across multiple countries,
            bringing the freshness of Valparai to every cup.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {countries.map((country) => (
            <CountryCard
              key={country.id}
              {...country}
            />
          ))}

        </div>

      </div>
    </section>
  );
}