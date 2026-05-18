"use client"

import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">🇨🇴</span>
              </div>
              <h3 className="text-xl font-bold">Sabores de Colombia</h3>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              Auténtica comida colombiana preparada con amor y tradición familiar desde 1985. Cada plato cuenta una
              historia de nuestra hermosa Colombia.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => document.getElementById("inicio")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("nosotros")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Quiénes Somos
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Menú
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="space-y-2 text-sm">
              <p className="text-background/80">Facebook: @SaboresDeColombiaRestaurante</p>
              <p className="text-background/80">Instagram: @sabores_colombia</p>
              <p className="text-background/80">WhatsApp: +57 300 123 4567</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/80 text-sm flex items-center justify-center gap-2">
            Hecho con <Heart className="h-4 w-4 text-primary fill-current" /> para compartir los sabores de Colombia
          </p>
          <p className="text-background/60 text-xs mt-2">© 2024 Sabores de Colombia. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
