export default function Stars({ value = 0, className = "" }) {
  const full = Math.round(value);
  return (
    <span className={`font-mono text-xs tracking-tight ${className}`} title={`${value} / 5`}>
      {"★".repeat(full)}
      <span className="opacity-25">{"★".repeat(5 - full)}</span>
      <span className="ml-1 opacity-60">{value?.toFixed?.(1) ?? value}</span>
    </span>
  );
}
