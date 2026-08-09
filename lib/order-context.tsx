"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { Order } from "./types";

interface OrderContextValue {
  lastOrder: Order | null;
  setLastOrder: (order: Order) => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  return <OrderContext.Provider value={{ lastOrder, setLastOrder }}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder يجب أن يُستخدم داخل OrderProvider");
  return ctx;
}
