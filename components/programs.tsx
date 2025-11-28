const programs = [
  {
    category: "Farming",
    items: ["Fish Training", "Poultry Farming", "Crop Farming"],
    emoji: "🌾",
  },
  {
    category: "Vocational Skills",
    items: ["Tailoring", "Cosmetics Making", "Bathing Services"],
    emoji: "🧵",
  },
  {
    category: "Education",
    items: ["Primary Support", "Secondary Education", "Vocational Training"],
    emoji: "📚",
  },
  {
    category: "Health & Housing",
    items: ["Health Insurance", "Home Building", "Home Renovation"],
    emoji: "🏠",
  },
]

export function Programs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Programs</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diverse initiatives designed to address the unique needs of each community we serve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-8">
              <div className="text-5xl mb-4">{program.emoji}</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{program.category}</h3>
              <ul className="space-y-2">
                {program.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="text-muted-foreground flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
