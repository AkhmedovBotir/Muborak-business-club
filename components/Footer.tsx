"use client"

import { Sparkles, Linkedin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Sparkles className="w-8 h-8 text-primary" />
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                </div>
                <span className="text-2xl font-serif font-bold gradient-text">Muborak Klubi</span>
              </div>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                O'zbekistonning eng nufuzli biznes hamjamiyati. Muvaffaqiyatli tadbirkorlar va biznes liderlar uchun
                eksklyuziv platforma.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a href="#" className="glass p-3 rounded-full hover:bg-primary/10 transition-colors">
                  <Linkedin className="w-5 h-5 text-primary" />
                </a>
                <a href="#" className="glass p-3 rounded-full hover:bg-primary/10 transition-colors">
                  <Facebook className="w-5 h-5 text-primary" />
                </a>
                <a href="#" className="glass p-3 rounded-full hover:bg-primary/10 transition-colors">
                  <Instagram className="w-5 h-5 text-primary" />
                </a>
                <a href="#" className="glass p-3 rounded-full hover:bg-primary/10 transition-colors">
                  <Twitter className="w-5 h-5 text-primary" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-4">Tezkor havolalar</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                    Klub haqida
                  </a>
                </li>
                <li>
                  <a href="#leaders" className="text-muted-foreground hover:text-primary transition-colors">
                    Rahbariyat
                  </a>
                </li>
                <li>
                  <a href="#events" className="text-muted-foreground hover:text-primary transition-colors">
                    Tadbirlar
                  </a>
                </li>
                <li>
                  <a href="#media" className="text-muted-foreground hover:text-primary transition-colors">
                    Media
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold mb-4">Aloqa</h3>
              <ul className="space-y-3">
                <li className="text-muted-foreground">+998 (71) 234-56-78</li>
                <li>
                  <a
                    href="mailto:info@businessclub.uz"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    info@businessclub.uz
                  </a>
                </li>
                <li className="text-muted-foreground">Toshkent, O'zbekiston</li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Business Club. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
