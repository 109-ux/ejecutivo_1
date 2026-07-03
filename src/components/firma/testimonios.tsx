import { Quote, Star } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const TESTIMONIALS = [
  {
    quote:
      "Llegué al despacho con un problema laboral que me quitaba el sueño. No solo resolvieron mi caso, sino que me explicaron cada paso con una paciencia que no esperaba. Me sentí respaldado de verdad.",
    author: "J. Martínez",
    role: "Caso laboral · Conciliación exitosa",
  },
  {
    quote:
      "Profesionales en el sentido más amplio. Discretos, estratégicos y siempre disponibles. El acompañamiento durante todo el proceso familiar fue impecable y humano a la vez.",
    author: "M. Fernández",
    role: "Caso familiar · Custodia compartida",
  },
  {
    quote:
      "Después de consultar con tres despachos, aquí encontré claridad y honestidad. Me dijeron lo que era posible y lo que no. El resultado superó mis expectativas.",
    author: "R. Acosta",
    role: "Caso mercantil · Recuperación de cartera",
  },
];

const CASES = [
  { metric: "Defensa penal", result: "Absolución plena", detail: "Caso con 3 años de investigación" },
  { metric: "Sucesión familiar", result: "Acuerdo en 4 meses", detail: "Evitó litigio de 3 años" },
  { metric: "Amparo administrativo", result: "Sentencia favorable", detail: "Protección de negocio familiar" },
];

export function Testimonios() {
  return (
    <StickySection
      id="testimonios"
      zIndex={6}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonios y casos"
            title="Historias de confianza recuperada"
            description="Cada caso es único, pero comparten algo: personas que llegaron con incertidumbre y se fueron con soluciones. Estos son algunos de sus testimonios."
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.1}>
          {TESTIMONIALS.map((t, idx) => (
            <RevealItem key={idx}>
              <figure className="geo-cut glass relative flex h-full flex-col overflow-hidden p-7">
                <span
                  className="absolute right-0 top-0 h-[26px] w-[26px]"
                  style={{
                    background: "var(--gold)",
                    clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  }}
                  aria-hidden
                />
                <Quote className="size-8" style={{ color: "var(--gold)" }} strokeWidth={1} />
                <blockquote className="relative mt-4 flex-1 text-[0.95rem] leading-relaxed text-foreground/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="relative mt-6 border-t border-border/70 pt-5">
                  <div className="flex items-center gap-1" aria-label="5 de 5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-current"
                        style={{ color: "var(--gold)" }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-serif text-base font-semibold text-navy">
                    {t.author}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-2xl geo-shadow" style={{ background: "var(--navy-deep)" }}>
            <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {CASES.map((c, idx) => (
                <div key={idx} className="p-7">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">
                    {c.metric}
                  </p>
                  <p className="mt-3 font-serif text-2xl font-semibold text-white">
                    {c.result}
                  </p>
                  <p className="mt-2 text-sm text-white/60">{c.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Los testimonios se comparten con autorización de los clientes. Los nombres
            se abrevian para preservar la confidencialidad.
          </p>
        </Reveal>
      </div>
    </StickySection>
  );
}
