"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-8 max-w-md mx-auto text-center border border-red-300 rounded-lg mt-16 bg-red-50">
      <h2 className="text-lg font-bold text-red-700 mb-2">Terjadi Kesalahan!</h2>
      <p className="text-sm text-red-600 mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm font-medium"
      >
        Coba Lagi
      </button>
    </div>
  );
}
