import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import hero from "@/assets/hero.jpg";
import dish1 from "@/assets/dish1.jpg";
import dish2 from "@/assets/dish2.jpg";
import dish3 from "@/assets/dish3.jpg";

export default function Home() {
  return (
    <main>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.img
          src={hero}
          alt="Restaurant ambiance"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.3), var(--background))" }} />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-xs uppercase tracking-[0.4em] text-gold mb-6">
            Est. 2008 · Paris
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.95] text-balance">
            A taste of <span className="shimmer-text italic">elegance</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-8 text-lg text-muted-foreground max-w-xl mx-auto">
            Seasonal tasting menus crafted by Chef Léa Moreau. An intimate room. Candlelight that lingers.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }} className="mt-10 flex gap-4 justify-center flex-wrap">
            <Link to="/reservations" className="px-8 py-4 bg-gradient-warm rounded-full font-medium tracking-wide shadow-glow hover:scale-105 transition-transform" style={{ color: "var(--primary-foreground)" }}>
              Reserve a Table
            </Link>
            <Link to="/order" className="px-8 py-4 border rounded-full font-medium tracking-wide hover:bg-card transition-colors" style={{ borderColor: "var(--border)" }}>
              Order Online
            </Link>
          </motion.div>
        </div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-xs uppercase tracking-widest text-muted-foreground">
          Scroll
        </motion.div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Tonight's Selection</div>
          <h2 className="text-5xl md:text-6xl font-display">Featured Dishes</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { img: dish1, name: "Truffle Tagliatelle", desc: "Black truffle, brown butter, parmigiano" },
            { img: dish2, name: "Aged Ribeye", desc: "Bordelaise, smoked bone marrow" },
            { img: dish3, name: "Molten Chocolate", desc: "Valrhona, gold leaf, vanilla bean" },
          ].map((d, i) => (
            <motion.div key={d.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg aspect-[4/5] mb-5">
                <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }} />
              </div>
              <h3 className="text-2xl font-display">{d.name}</h3>
              <p className="text-muted-foreground text-sm mt-2">{d.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/menu" className="text-gold hover:underline tracking-widest text-sm uppercase">View Full Menu →</Link>
        </div>
      </section>

      <section className="py-32 px-6 max-w-3xl mx-auto text-center">
        <motion.blockquote initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-display italic text-balance leading-relaxed">
          "An experience that lingers long after the last bite."
        </motion.blockquote>
        <div className="mt-6 text-xs uppercase tracking-[0.3em] text-gold">— Le Figaro</div>
      </section>
    </main>
  );
}
