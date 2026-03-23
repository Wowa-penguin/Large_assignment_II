"use server";

import Link from "next/link";

export default async function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-5 items-center text-center max-w-md w-full">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-white">
            Order Successful 🎉
          </h1>
          <p className="text-zinc-400 text-sm">
            Thank you for your purchase! Your order has been received and is
            being processed.
          </p>
        </div>

        <Link href="/" className="w-full">
          <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
