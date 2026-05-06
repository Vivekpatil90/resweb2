import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-8xl font-display text-gold">404</h1>
        <p className="mt-4 text-muted-foreground">This page slipped away from our menu.</p>
        <Link to="/" className="inline-block mt-6 px-6 py-3 bg-gradient-warm rounded-full" style={{ color: "var(--primary-foreground)" }}>Return Home</Link>
      </div>
    </div>
  );
}
