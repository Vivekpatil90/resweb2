import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../lib/cart-context.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reservations", label: "Reserve" },
  { to: "/order", label: "Order" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-background/70 border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl tracking-[0.25em] text-gold font-display">
          MAISON<span style={{ color: "var(--foreground)" }}>·</span>NOIR
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `transition-colors uppercase tracking-wider text-xs ${isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"}`
              }
              style={{ color: undefined }}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/order" className="relative p-2 hover:text-gold transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full text-[10px] flex items-center justify-center"
                style={{ background: "var(--accent)", color: "var(--accent-foreground)" }}
              >
                {count}
              </motion.span>
            )}
          </Link>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <motion.nav
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          className="lg:hidden border-t overflow-hidden"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `py-2 px-3 ${isActive ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </motion.nav>
      )}
    </motion.header>
  );
}
