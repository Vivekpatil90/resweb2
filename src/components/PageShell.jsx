import { motion } from "framer-motion";

export function PageShell({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen"
    >
      {children}
    </motion.main>
  );
}

export function PageHeader({ kicker, title, subtitle }) {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-12 pb-12 text-center">
      {kicker && <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">{kicker}</div>}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-7xl font-display text-balance"
      >
        {title}
      </motion.h1>
      {subtitle && <p className="mt-5 text-muted-foreground max-w-xl mx-auto text-balance">{subtitle}</p>}
    </div>
  );
}
