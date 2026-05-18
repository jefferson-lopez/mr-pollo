"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Quiénes Somos" },
  { id: "menu", label: "Menú" },
  { id: "contacto", label: "Contacto" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex h-[150px] items-center justify-between">
          {/* Logo grande */}
          <div
            className="flex cursor-pointer items-center gap-4"
            onClick={() => scrollToSection("inicio")}
          >
            <Image
              src="/logomrpollo.avif"
              alt="Mr. Pollo logo"
              width={100}
              height={100}
              className="rounded-full object-cover"
              priority
            />
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">
                Mr. Pollo
              </h1>
              <p className="text-base text-muted-foreground">
                El Sabor de Colombia
              </p>
            </div>
          </div>

          {/* Nav Desktop */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-lg font-medium text-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="px-6 py-3 text-lg shadow-sm"
              onClick={() => scrollToSection("menu")}
            >
              Ver Menú
            </Button>
          </nav>

          {/* Botón Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {isMenuOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </Button>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Drawer */}
      <nav
        className={`fixed right-0 top-0 z-50 h-[100dvh] w-[80%] max-w-sm transform-gpu bg-background shadow-xl transition-transform duration-300 md:hidden
    ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex h-[150px] items-center justify-between border-b border-border px-4">
          <p className="text-lg font-bold">Mr. Pollo</p>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Cerrar menú"
          >
            <X className="h-7 w-7" />
          </Button>
        </div>

        <div className="flex flex-col gap-2 px-4 py-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="rounded-lg px-3 py-3 text-left text-lg font-medium text-foreground hover:bg-muted"
            >
              {item.label}
            </button>
          ))}
          <Button
            className="mt-4 w-full py-3 text-lg"
            onClick={() => scrollToSection("menu")}
          >
            Ver Menú
          </Button>
        </div>
      </nav>
    </header>
  );
}
