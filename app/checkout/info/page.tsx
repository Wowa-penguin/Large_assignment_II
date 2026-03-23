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
    <div>
      {deliveryOption === DeliveryOptions.Delivered ? (
        <div>
          <form onSubmit={handleFormSubmit}>
            <div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="address">Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="city">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="telephone">Telephone</label>
              <input
                type="text"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="postal">Postal</label>
              <input
                type="text"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
              />
            </div>

            <button type="submit">Submit</button>
          </form>
        </div>
      ) : DeliveryOptions.Pickup ? (
        <div>
          <form onSubmit={handleFormSubmit}>
            <div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="telephone">Telephone</label>
              <input
                type="text"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
              />
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      ) : (
        <div>Error</div>
      )}
    </div>
  );
}

/*
If he decides to have it delivered, the next page (/checkout/info) will ask to
input the following information: name, address, city, telephone and postal
code


5. If he decides to arrange a store-pickup, the next page (/checkout/info) will
ask to input only the name and telephone
*/
