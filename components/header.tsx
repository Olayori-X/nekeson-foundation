import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">NK</span>
            </div>
            <h1 className="font-bold text-xl text-foreground hidden sm:inline">Nekeson Foundation</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition">
              About
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition">
              Services
            </a>
            <a href="#impact" className="text-foreground hover:text-primary transition">
              Impact
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Donate</Button>
          </nav>
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              Menu
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
