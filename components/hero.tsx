import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="about"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary/95 to-primary/90"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-primary-foreground space-y-6">
            <h2 className="text-5xl sm:text-6xl font-bold leading-tight text-balance">
              Transforming Lives Through Compassion
            </h2>
            <p className="text-lg text-primary-foreground/90 leading-relaxed">
              Nekeson Foundation is dedicated to empowering widows and less privileged communities with education,
              healthcare, housing, and valuable skills for sustainable living.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg">
                Donate Now
              </Button>
              <Button
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 font-semibold px-8 py-6 text-lg bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative h-96 bg-white/10 rounded-xl backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20">
            <div className="text-center space-y-4">
              <div className="text-7xl">🤝</div>
              <p className="text-primary-foreground text-lg">Community & Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
