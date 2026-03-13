"use client";

import { useEffect } from "react";

export default function CartPage() {
  useEffect(() => {
    const cookies = document.cookie;
    console.log(cookies);
  }, []);
  return (
    <div>
      <h1 className="text-3xl font-bold">Cart</h1>
    </div>
  );
}
