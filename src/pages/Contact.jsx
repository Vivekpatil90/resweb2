import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { PageShell, PageHeader } from "../components/PageShell.jsx";
import SuccessModal from "../components/SuccessModal.jsx";

export default function Contact() {
  const [open, setOpen] = useState(false);
  return (
    <PageShell>
      <PageHeader kicker="Contact" title="Say hello" />
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div className="space-y-6">
          {[
            { Icon: MapPin, title: "Address", body: "12 Rue de la Lune\nParis, 75002, France" },
            { Icon: Phone, title: "Phone", body: "+33 1 42 00 00 00" },
            { Icon: Mail, title: "Email", body: "hello@maisonnoir.fr" },
            { Icon: Clock, title: "Hours", body: "Tue–Sat · 18:00 – 23:00\nClosed Sun & Mon\nValet parking available" },
          ].map(({ Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <div className="h-11 w-11 rounded-full bg-gradient-warm flex items-center justify-center shrink-0 shadow-glow">
                <Icon className="h-5 w-5" style={{ color: "var(--primary-foreground)" }} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-gold mb-1">{title}</div>
                <p className="whitespace-pre-line">{body}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); setOpen(true); }}
          className="space-y-4 bg-card border rounded-xl p-8"
          style={{ borderColor: "var(--border)" }}
        >
          <input required placeholder="Your name" className="w-full bg-input border rounded-md px-4 py-3 focus:outline-none focus:border-gold" style={{ borderColor: "var(--border)" }} />
          <input required type="email" placeholder="Your email" className="w-full bg-input border rounded-md px-4 py-3 focus:outline-none focus:border-gold" style={{ borderColor: "var(--border)" }} />
          <textarea required rows={5} placeholder="Message" className="w-full bg-input border rounded-md px-4 py-3 focus:outline-none focus:border-gold" style={{ borderColor: "var(--border)" }} />
          <button className="w-full py-3 bg-gradient-warm rounded-full font-medium tracking-widest uppercase text-sm shadow-glow" style={{ color: "var(--primary-foreground)" }}>Send Message</button>
        </motion.form>
      </div>
      <SuccessModal open={open} onClose={() => setOpen(false)} title="Message Sent" message="We'll be in touch shortly." />
    </PageShell>
  );
}
