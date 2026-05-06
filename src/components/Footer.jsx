import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t mt-32 py-12 px-6" style={{ borderColor: "var(--border)" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-gold font-display text-lg tracking-[0.25em] mb-3">MAISON·NOIR</div>
          <p className="text-muted-foreground">Modern fine dining since 2008.</p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold mb-3">Visit</h4>
          <p className="text-muted-foreground">12 Rue de la Lune<br />Paris, 75002</p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold mb-3">Hours</h4>
          <p className="text-muted-foreground">Tue–Sat · 18:00 – 23:00<br />Closed Sun & Mon</p>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest text-gold mb-3">Contact</h4>
          <p className="text-muted-foreground">+33 1 42 00 00 00<br />hello@maisonnoir.fr</p>
          <Link to="/reservations" className="inline-block mt-3 hover:text-gold">Reserve →</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t text-xs text-muted-foreground" style={{ borderColor: "var(--border)" }}>
        © 2026 Maison Noir. All rights reserved.
      </div>
    </footer>
  );
}
