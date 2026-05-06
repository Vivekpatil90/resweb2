import { motion } from "framer-motion";
import hero from "@/assets/hero.jpg";
import dish1 from "@/assets/dish1.jpg";
import dish2 from "@/assets/dish2.jpg";
import dish3 from "@/assets/dish3.jpg";
import chef from "@/assets/chef.jpg";
import { PageShell, PageHeader } from "../components/PageShell.jsx";

const imgs = [hero, dish1, dish2, chef, dish3, hero, dish2, dish1];

export default function Gallery() {
  return (
    <PageShell>
      <PageHeader kicker="Gallery" title="Moments at the table" />
      <div className="max-w-7xl mx-auto px-6 columns-2 md:columns-3 gap-4 space-y-4">
        {imgs.map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 6) * 0.08 }}
            className="break-inside-avoid overflow-hidden rounded-lg group"
          >
            <img src={src} alt="" loading="lazy" className="w-full group-hover:scale-105 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
