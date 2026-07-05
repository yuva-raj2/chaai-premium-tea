export default function XPBar() {
  return (
    <div className="glass rounded-xl p-4 w-72">

      <p className="text-sm mb-2">

        Level 1

      </p>

      <div className="h-3 bg-gray-700 rounded-full">

        <div className="h-3 w-1/4 rounded-full bg-green-400" />

      </div>

      <p className="mt-2 text-xs">

        XP 25 / 100

      </p>

    </div>
  );
}