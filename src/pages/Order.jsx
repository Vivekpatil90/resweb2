import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useCart } from "../lib/cart-context.jsx";
import { menu } from "../lib/menu-data.js";
import { PageShell, PageHeader } from "../components/PageShell.jsx";
import SuccessModal from "../components/SuccessModal.jsx";
import { Plus, Minus, Trash2 } from "lucide-react";

export default function Order() {
  const { items, add, remove, clear, total } = useCart();
  const [address, setAddress] = useState("");
  const [open, setOpen] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!items.length) return;
    setOpen(true);
    clear();
    setAddress("");
  };

  const popular = menu.slice(0, 6);

  return (
    <PageShell>
      <PageHeader kicker="Order Online" title="Maison Noir, at home" subtitle="Delivery within 5km · Ready in 35 min" />
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_400px] gap-10">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-gold mb-4">Popular tonight</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {popular.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex justify-between gap-4 p-5 bg-card border rounded-lg hover:border-gold transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex-1">
                  <h4 className="font-display text-lg">{m.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.description}</p>
                  <div className="text-gold mt-2 text-sm">${m.price}</div>
                </div>
                <button onClick={() => add(m)} className="self-end h-9 w-9 rounded-full bg-gradient-warm flex items-center justify-center shadow-glow">
                  <Plus className="h-4 w-4" style={{ color: "var(--primary-foreground)" }} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="bg-card border rounded-xl p-6 h-fit lg:sticky lg:top-24" style={{ borderColor: "var(--border)" }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-display text-xl">Your Cart</h3>
            {items.length > 0 && (
              <button type="button" onClick={clear} className="text-xs text-muted-foreground hover:text-red-400 flex items-center gap-1">
                <Trash2 className="h-3 w-3" /> Clear
              </button>
            )}
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto">
            <AnimatePresence>
              {items.length === 0 && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-muted-foreground py-8 text-center">
                  Your cart is empty.
                </motion.p>
              )}
              {items.map((i) => (
                <motion.div
                  key={i.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex justify-between items-center gap-3 text-sm"
                >
                  <div className="flex-1">
                    <div>{i.name}</div>
                    <div className="text-xs text-muted-foreground">${i.price} × {i.qty}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => remove(i.id)} className="h-7 w-7 rounded-full border hover:border-gold flex items-center justify-center" style={{ borderColor: "var(--border)" }}><Minus className="h-3 w-3" /></button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <button type="button" onClick={() => add(i)} className="h-7 w-7 rounded-full border hover:border-gold flex items-center justify-center" style={{ borderColor: "var(--border)" }}><Plus className="h-3 w-3" /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {items.length > 0 && (
            <>
              <div className="border-t mt-4 pt-4 flex justify-between text-lg" style={{ borderColor: "var(--border)" }}>
                <span>Total</span>
                <span className="text-gold font-display">${total.toFixed(2)}</span>
              </div>
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Delivery address"
                className="mt-4 w-full bg-input border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-gold"
                style={{ borderColor: "var(--border)" }}
              />
              <motion.button
                whileTap={{ scale: 0.97 }}
                className="mt-3 w-full py-3 bg-gradient-warm rounded-full text-sm tracking-widest uppercase font-medium shadow-glow"
                style={{ color: "var(--primary-foreground)" }}
              >
                Place Order
              </motion.button>
            </>
          )}
        </form>
      </div>
      <SuccessModal open={open} onClose={() => setOpen(false)} title="Order Placed" message="Your order is on its way. Estimated delivery 35 min." />
    </PageShell>
  );
}
