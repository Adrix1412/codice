export default function StatCard({ label, value, accent = "crimson" }) {
  const accentClass = {
    crimson: "text-crimson-dark border-crimson/30",
    sage: "text-sage-dark border-sage-dark/30",
    sky: "text-sky-dark border-sky-dark/30",
    ink: "text-ink border-ink/20",
  }[accent];

  return (
    <div className={`bg-paper border rounded-card shadow-card px-5 py-4 ${accentClass}`}>
      <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">{label}</p>
      <p className="font-display font-black text-3xl mt-1">{value}</p>
    </div>
  );
}
