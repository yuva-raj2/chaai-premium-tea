export default function HeroContent() {
  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
      <p className="mb-4 tracking-[8px] text-yellow-400 uppercase">
        Welcome To
      </p>

      <h1 className="text-6xl md:text-8xl font-bold">
        VALPARAI
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-300">
        Experience the mist-covered tea estates of Valparai through an immersive journey inspired by nature, craftsmanship, and premium tea.
      </p>

      <button className="mt-10 rounded-full bg-yellow-500 px-10 py-4 font-semibold text-black transition hover:scale-105">
        Enter The Mist
      </button>
    </div>
  );
}