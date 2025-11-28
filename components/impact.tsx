import { Stat } from "./stat"

const stats = [
  { number: "5,000+", label: "Lives Impacted" },
  { number: "1,200+", label: "Children Educated" },
  { number: "800+", label: "Families Housed" },
  { number: "2,000+", label: "Skills Trained" },
]

export function Impact() {
  return (
    <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Impact</h2>
          <p className="text-lg text-muted-foreground">
            Measurable change through dedicated service to our communities
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <Stat key={idx} number={stat.number} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
