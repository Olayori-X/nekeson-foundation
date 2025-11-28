import { Heart, GraduationCap, Home, Briefcase } from "lucide-react"

const services = [
  {
    icon: GraduationCap,
    title: "Education Insurance",
    description: "Providing education support to widows and less privileged children for a brighter future.",
  },
  {
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive health coverage for widows, their children, and vulnerable families.",
  },
  {
    icon: Home,
    title: "Housing Support",
    description: "Building and renovating homes to provide safe, dignified living spaces.",
  },
  {
    icon: Briefcase,
    title: "Skill Acquisition",
    description: "Training in farming, tailoring, and other vocations for economic independence.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We provide comprehensive support through multiple programs designed to uplift and empower our communities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <div key={idx} className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition group">
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition mb-4">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
