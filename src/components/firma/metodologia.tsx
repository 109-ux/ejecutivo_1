import { MessageSquare, Search, Target, Repeat, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const STEPS = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Primera consulta",
    description:
      "Le escuchamos sin prisas. Comprendemos su situación, sus objetivos y sus preocupaciones para evaluar el panorama completo.",
  },
  {
    number: "02",
    icon: Search,
    title: "Análisis del caso",
    description:
      "Revisamos la documentación, el marco legal aplicable y los antecedentes relevantes. Diagnóstico honesto y sin compromisos ocultos.",
  },
  {
    number: "03",
    icon: Target,
    title: "Estrategia legal",
    description:
      "Diseñamos un plan de acción a la medida. Le explicamos cada paso, los plazos y los posibles escenarios en lenguaje claro.",
  },
  {
    number: "04",
    icon: Repeat,
    title: "Seguimiento continuo",
    description:
      "Ejecutamos la estrategia y le mantenemos informado en cada avance. Comunicación constante y disponibilidad para sus dudas.",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Resolución",
    description:
      "Cerramos su caso con la mejor solución posible. Le entregamos resultados claros y el respaldo de un trabajo bien hecho.",
  },
];

export function Metodologia() {
  return (
    <StickySection
      id="metodologia"
      zIndex={4}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass-navy py-20 shadow-[0_-18px_50px_-20px_rgba(0,0,0,0.45)] md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Metodología de trabajo"
            title="Un proceso claro, de principio a fin"
            description="Sabemos que enfrentar un asunto legal genera incertidumbre. Por eso seguimos un método transparente que le permite saber siempre dónde está su caso y qué sigue."
            light
          />
        </Reveal>

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-5" stagger={0.1}>
          {STEPS.map((step, idx) => (
            <RevealItem key={step.number} y={50}>
              <div className="relative">
                {/* Connector line (desktop) */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="absolute left-[62%] top-9 hidden h-px w-[76%] md:block"
                    style={{
                      background:
                        "linear-gradient(to right, color-mix(in oklch, var(--gold) 55%, transparent), transparent)",
                    }}
                    aria-hidden
                  />
                )}
                <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
                  {/* Hexagonal glass step badge */}
                  <div className="relative">
                    <div className="geo-hex glass-navy flex size-[4.5rem] items-center justify-center">
                      <step.icon
                        className="size-7"
                        style={{ color: "var(--gold)" }}
                        strokeWidth={1.5}
                      />
                    </div>
                    <span
                      className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full font-serif text-xs font-bold text-navy"
                      style={{ background: "var(--gold)" }}
                    >
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {step.description}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </StickySection>
  );
}
