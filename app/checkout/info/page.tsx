"use client";

import { CheckoutContext } from "../layout";
import { useContext } from "react";

export default function CheckoutInfoPage() {
  const context = useContext(CheckoutContext);

  if (!context) {
    return;
  }

  const { testBool, setTestBool } = context;

  console.log(testBool);

  return (
    <div>
      <h1>Checkout Info Page</h1>
    </div>
  );
}
