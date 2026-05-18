import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

const menuItems = [
  {
    category: "Colombian Food",
    items: [
      {
        name: "Bandeja Paisa",
        description:
          "Clásico plato colombiano con frijoles, arroz, carne, chicharrón, huevo y arepa.",
        price: "$25.99",
        image: "/bandeja-paisa.jpg",
        popular: true,
      },
      {
        name: "Carne Asada",
        description:
          "Carne a la parrilla acompañada de arroz, frijoles, ensalada y arepa.",
        price: "$25.99",
        image: "/carne-asada.jpg",
        popular: false,
      },
      {
        name: "Bistec Criollo",
        description:
          "Bistec en salsa criolla acompañado de arroz, ensalada y papas fritas.",
        price: "$25.99",
        image: "/comida3.avif",
        popular: true,
      },
      {
        name: "Pechuga a la Plancha",
        description: "Pechuga jugosa a la plancha con arroz y ensalada fresca.",
        price: "25.99",
        image: "/comida4.avif",
        popular: false,
      },
      {
        name: "Bistec a Caballo",
        description:
          "Bistec cubierto con huevo frito, acompañado de arroz y papas fritas.",
        price: "$25.99",
        image: "/comida6.avif",
        popular: false,
      },
      {
        name: "Mojarra Frita",
        description:
          "Pescado entero frito acompañado de arroz, patacones y ensalada.",
        price: "$25.99",
        image: "/comida5.avif",
        popular: true,
      },
      {
        name: "Arroz con Pollo",
        description:
          "Arroz amarillo salteado con pollo desmenuzado y verduras.",
        price: "$19.99",
        image: "/arroz-con-pollo.jpg",
        popular: false,
      },
      {
        name: "Pollo Dorado",
        description: "Pollo crocante dorado acompañado de papas y ensalada.",
        price: "$17.99",
        image: "/comida9.avif",
        popular: false,
      },
    ],
  },
  {
    category: "Mexico",
    items: [
      {
        name: "Ensalada de Camaron",
        description: "Ensalada fresca con camaron",
        price: "$25.99",
        image: "/ensalada-de-camaron.jpg",
        popular: true,
      },

      {
        name: "Sopa de Camaron y Pescado",
        description: "Sopa de camaron y pescado con verduras y arroz.",
        price: "$25.99",
        image: "/sopa-de-camaron-y-pescado.jpg",
        popular: false,
      },
      {
        name: "Plato especial Camaron y Carne Sudada",
        description: "Ensalada fresca con camaron",
        price: "$25.99",
        image: "/",
        popular: false,
      },
      {
        name: "Orden x3 Taxos",
        description: "Ensalada fresca con camaron",
        price: "$12",
        image: "/",
        popular: false,
      },
      {
        name: "Picada",
        description: "Ensalada fresca con camaron",
        price: "$29.99",
        image: "/tabla-picada.jpg",
        popular: false,
      },
      {
        name: "Pollo Ranchero",
        description: "Ensalada fresca con camaron",
        price: "$19.99",
        image: "/",
        popular: false,
      },
      {
        name: "Carne Asada Mexicana",
        description: "Ensalada fresca con camaron",
        price: "$21.99",
        image: "/",
        popular: false,
      },
      {
        name: "Burrito Mojado",
        description: "Ensalada fresca con camaron",
        price: "$18.99",
        image: "/burrito-mojado.jpg",
        popular: false,
      },
      {
        name: "Quesadilla",
        description: "Ensalada fresca con camaron",
        price: "$17.99",
        image: "/",
        popular: false,
      },
    ],
  },
  {
    category: "Especial de la Casa",
    items: [
      {
        name: "Arepa Mr. Pollo",
        description: "Arepa rellena con pollo, queso y vegetales frescos.",
        price: "$25.99",
        image: "/comida8.avif",
        popular: true,
      },
      {
        name: "Arepa Rellena",
        description:
          "Arepa rellena a elegir: pollo, carne de res o vegetariana.",
        price: "$19.99",
        image: "/comida10.avif",
        popular: false,
      },
      {
        name: "Arepa Rellena de Camarón",
        description: "Arepa rellena con camarones en salsa criolla.",
        price: "$25.99",
        image: "/comida11.avif",
        popular: true,
      },
      {
        name: "Taco Relleno Mr. Pollo",
        description:
          "Tacos rellenos con pollo desmenuzado, vegetales y salsas caseras.",
        price: "$25.99",
        image: "/comida7.avif",
        popular: false,
      },
      {
        name: "Patacón Relleno",
        description: "Patacón relleno a elegir: carne, pollo o vegetariano.",
        price: "19.99",
        image: "/patacon-relleno.jpg",
        popular: true,
      },
    ],
  },
  {
    category: "Comidas Rápidas",
    items: [
      {
        name: "Empanadas (4 x orden)",
        description:
          "Tradicionales empanadas colombianas rellenas de carne o pollo.",
        price: "17.99",
        image: "/empanadas-4-x-orden.jpg",
        popular: true,
      },
      {
        name: "Arepitas (4 x orden)",
        description: "Pequeñas arepas acompañadas con queso o mantequilla.",
        price: "17.99",
        image: "/comida15.avif",
        popular: false,
      },
      {
        name: "Salchipapas",
        description: "Papas fritas con salchichas, salsas y queso rallado.",
        price: "17.99",
        image: "/salchipapas.jpg",
        popular: true,
      },
      {
        name: "Yuca Frita",
        description: "Yuca frita crocante acompañada de ají casero.",
        price: "17.99",
        image: "/comida17.avif",
        popular: false,
      },
    ],
  },
  {
    category: "Licuados",
    items: [
      {
        name: "Jugos de Frutas",
        description:
          "Guanábana, maracuyá, piña, mango, mora, fresa, papaya o banana.",
        price: "$9.99",
        image: "/comida22.avif",
        popular: true,
      },
      {
        name: "Pony Malta",
        description: "Bebida malteada tradicional colombiana.",
        price: "$5.99",
        image: "/comida23.avif",
        popular: false,
      },
      {
        name: "Gaseosas o Sodas",
        description: "Manzana Postobón o Colombiana.",
        price: "$4.99",
        image: "/comida24.avif",
        popular: true,
      },
    ],
  },
];

export function MenuSection() {
  return (
    <section
      id="menu"
      className="py-24 scroll-mt-[130px] bg-gradient-to-b from-background to-muted/30 opacity-100"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Nuestro <span className="text-primary">Menú</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            El mejor pollo a la brasa de Colombia, marinado con nuestra receta
            secreta y cocinado a la perfección
          </p>
        </div>

        <div className="space-y-20">
          {menuItems.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-foreground mb-4">
                  {category.category}
                </h3>
                <div className="w-16 h-0.5 bg-primary mx-auto rounded-full"></div>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {category.items.map((item, itemIndex) => (
                  <Card
                    key={itemIndex}
                    className="overflow-hidden pt-0 transition-all duration-300 border border-border/50 hover:border-yellow-500/30 bg-neutral-200"
                  >
                    <div className="relative">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-[300px] object-cover bg-white"
                      />
                      {item.popular && (
                        <div className="absolute top-3 right-3 rounded-full text-accent-foreground p-2 text-sm font-semibold shadow-lg bg-yellow-400">
                          <Star className="fill-white stroke-0" />
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-xl font-bold text-foreground">
                          {item.name}
                        </CardTitle>
                        <span className="text-xl font-bold text-primary">
                          {item.price}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
