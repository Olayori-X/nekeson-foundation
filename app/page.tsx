import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Impact } from "@/components/impact"
import { Programs } from "@/components/programs"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Services />
      <Impact />
      <Programs />
      <CTA />
      <Footer />
    </main>
  )
}
