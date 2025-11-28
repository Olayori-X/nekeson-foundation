import { Heart, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-xl">Nekeson Foundation</h3>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Empowering widows and less privileged communities through education, health, housing, and skills
              development.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Get Involved
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Programs</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Education Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Health Insurance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Housing Aid
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Skill Training
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0" />
                <span>Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span>+234 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span>info@nekeson.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-foreground/80 text-center md:text-left">
              © 2025 Nekeson Foundation. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition">
                Terms
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition">
                Social Media
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
