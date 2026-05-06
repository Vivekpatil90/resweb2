import { motion } from "framer-motion";
import { useState } from "react";
import { PageShell, PageHeader } from "../components/PageShell.jsx";
import SuccessModal from "../components/SuccessModal.jsx";

export default function Reservations() {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "19:00", guests: 2, requests: "" });
  const [open, setOpen] = useState(false);

  return (
    <PageShell>
      <PageHeader kicker="Reservations" title="Reserve your table" subtitle="Tuesday through Saturday, 18:00 – 23:00. Confirmation within an hour." />
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={(e) => { e.preventDefault(); setOpen(true); }}
        className="max-w-2xl mx-auto px-6 grid sm:grid-cols-2 gap-5"
      >
        <Field label="Full Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Field label="Email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
        <Field label="Date" type="date" required value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
        <Field label="Time" type="time" required value={form.time} onChange={(v) => setForm({ ...form, time: v })} />
        <div className="sm:col-span-2">
          <Label>Guests</Label>
          <div className="flex gap-2 flex-wrap">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setForm({ ...form, guests: n })}
                className={`h-11 w-11 rounded-full text-sm transition-all ${form.guests === n ? "bg-gradient-warm shadow-glow" : "border hover:border-gold"}`}
                style={form.guests === n ? { color: "var(--primary-foreground)" } : { borderColor: "var(--border)" }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label>Special Requests</Label>
          <textarea
            value={form.requests}
            onChange={(e) => setForm({ ...form, requests: e.target.value })}
            rows={3}
            className="w-full bg-input border rounded-md px-4 py-3 focus:outline-none focus:border-gold transition"
            style={{ borderColor: "var(--border)" }}
            placeholder="Allergies, occasion, seating preference..."
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="sm:col-span-2 mt-2 py-4 bg-gradient-warm rounded-full font-medium tracking-widest uppercase text-sm shadow-glow"
          style={{ color: "var(--primary-foreground)" }}
        >
          Confirm Reservation
        </motion.button>
      </motion.form>
      <SuccessModal
        open={open}
        onClose={() => setOpen(false)}
        title="Table Reserved"
        message={`Thank you, ${form.name || "guest"}. We'll see you on ${form.date} at ${form.time}.`}
      />
    </PageShell>
  );
}

function Label({ children }) {
  return <label className="block text-xs uppercase tracking-widest text-gold mb-2">{children}</label>;
}
function Field({ label, value, onChange, type = "text", required }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-input border rounded-md px-4 py-3 focus:outline-none focus:border-gold transition"
        style={{ borderColor: "var(--border)" }}
      />
    </div>
  );
}
