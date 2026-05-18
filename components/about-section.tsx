// components/about-section.tsx
"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-muted/30 py-20 scroll-mt-[130px]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Nuestra historia
          </h2>
          <p className="mx-auto max-w-2xl text-balance text-lg text-muted-foreground">
            Nacimos de la tradición colombiana y el espíritu trabajador de
            nuestra familia en Daly City. Cocinamos como en casa: fuego vivo,
            ingredientes frescos y el sabor que te hace volver.
          </p>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Imagen (performance) */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/bandeja-paisa.jpg"
              alt="Parrilla y platos típicos servidos en Mr. Pollo"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Texto + facts */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">
              Comida casera 100% sabor colombiano
            </h3>

            <p className="leading-relaxed text-muted-foreground">
              Mr. Pollo surgió de la taquería “Aguila de Oro” en Bogotá.
              Decidimos combinar nuestras raíces colombianas y mexicanas para
              crear un restaurante familiar que ofrezca el auténtico sabor de
              ambos países. Hoy, en Daly City, somos el lugar favorito para
              disfrutar de platos que celebran la alegría y la hospitalidad
              latinoamericana. Nuestro menú reúne clásicos como la{" "}
              <span className="font-medium text-foreground">Bandeja Paisa</span>
              , la{" "}
              <span className="font-medium text-foreground">Mojarra Frita</span>
              , las{" "}
              <span className="font-medium text-foreground">
                Arepas Rellenas
              </span>{" "}
              y el{" "}
              <span className="font-medium text-foreground">
                Arroz con Pollo
              </span>
              .
            </p>

            {/* Métricas / highlights */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="mb-1 text-2xl font-extrabold text-primary">
                    Mas de 20
                  </div>
                  <div className="text-xs text-muted-foreground">
                    opciones en el menú
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="mb-1 text-2xl font-extrabold text-primary">
                    $19.99
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Arepas Rellenas desde
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <div className="mb-1 text-2xl font-extrabold text-primary">
                    $25.99
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Bandeja Paisa
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cards de identidad (manteniendo tu idea original) */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="mb-2 text-2xl font-bold text-primary">
                    Tradición
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Recetas de casa
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="mb-2 text-2xl font-bold text-primary">
                    Especialidades
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Pollo, arepas y mar
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Nota breve final */}
            <p className="pt-2 text-sm text-muted-foreground">
              Estamos en Daly City, listos para compartir contigo el sabor de
              Colombia: auténtico, cálido y abundante.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
