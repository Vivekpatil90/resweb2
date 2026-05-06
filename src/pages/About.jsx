import { motion } from "framer-motion";
import chef from "@/assets/chef.jpg";
import { PageShell, PageHeader } from "../components/PageShell.jsx";

export default function About() {
  return (
    <PageShell>
      <PageHeader kicker="Our Story" title="A house of quiet flavour" />
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="aspect-[4/5] overflow-hidden rounded-lg">
          <img src={chef} alt="Chef" loading="lazy" className="h-full w-full object-cover" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
          <div className="text-xs uppercase tracking-[0.3em] text-gold">Chef · Léa Moreau</div>
          <h2 className="text-4xl font-display">From Provence to Paris.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded in 2008 in a former bookshop in the 2nd arrondissement, Maison Noir began as a quiet experiment in seasonal cooking. Eighteen years later, the room is the same — twelve tables, candlelight, an open kitchen — but the menu changes weekly with what arrives at the back door at dawn.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We work with thirty regional growers, fishmongers and vintners. Nothing leaves the kitchen that the chef wouldn't serve to her own table.
          </p>
          <div className="grid grid-cols-3 gap-6 pt-6 border-t" style={{ borderColor: "var(--border)" }}>
            <Stat n="18" label="Years" />
            <Stat n="2★" label="Michelin" />
            <Stat n="30+" label="Local Growers" />
          </div>
        </motion.div>
      </div>
    </PageShell>
  );
}

function Stat({ n, label }) {
  return (
    <div>
      <div className="text-3xl font-display text-gold">{n}</div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
