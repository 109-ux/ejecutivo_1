import { Eye, Handshake, Brain, UserCheck, ShieldHalf } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const VALUES = [
  {
    icon: Eye,
    title: "Confidencialidad absoluta",
    description:
      "Cada conversación y documento que comparte con nosotros queda protegido por el secreto profesional. Su privacidad es innegociable.",
  },
  {
    icon: Handshake,
    title: "Compromiso real",
    description:
      "Asumimos su causa como propia. Le dedicamos el tiempo, los recursos y la dedicación que su situación merece, sin excepciones.",
  },
  {
    icon: Brain,
    title: "Análisis estratégico",
    description:
      "Estudiamos cada detalle de su caso para diseñar la estrategia más sólida. Anticipamos escenarios y preparamos cada movimiento.",
  },
  {
    icon: UserCheck,
    title: "Atención personalizada",
    description:
      "Un abogado de nuestro equipo le acompaña de principio a fin. Sin intermediarios, sin vueltas, con trato directo y cercano.",
  },
  {
    icon: ShieldHalf,
    title: "Defensa sólida",
    description:
      "Construimos argumentos rigurosos sustentados en la ley y la jurisprudencia para proteger sus intereses con determinación.",
  },
];

export function Sobre() {
  return (
    <StickySection
      id="despacho"
      zIndex={2}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + intro */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Sobre el despacho"
                title="Donde el rigor legal se encuentra con el trato humano"
                align="left"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  <span className="font-semibold text-navy">Mendoza &amp; Asociados</span> nació
                  hace más de dos décadas con una convicción clara: toda persona
                  merece una defensa jurídica excelente, transparente y cercana.
                  Hemos crecido sin perder de vista ese principio fundacional.
                </p>
                <p>
                  Combinamos la solidez de un equipo multidisciplinario con la
                  calidez de un trato personalizado. Entendemos que detrás de cada
                  expediente hay una persona, una familia o un negocio que necesita
                  no solo soluciones legales, sino también tranquilidad y claridad.
                </p>
                <p>
                  Nuestro compromiso es acompañarle en los momentos más sensibles
                  con discreción, ética y una estrategia diseñada a la medida de
                  sus circunstancias.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-serif text-xl italic text-navy">
                    Roberto Mendoza Ruiz
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Socio fundador · Cédula profesional 2891
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: values grid as geometric glass tiles */}
          <div className="lg:col-span-7">
            <RevealGroup className="grid gap-4 sm:grid-cols-2" stagger={0.07}>
              {VALUES.map((value) => (
                <RevealItem key={value.title}>
                  <article className="group geo-cut-sm glass relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:geo-shadow">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "linear-gradient(135deg, color-mix(in oklch, var(--gold) 12%, transparent), transparent 60%)",
                      }}
                      aria-hidden
                    />
                    <div className="relative flex size-11 items-center justify-center rounded-lg transition-colors group-hover:bg-gold"
                      style={{ background: "color-mix(in oklch, var(--gold) 14%, transparent)" }}
                    >
                      <value.icon
                        className="size-5"
                        style={{ color: "var(--gold)" }}
                        strokeWidth={1.75}
                      />
                    </div>
                    <h3 className="relative mt-4 font-serif text-lg font-semibold text-navy">
                      {value.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </article>
                </RevealItem>
              ))}
              {/* Closing quote tile */}
              <RevealItem>
                <article
                  className="geo-cut-sm geo-shadow flex h-full flex-col justify-center p-6 text-white"
                  style={{ background: "var(--navy-deep)" }}
                >
                  <p className="font-serif text-2xl leading-snug">
                    &ldquo;Defender sus derechos es nuestra responsabilidad, no un trámite.&rdquo;
                  </p>
                  <p className="mt-4 text-sm text-white/60">
                    La filosofía que guía cada caso que asumimos.
                  </p>
                </article>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </div>
    </StickySection>
  );
}
