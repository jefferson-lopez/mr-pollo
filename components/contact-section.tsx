"use client";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function ContactSection() {
  return (
    <section
      id="contacto"
      className="py-20 bg-gradient-to-br scroll-mt-[130px] from-yellow-50 to-blue-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contacto
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            ¿Tienes alguna pregunta o quieres hacer una reserva? ¡Contáctanos!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Information */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4 p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  Ubicación
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  6123 Mission st
                  <br />
                  Daly City
                  <br />
                  CA 94014
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  Teléfono
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  +1 (415) 494-5076
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  Email
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  mrpollodalycity@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-black">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  Horarios
                </h3>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Lunes - Jueves:</span>
                    <span className="font-medium">11:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Viernes - Sábado:</span>
                    <span className="font-medium">11:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingo:</span>
                    <span className="font-medium">12:00 PM - 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 border border-white/30 shadow-lg overflow-hidden">
            <div className="h-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-green-600">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-semibold text-lg text-foreground mb-2">
                  Encuéntranos aquí
                </h4>
                <p className="text-muted-foreground">
                  6123 Mission st, Daly City, CA 94014
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
