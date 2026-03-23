"use server";

import { redirect } from "next/navigation";

export default async function OrdersPage() {
  const handleGetOrder = async (formData: FormData) => {
    "use server";

    const phoneNumber = formData.get("telephone");

    const response = await fetch(
      `http://localhost:3500/api/orders/${phoneNumber}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) return;

    redirect(`/orders/${phoneNumber}`);
  };

  return (
    <div className="min-h-screen px-6 py-10 flex justify-center">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <h1 className="text-4xl font-semibold text-white">
            Find Your Orders
          </h1>
          <p className="text-zinc-400">
            Enter the telephone number used during checkout to view your past
            orders.
          </p>

          <form action={handleGetOrder} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="telephone" className="text-sm text-zinc-400">
                Telephone Number
              </label>
              <input
                id="telephone"
                name="telephone"
                type="text"
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Phone"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow"
            >
              Search Orders
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
