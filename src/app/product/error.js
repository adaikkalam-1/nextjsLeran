"use client";

export default function Error({ error, reset }) {
  return (
    <div className="p-4 text-center h-[calc(100vh-140px)] flex flex-col items-center justify-center">
      <h2 className="text-red-500 text-xl">{error.message} 😢</h2>

      <button
        onClick={() => reset()}
        className="mt-4 px-4 py-2 bg-black text-white"
      >
        Try Again
      </button>
    </div>
  );
}
