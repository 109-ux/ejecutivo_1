import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { StickySection } from "./sticky-section";

export function Hero() {
  return (
    <StickySection
      id="inicio"
      zIndex={1}
      className="relative isolate overflow-hidden navy-radial pt-28 pb-24 md:pt-36 md:pb-32"
    >
      {/* Decorative subtle pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />
      {/* Gold glow accent */}
      <div
        className="pointer-events-none absolute -right-32 top-1/4 size-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gold)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Trust badge */}
          <Reveal y={24}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
              <ShieldCheck
                className="size-4"
                style={{ color: "var(--gold)" }}
                strokeWidth={1.75}
              />
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-white/80">
                Más de 25 años defendiendo sus derechos
              </span>
            </div>
          </Reveal>

          {/* Headline */}
          <Reveal delay={0.08} y={32}>
            <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Su tranquilidad jurídica,
              <span className="block gold-gradient-text mt-2">
                respaldada por experiencia
              </span>
            </h1>
          </Reveal>

          {/* Gold divider */}
          <Reveal delay={0.16}>
            <div className="mx-auto mt-8 h-px w-20" style={{ background: "var(--gold)" }} />
          </Reveal>

          {/* Subtitle */}
          <Reveal delay={0.2} y={24}>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg md:text-xl">
              Un despacho jurídico que combina rigor estratégico con trato humano.
              Le acompañamos en cada etapa de su caso con discreción, claridad y
              una defensa firme de sus intereses.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={0.28} y={24}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="w-full bg-gold text-navy shadow-lg hover:opacity-90 sm:w-auto"
              >
                <Link href="#contacto">
                  Solicitar consulta
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/25 bg-white/5 text-white backdrop-blur-sm hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <Link href="https://wa.me/525512345678" target="_blank" rel="noopener noreferrer">
                  <Phone className="size-4" />
                  Hablar con un abogado
                </Link>
              </Button>
            </div>
          </Reveal>

          {/* Trust indicators */}
          <Reveal delay={0.36} y={28}>
            <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-10">
              {[
                { value: "25+", label: "Años de experiencia" },
                { value: "850+", label: "Casos resueltos" },
                { value: "98%", label: "Clientes satisfechos" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt
                    className="font-serif text-3xl font-semibold sm:text-4xl"
                    style={{ color: "var(--gold)" }}
                  >
                    {stat.value}
                  </dt>
                  <dd className="mt-1.5 text-xs text-white/60 sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </StickySection>
  );
}
