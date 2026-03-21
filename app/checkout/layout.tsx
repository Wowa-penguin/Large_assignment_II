"use client";

import { createContext, useState, Dispatch, SetStateAction } from "react";

interface CheckoutContextType {
  testBool: boolean;
  setTestBool: Dispatch<SetStateAction<boolean>>;
}

export const CheckoutContext = createContext<CheckoutContextType | null>(null);

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [testBool, setTestBool] = useState<boolean>(false);
  return (
    <div>
      <CheckoutContext.Provider value={{ testBool, setTestBool }}>
        {children}
      </CheckoutContext.Provider>
    </div>
  );
}
