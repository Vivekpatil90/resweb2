import { createContext, useContext, useState } from "react";

const Ctx = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = (item) =>
    setItems((p) => {
      const found = p.find((i) => i.id === item.id);
      if (found) return p.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...p, { ...item, qty: 1 }];
    });
  const remove = (id) =>
    setItems((p) =>
      p.flatMap((i) => (i.id === id ? (i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : []) : [i]))
    );
  const clear = () => setItems([]);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  return <Ctx.Provider value={{ items, add, remove, clear, total, count }}>{children}</Ctx.Provider>;
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("CartProvider missing");
  return c;
};
