// Mapea el "color" guardado en BD a clases Tailwind para fondos, texto y bordes.
export const PASTELS = ["crimson", "sage", "sky", "peach", "lilac", "butter", "ink"];

export const PASTEL_LABELS = {
  crimson: "Carmesí",
  sage: "Salvia",
  sky: "Cielo",
  peach: "Durazno",
  lilac: "Lila",
  butter: "Mantequilla",
  ink: "Tinta",
};

const MAP = {
  crimson: { bg: "bg-crimson/15", text: "text-crimson-dark", border: "border-crimson", solid: "bg-crimson", dot: "bg-crimson" },
  sage: { bg: "bg-sage/40", text: "text-sage-dark", border: "border-sage-dark", solid: "bg-sage", dot: "bg-sage-dark" },
  sky: { bg: "bg-sky/40", text: "text-sky-dark", border: "border-sky-dark", solid: "bg-sky", dot: "bg-sky-dark" },
  peach: { bg: "bg-peach/40", text: "text-peach-dark", border: "border-peach-dark", solid: "bg-peach", dot: "bg-peach-dark" },
  lilac: { bg: "bg-lilac/40", text: "text-lilac-dark", border: "border-lilac-dark", solid: "bg-lilac", dot: "bg-lilac-dark" },
  butter: { bg: "bg-butter/40", text: "text-butter-dark", border: "border-butter-dark", solid: "bg-butter", dot: "bg-butter-dark" },
  ink: { bg: "bg-ink/10", text: "text-ink", border: "border-ink", solid: "bg-ink", dot: "bg-ink" },
};

export const colorFor = (key) => MAP[key] || MAP.sage;
