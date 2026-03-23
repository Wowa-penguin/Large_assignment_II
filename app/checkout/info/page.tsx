"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";

import { CheckoutContext } from "../layout";
import { DeliveryOptions } from "@/types/dilivery";
import { UserFormData } from "@/types/user";

export default function CheckoutInfoPage() {
  const context = useContext(CheckoutContext);
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [telephone, setTelephone] = useState<string>("");
  const [postal, setPostal] = useState<string>("");

  if (!context) {
    return;
  }

  const { deliveryOption, setUserFormData } = context;

  // todo:  add check if valid
  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    let data: UserFormData;
    if (deliveryOption === DeliveryOptions.Delivered) {
      data = {
        name: name,
        address: address,
        city: city,
        telephone: telephone,
        postal: postal,
      };
    } else if (deliveryOption === DeliveryOptions.Pickup) {
      data = {
        name: name,
        telephone: telephone,
      };
    } else {
      return;
    }

    setUserFormData(data);

    router.push("/checkout/review");
  };

  return (
    <div className="p-5 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md">
      {deliveryOption === DeliveryOptions.Delivered ? (
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <p className="text-lg font-semibold text-white">Delivery Details</p>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Telephone</label>
              <input
                type="text"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Postal</label>
              <input
                type="text"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow"
          >
            Submit
          </button>
        </form>
      ) : deliveryOption === DeliveryOptions.Pickup ? (
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          <p className="text-lg font-semibold text-white">Pickup Details</p>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-zinc-400">Telephone</label>
              <input
                type="text"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
                className="px-3 py-2 rounded-md bg-zinc-700 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow"
          >
            Submit
          </button>
        </form>
      ) : (
        <div className="text-red-500">Error</div>
      )}
    </div>
  );
}
