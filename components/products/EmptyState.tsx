export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">

      <div className="text-7xl">
        🍃
      </div>

      <h2 className="mt-6 text-3xl font-bold text-white">
        No Tea Found
      </h2>

      <p className="mt-3 text-center text-gray-400 max-w-md">
        We couldn't find any tea matching your search or filters.
        Try selecting another category or adjusting the price range.
      </p>

    </div>
  );
}