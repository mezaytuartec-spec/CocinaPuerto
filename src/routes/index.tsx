import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import fachada from "@/assets/fachada.jpg";
import interior from "@/assets/interior.jpg";
import pulpo from "@/assets/pulpo.jpg";
import ceviche from "@/assets/ceviche.jpg";
import paila from "@/assets/paila.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ---------- helpers ---------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

/* ---------- data ---------- */

const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#historia", label: "Nuestra Historia" },
  { href: "#menu", label: "Menú" },
  { href: "#ubicaciones", label: "Ubicaciones" },
  { href: "#contacto", label: "Contacto" },
];

const MENU = [
  {
    tag: "Entradas",
    accent: "turquesa" as const,
    image: ceviche,
    dishes: [
      {
        name: "Ceviche de pescado de roca",
        desc: "Pescado fresco del día curado en jugo de limón con cebolla morada, cilantro y ají verde. Servido bien frío, del mar directo a la mesa.",
      },
      {
        name: "Machas a la parmesana",
        desc: "Clásico chileno servido en su concha, gratinado con queso y una copa de vino blanco al lado.",
      },
      {
        name: "Empanadas de marisco",
        desc: "Masa recién horneada rellena con locos, camarón y queso. Crocantes por fuera, jugosas por dentro.",
      },
    ],
  },
  {
    tag: "Platos de mar",
    accent: "ocre" as const,
    image: paila,
    dishes: [
      {
        name: "Paila marina",
        desc: "Caldo humeante con pescado, mariscos frescos y hierbas del sur. Reconforta después de una tarde de cerro.",
      },
      {
        name: "Curanto porteño",
        desc: "Nuestra versión para compartir: mariscos, longaniza, pollo y papas cocidos al estilo del sur. Pensado para mesa de dos o más.",
      },
      {
        name: "Pulpo a la parrilla",
        desc: "Pulpo cocido lento y terminado a la brasa, con papas doradas y aliño de pimentón ahumado.",
      },
      {
        name: "Merluza fresca del día",
        desc: "Filete a la plancha con puré rústico y salsa de mariscos. Simple, generoso, honesto.",
      },
      {
        name: "Chupe de jaiba",
        desc: "Receta de la casa: jaiba, pan, leche y queso al horno en cazuela individual. Un abrazo de mar.",
      },
    ],
  },
  {
    tag: "Bar",
    accent: "terracota" as const,
    image: pulpo,
    dishes: [
      {
        name: "Vinos chilenos",
        desc: "Selección corta y curada de valles cercanos: Casablanca, Aconcagua, Colchagua. Blancos frescos que acompañan bien nuestros pescados.",
      },
      {
        name: "Cervezas artesanales",
        desc: "Rotamos etiquetas de cervecerías del Valparaíso Región. Preguntá por lo que tenemos hoy en el pizarrón.",
      },
      {
        name: "Bebidas y jugos locales",
        desc: "Jugos naturales, bebidas frías y clásicos chilenos para acompañar el almuerzo.",
      },
    ],
  },
];

const TESTIMONIALS = [
  {
    text:
      "Volvimos por tercera vez en un mismo viaje. La paila marina es de las mejores que he probado en la costa y la atención te hace sentir en casa desde que entrás.",
    author: "Familia visitando desde Santiago",
  },
  {
    text:
      "Descubrimos el lugar caminando por Cerro Alegre y terminó siendo lo mejor del viaje. La casona tiene un encanto real, no ese aire de restaurante para turistas.",
    author: "Pareja de viajeros extranjeros",
  },
  {
    text:
      "El curanto porteño alcanza fácil para dos y sale abundante. Sabor tradicional, sin vueltas ni pretensiones. Se nota el oficio.",
    author: "Comensal local",
  },
  {
    text:
      "Llevo años yendo con mi familia. El pulpo a la parrilla y el chupe de jaiba nunca fallan. Los mozos ya nos reconocen.",
    author: "Cliente habitual de Valparaíso",
  },
  {
    text:
      "Ambiente cálido, madera antigua, buena luz, buena mesa. Es de esos lugares que uno recomienda sin pensarlo dos veces.",
    author: "Reseña en Google",
  },
];

const LOCATIONS = [
  {
    id: "valpo",
    city: "Valparaíso",
    tagline: "Sede principal · Casona en Cerro Alegre",
    address: "Almirante Montt 455, Cerro Alegre, Valparaíso",
    phones: [
      { label: "Móvil / WhatsApp", value: "+56 9 8891 7223", wa: "56988917223" },
      { label: "Fijo", value: "+56 32 320 4135", wa: null as string | null },
    ],
    hours: [
      { d: "Lunes", h: "12:30 – 22:00" },
      { d: "Martes", h: "12:30 – 17:00" },
      { d: "Miércoles", h: "12:30 – 22:00" },
      { d: "Jueves", h: "12:30 – 22:00" },
      { d: "Viernes", h: "12:30 – 22:00" },
      { d: "Sábado", h: "12:30 – 22:00" },
      { d: "Domingo", h: "12:30 – 17:00" },
    ],
    map:
      "https://www.google.com/maps?q=Almirante+Montt+455,+Cerro+Alegre,+Valpara%C3%ADso&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Almirante+Montt+455,+Cerro+Alegre,+Valpara%C3%ADso",
  },
  {
    id: "vina",
    city: "Viña del Mar",
    tagline: "Segunda sede · A pasos del centro",
    address: "3 Norte 105, esquina 6 Poniente, Viña del Mar",
    phones: [
      { label: "Móvil / WhatsApp", value: "+56 9 7621 8244", wa: "56976218244" },
      { label: "Fijo", value: "+56 2 2282 7866", wa: null as string | null },
    ],
    hours: [{ d: "Horario", h: "A confirmar directamente con la sede" }],
    map: "https://www.google.com/maps?q=3+Norte+105,+Vi%C3%B1a+del+Mar&output=embed",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=3+Norte+105,+Vi%C3%B1a+del+Mar",
  },
];

/* ---------- components ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-turquesa text-turquesa-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8 md:py-5">
        <a href="#inicio" className="flex items-baseline gap-2">
          <span className="font-display text-2xl leading-none md:text-3xl">Cocina Puerto</span>
          <span className="hidden text-xs uppercase tracking-[0.2em] opacity-70 md:inline">
            desde 2010
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="opacity-90 transition-opacity hover:opacity-100"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#ubicaciones"
            className="rounded-md bg-terracota px-4 py-2 font-medium text-terracota-foreground transition-transform hover:-translate-y-0.5"
          >
            Cómo llegar
          </a>
        </nav>
        <button
          aria-label="Abrir menú"
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-items-center rounded-md md:hidden"
        >
          <span className="relative block h-0.5 w-6 bg-current before:absolute before:-top-2 before:left-0 before:h-0.5 before:w-6 before:bg-current after:absolute after:top-2 after:left-0 after:h-0.5 after:w-6 after:bg-current" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-turquesa text-turquesa-foreground md:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <span className="font-display text-2xl">Cocina Puerto</span>
            <button
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center text-2xl"
            >
              ×
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-center justify-center gap-6 text-2xl font-display">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <a
              href="#ubicaciones"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-md bg-terracota px-6 py-3 text-lg text-terracota-foreground"
            >
              Cómo llegar
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-14 md:grid-cols-12 md:px-8 md:pt-16 md:pb-24">
        <div className="md:col-span-6 md:pt-8">
          <span className="inline-block bg-ocre px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-ocre-foreground">
            Cerro Alegre · desde 2010
          </span>
          <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl">
            Sabor porteño en el{" "}
            <span className="font-hand text-terracota text-6xl md:text-7xl lg:text-[5.5rem]">
              corazón
            </span>{" "}
            de Valparaíso
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Más de diez años cocinando pescados frescos, mariscos y platos chilenos
            tradicionales en una casona antigua del cerro. Hoy también en Viña del Mar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-md bg-terracota px-6 py-3 font-medium text-terracota-foreground transition-transform hover:-translate-y-0.5"
            >
              Ver menú
            </a>
            <a
              href="#ubicaciones"
              className="rounded-md border border-ink/20 px-6 py-3 font-medium text-ink hover:bg-ink/5"
            >
              Nuestras sedes
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div>
              <div className="font-display text-2xl text-ink">4,6</div>
              <div>Google · +1000 opiniones</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-display text-2xl text-ink">4,4</div>
              <div>Tripadvisor</div>
            </div>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="relative">
            <div className="absolute -left-3 -top-3 hidden h-full w-full bg-ocre md:block" />
            <img
              src={fachada}
              alt="Fachada colorida de la casona de Cocina Puerto en Cerro Alegre, Valparaíso"
              width={1600}
              height={1100}
              className="relative aspect-[4/3] w-full object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Historia() {
  return (
    <section id="historia" className="bg-turquesa text-turquesa-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <Reveal className="md:col-span-5">
          <img
            src={interior}
            alt="Interior de la casona con maderas nobles originales y luz cálida"
            width={1600}
            height={1100}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <Reveal className="md:col-span-7 md:pl-6">
          <span className="text-xs uppercase tracking-[0.2em] opacity-70">Nuestra Historia</span>
          <h2 className="mt-3 text-4xl md:text-5xl">
            Una casa antigua que aprendió a cocinar como Valparaíso.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed opacity-90">
            <p>
              Abrimos las puertas en 2010 con una idea simple: rescatar los sabores del puerto
              y de la cocina chilena tradicional, servirlos generosos y en un lugar donde el
              lugar mismo cuente parte de la historia.
            </p>
            <p>
              La casona de Almirante Montt lleva más de un siglo mirando la bahía. Nosotros
              respetamos sus maderas, sus muros gruesos y su ritmo tranquilo, y sumamos una
              cocina que trabaja con lo que da el mar cada día.
            </p>
            <p>
              Más de diez años después, seguimos recibiendo a vecinos del cerro y a viajeros
              que llegan por primera vez. A todos les ofrecemos lo mismo: pescados frescos,
              mesa larga y el tiempo suficiente para disfrutar sin apuro.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AccentBg({ accent }: { accent: "turquesa" | "ocre" | "terracota" }) {
  const map = {
    turquesa: "bg-turquesa",
    ocre: "bg-ocre",
    terracota: "bg-terracota",
  } as const;
  return <div className={`absolute inset-0 ${map[accent]}`} />;
}

function MenuSection() {
  return (
    <section id="menu" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.2em] text-terracota">Menú</span>
          <h2 className="mt-3 text-4xl md:text-5xl">Cocina de mar, mesa chilena.</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Trabajamos con pescados y mariscos frescos, recetas tradicionales del puerto y
            una carta corta de vinos chilenos. Porciones generosas, pensadas para disfrutar
            sin cronómetro.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {MENU.map((cat, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={cat.tag}>
                <div
                  className={`grid gap-8 md:grid-cols-12 md:items-center ${
                    flip ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="md:col-span-5">
                    <div className="relative">
                      {i === 0 && (
                        <div className="absolute -inset-x-3 -top-3 h-24 arch-top bg-terracota/10" />
                      )}
                      <img
                        src={cat.image}
                        alt={cat.tag}
                        width={1400}
                        height={1400}
                        loading="lazy"
                        className={`relative aspect-square w-full object-cover ${
                          i === 1 ? "arch-top" : ""
                        }`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-7 md:px-4">
                    <div className="relative inline-block">
                      <AccentBg accent={cat.accent} />
                      <span
                        className={`relative block px-4 py-1.5 text-xs uppercase tracking-[0.22em] ${
                          cat.accent === "ocre"
                            ? "text-ocre-foreground"
                            : cat.accent === "turquesa"
                              ? "text-turquesa-foreground"
                              : "text-terracota-foreground"
                        }`}
                      >
                        {cat.tag}
                      </span>
                    </div>
                    <ul className="mt-6 divide-y divide-border">
                      {cat.dishes.map((d) => (
                        <li key={d.name} className="py-5">
                          <h3 className="text-xl md:text-2xl">{d.name}</h3>
                          <p className="mt-2 text-muted-foreground">{d.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-16 max-w-xl text-sm text-muted-foreground">
          La carta cambia con lo que llega del mar. Consultá los platos del día al llegar o
          por WhatsApp.
        </p>
      </div>
    </section>
  );
}

function Lugar() {
  return (
    <section className="bg-ocre text-ocre-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-12 md:px-8 md:py-24">
        <div className="md:col-span-6">
          <span className="text-xs uppercase tracking-[0.2em] opacity-80">El lugar</span>
          <h2 className="mt-3 text-4xl md:text-5xl">
            Una casona con memoria, una mesa con calor.
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed">
            <p>
              El comedor conserva los pisos y vigas originales de la casa. La luz entra por
              ventanales altos y, cuando cae la tarde, todo se pone del color de la madera.
            </p>
            <p>
              Es un lugar para almorzar largo con amigos, para llevar a la familia un domingo o
              para desviarse del recorrido turístico y encontrar algo genuino de Valparaíso.
            </p>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="grid grid-cols-2 gap-3">
            <img
              src={interior}
              alt="Comedor de la casona con maderas originales"
              width={1600}
              height={1100}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
            <img
              src={fachada}
              alt="Detalle de la fachada de la casona"
              width={1600}
              height={1100}
              loading="lazy"
              className="mt-8 aspect-[3/4] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Reseñas() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-terracota">Reseñas</span>
            <h2 className="mt-3 text-4xl md:text-5xl">Lo que dicen quienes vienen.</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            <strong className="text-ink">4,6/5 en Google</strong> con más de 1.000 opiniones ·{" "}
            <strong className="text-ink">4,4/5 en Tripadvisor</strong>.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i}>
              <figure className="flex h-full flex-col border-l-4 border-turquesa bg-background p-6 shadow-sm">
                <blockquote className="text-base leading-relaxed text-ink">
                  <span className="font-display text-3xl leading-none text-terracota">“</span>
                  {t.text}
                </blockquote>
                <figcaption className="mt-6 text-sm uppercase tracking-wider text-muted-foreground">
                  — {t.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ubicaciones() {
  const [active, setActive] = useState<"valpo" | "vina">("valpo");
  const loc = LOCATIONS.find((l) => l.id === active)!;
  return (
    <section id="ubicaciones" className="bg-terracota text-terracota-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <span className="text-xs uppercase tracking-[0.2em] opacity-80">Ubicaciones</span>
        <h2 className="mt-3 text-4xl md:text-5xl">Dos casas, una misma cocina.</h2>

        <div className="mt-8 inline-flex rounded-md bg-black/15 p-1">
          {LOCATIONS.map((l) => (
            <button
              key={l.id}
              onClick={() => setActive(l.id as "valpo" | "vina")}
              className={`min-h-11 rounded px-5 py-2 text-sm font-medium transition-colors ${
                active === l.id
                  ? "bg-cream text-ink"
                  : "text-terracota-foreground/90 hover:text-terracota-foreground"
              }`}
            >
              {l.city}
            </button>
          ))}
        </div>

        <div key={active} className="mt-8 grid animate-in fade-in gap-8 duration-500 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-sm uppercase tracking-[0.2em] opacity-80">{loc.tagline}</p>
            <p className="mt-3 font-display text-2xl md:text-3xl">{loc.address}</p>

            <div className="mt-6 space-y-2 text-sm">
              {loc.phones.map((p) => (
                <div key={p.value} className="flex items-baseline gap-2">
                  <span className="opacity-70">{p.label}:</span>
                  <a href={`tel:${p.value.replace(/\s/g, "")}`} className="font-medium">
                    {p.value}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-[0.2em] opacity-70">Horario</div>
              <ul className="mt-2 space-y-1 text-sm">
                {loc.hours.map((h) => (
                  <li key={h.d} className="flex justify-between border-b border-white/10 py-1">
                    <span>{h.d}</span>
                    <span className="opacity-90">{h.h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {loc.phones
                .filter((p) => p.wa)
                .map((p) => (
                  <a
                    key={p.wa!}
                    href={`https://wa.me/${p.wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 rounded-md bg-cream px-5 py-3 text-sm font-medium text-ink"
                  >
                    WhatsApp
                  </a>
                ))}
              <a
                href={loc.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 rounded-md border border-white/30 px-5 py-3 text-sm font-medium"
              >
                Cómo llegar
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <iframe
              key={loc.id}
              title={`Mapa de ${loc.city}`}
              src={loc.map}
              loading="lazy"
              className="h-[380px] w-full border-0 md:h-full md:min-h-[420px]"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacto" className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="font-display text-3xl">Cocina Puerto</div>
          <p className="mt-3 max-w-sm text-sm opacity-80">
            Pescados, mariscos y cocina chilena tradicional. Cerro Alegre desde 2010, hoy
            también en Viña del Mar.
          </p>
          <p className="mt-6 text-sm">
            <a href="mailto:restaurantecocinapuerto@gmail.com" className="underline">
              restaurantecocinapuerto@gmail.com
            </a>
          </p>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.2em] opacity-60">Teléfonos</div>
          <div className="mt-3 space-y-2 text-sm">
            <div>
              <div className="opacity-70">Valparaíso</div>
              <a href="tel:+56988917223">+56 9 8891 7223</a> ·{" "}
              <a href="tel:+56323204135">+56 32 320 4135</a>
            </div>
            <div>
              <div className="opacity-70">Viña del Mar</div>
              <a href="tel:+56976218244">+56 9 7621 8244</a> ·{" "}
              <a href="tel:+56222827866">+56 2 2282 7866</a>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] opacity-60">Seguinos</div>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a
              href="https://www.instagram.com/cocinapuerto/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/cocinapuerto/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 py-6 text-xs opacity-70 md:flex-row md:px-8">
          <span>© {new Date().getFullYear()} Cocina Puerto. Todos los derechos reservados.</span>
          <span>Valparaíso · Viña del Mar · Chile</span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <Header />
      <Hero />
      <Historia />
      <MenuSection />
      <Lugar />
      <Reseñas />
      <Ubicaciones />
      <Footer />
    </main>
  );
}
