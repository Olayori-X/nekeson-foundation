export function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-5xl sm:text-6xl font-bold text-primary mb-3">{number}</div>
      <div className="text-lg text-foreground font-medium">{label}</div>
    </div>
  )
}
