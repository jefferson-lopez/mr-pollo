"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Sección principal de Mr. Pollo"
      className="relative scroll-mt-[150px] h-[calc(100dvh-150px)] top-[150px] flex items-center justify-center"
      role="banner"
    >
      {/* Background Image (perf con next/image) */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/bandeja-paisa.jpg"
          alt="Plato colombiano servido en Mr. Pollo"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl px-4 text-center text-white">
        <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
          Sabor <span className="text-yellow-400">colombiano</span> que te hace
          volver
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-pretty text-lg font-light md:text-2xl">
          Bandeja Paisa, Mojarra Frita, Arepas Rellenas, Arroz con Pollo y más.
          Tradición hecha en casa, servida caliente y con el toque de{" "}
          <span className="font-semibold">Mr. Pollo</span>.
        </p>

        {/* Platos estrella en una línea */}
        <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2 text-sm text-white/90">
          <li className="rounded-lg backdrop-blur border border-white/15 bg-white/5 px-3 py-1">
            Bandeja Paisa $25.99
          </li>
          <li className="rounded-lg backdrop-blur border border-white/15 bg-white/5 px-3 py-1">
            Mojarra Frita $25.99
          </li>
          <li className="rounded-lg backdrop-blur border border-white/15 bg-white/5 px-3 py-1">
            Arroz con Pollo $19.99
          </li>
          <li className="rounded-lg backdrop-blur border border-white/15 bg-white/5 px-3 py-1">
            Pollo Dorado $17.99
          </li>
        </ul>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary px-8 py-6 text-lg font-semibold shadow-lg transition-all hover:scale-[1.02] hover:bg-primary/90"
            aria-label="Ver el menú completo"
            onClick={() =>
              document
                .getElementById("menu")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Ver menú
          </Button>
        </div>

        {/* Meta info opcional (horario/ubicación si quieres) */}
        <p className="mx-auto mt-6 max-w-xl text-sm text-white/80">
          Cocina colombiana auténtica: carnes a la parrilla, arepas, patacones,
          hamburguesas y bebidas tradicionales.
        </p>
      </div>
    </section>
  );
}
