import { motion } from "framer-motion";
import { useState } from "react";
import { menu } from "../lib/menu-data.js";
import { useCart } from "../lib/cart-context.jsx";
import { PageShell, PageHeader } from "../components/PageShell.jsx";
import { Plus, Leaf } from "lucide-react";

const cats = ["Starters", "Main Course", "Desserts", "Beverages"];

export default function Menu() {
  const [active, setActive] = useState("Starters");
  const { add } = useCart();
  const items = menu.filter((m) => m.category === active);

  return (
    <PageShell>
      <PageHeader kicker="The Menu" title="Curated with intent" subtitle="Sourced daily. Crafted in-house. Designed to be shared." />
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm tracking-wide transition-all ${
                active === c ? "bg-gradient-warm shadow-glow" : "border text-muted-foreground hover:text-foreground"
              }`}
              style={active === c ? { color: "var(--primary-foreground)" } : { borderColor: "var(--border)" }}
            >
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex gap-4 pb-6 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex-1">
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="text-xl font-display">{item.name}</h3>
                  {item.veg && <Leaf className="h-3.5 w-3.5 text-gold" />}
                  <div className="flex-1 border-b border-dotted mb-1" style={{ borderColor: "var(--border)" }} />
                  <span className="text-gold font-medium">${item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              <button
                onClick={() => add(item)}
                className="self-start mt-1 h-9 w-9 rounded-full border flex items-center justify-center hover:bg-gradient-warm hover:border-transparent transition-all"
                style={{ borderColor: "var(--border)" }}
                aria-label={`Add ${item.name}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </PageShell>
  );
}
