"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-5xl font-bold text-red-600">Something went wrong</h1>

      <p className="text-lg text-gray-600">An unexpected error occurred.</p>

      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-blue-500 text-white rounded-lg"
      >
        Try again
      </button>
    </div>
  );
}
