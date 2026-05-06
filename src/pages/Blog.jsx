import { motion } from "framer-motion";
import { PageShell, PageHeader } from "../components/PageShell.jsx";

const posts = [
  { title: "The Spring Asparagus Ritual", date: "Apr 28, 2026", excerpt: "Why we wait all year for three short weeks of green.", tag: "Seasonal" },
  { title: "Inside Léa's Pantry", date: "Apr 12, 2026", excerpt: "A walk through the cold room with the chef.", tag: "Chef's Notes" },
  { title: "Pairing Barolo with Truffle", date: "Mar 30, 2026", excerpt: "Notes on our 2019 vintage and why it sings with our pasta.", tag: "Wine" },
  { title: "Recipe: 5-Minute Brown Butter", date: "Mar 18, 2026", excerpt: "The most important sauce you don't know yet.", tag: "Recipe" },
];

export default function Blog() {
  return (
    <PageShell>
      <PageHeader kicker="Journal" title="Stories from the kitchen" />
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        {posts.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 6 }}
            className="border-b pb-6 cursor-pointer group"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex items-center gap-3 text-xs uppercase tracking-widest mb-3">
              <span className="text-gold">{p.tag}</span>
              <span className="text-muted-foreground">{p.date}</span>
            </div>
            <h2 className="text-3xl font-display group-hover:text-gold transition-colors">{p.title}</h2>
            <p className="text-muted-foreground mt-2">{p.excerpt}</p>
          </motion.article>
        ))}
      </div>
    </PageShell>
  );
}
