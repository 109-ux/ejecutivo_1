import { Award, MessagesSquare, UserRound, Crosshair, LifeBuoy } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const REASONS = [
  {
    icon: Award,
    title: "Profesionalismo acreditado",
    description:
      "Un equipo de abogados con formación constante y cédulas profesionales vigentes. Actualizamos permanentemente nuestro conocimiento jurídico.",
  },
  {
    icon: MessagesSquare,
    title: "Comunicación clara",
    description:
      "Le explicamos su situación y las opciones sin tecnicismos innecesarios. Toma decisiones informadas, no a ciegas.",
  },
  {
    icon: UserRound,
    title: "Trato directo",
    description:
      "Habla con su abogado, no con secretarias ni pasantes. Acceso directo al profesional que lleva su caso, cuando lo necesita.",
  },
  {
    icon: Crosshair,
    title: "Enfoque estratégico",
    description:
      "No actuamos por instinto: planificamos. Cada decisión responde a una estrategia pensada para maximizar sus probabilidades de éxito.",
  },
  {
    icon: LifeBuoy,
    title: "Acompañamiento constante",
    description:
      "No le dejamos solo en el camino. Le acompañamos antes, durante y después, con disponibilidad y empatía en cada etapa.",
  },
];

export function PorQue() {
  return (
    <StickySection
      id="por-que"
      zIndex={5}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  eyebrow="Por qué elegirnos"
                  title="La diferencia está en cómo le acompañamos"
                  align="left"
                />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  Muchos despachos conocen la ley. Pocos logran que usted se sienta
                  verdaderamente respaldado. Nuestra diferencia no está solo en el
                  resultado, sino en el camino que recorremos juntos.
                </p>
              </Reveal>

              <RevealGroup className="mt-8 grid grid-cols-2 gap-4" stagger={0.08}>
                <RevealItem>
                  <div className="geo-corner glass p-5">
                    <p
                      className="font-serif text-3xl font-semibold"
                      style={{ color: "var(--gold)" }}
                    >
                      24h
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Respuesta a su primera consulta
                    </p>
                  </div>
                </RevealItem>
                <RevealItem>
                  <div className="geo-corner glass p-5">
                    <p
                      className="font-serif text-3xl font-semibold"
                      style={{ color: "var(--gold)" }}
                    >
                      100%
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Confidencialidad garantizada
                    </p>
                  </div>
                </RevealItem>
              </RevealGroup>
            </div>
          </div>

          {/* Right: reasons list as geometric glass rows */}
          <div className="lg:col-span-7">
            <RevealGroup className="space-y-3" stagger={0.08}>
              {REASONS.map((reason, idx) => (
                <RevealItem key={reason.title}>
                  <article className="group geo-corner glass relative flex gap-5 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:geo-shadow">
                    <div className="flex flex-col items-center">
                      <div
                        className="flex size-12 shrink-0 items-center justify-center rounded-lg transition-colors group-hover:bg-gold"
                        style={{
                          background: "color-mix(in oklch, var(--gold) 14%, transparent)",
                        }}
                      >
                        <reason.icon
                          className="size-6 transition-colors"
                          style={{ color: "var(--gold)" }}
                          strokeWidth={1.5}
                        />
                      </div>
                      <span
                        className="mt-2 font-serif text-xs font-semibold"
                        style={{ color: "var(--gold)" }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-navy">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {reason.description}
                      </p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </StickySection>
  );
}
