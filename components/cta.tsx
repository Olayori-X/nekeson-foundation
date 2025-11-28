import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-accent via-accent/95 to-accent/90">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl sm:text-5xl font-bold text-accent-foreground text-balance">
            Make a Difference Today
          </h2>
          <p className="text-xl text-accent-foreground/90 leading-relaxed">
            Your contribution, no matter the size, helps us provide education, healthcare, housing, and skills training
            to those who need it most.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
          <Button className="bg-accent-foreground hover:bg-accent-foreground/90 text-accent font-bold px-8 py-6 text-lg">
            Donate Now
          </Button>
          <Button
            variant="outline"
            className="border-2 border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 font-bold px-8 py-6 text-lg bg-transparent"
          >
            Contact Us
          </Button>
        </div>

        <div className="pt-8 border-t border-accent-foreground/20">
          <p className="text-accent-foreground/80">
            Every donation is tax-deductible and directly supports our mission.
          </p>
        </div>
      </div>
    </section>
  )
}
