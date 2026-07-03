import { Gavel, Scale, Building2, Briefcase, HeartHandshake, Landmark, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const PRACTICE_AREAS = [
  {
    icon: Gavel,
    title: "Derecho Penal",
    description:
      "Defensa en procesos penales, amparos y materias vinculadas. Protegemos su libertad y su reputación con estrategia y discreción.",
    items: ["Defensa en juicios orales", "Amparos penales", "Asistencia en declaraciones"],
  },
  {
    icon: Scale,
    title: "Derecho Civil",
    description:
      "Resolución de conflictos patrimoniales, contratos, sucesiones y responsabilidad civil. Claridad legal para sus relaciones privadas.",
    items: ["Sucesiones y testamentos", "Contratos civiles", "Responsabilidad civil"],
  },
  {
    icon: Building2,
    title: "Derecho Mercantil",
    description:
      "Asesoría a empresas y emprendedores: constitución de sociedades, contratos comerciales y litigios mercantiles.",
    items: ["Constitución de sociedades", "Contratos mercantiles", "Litigios comerciales"],
  },
  {
    icon: Briefcase,
    title: "Derecho Laboral",
    description:
      "Defendemos los derechos de trabajadores y patrones. Negociación, conciliación y representación ante tribunales laborales.",
    items: ["Despido injustificado", "Reclamaciones laborales", "Asesoría patronal"],
  },
  {
    icon: HeartHandshake,
    title: "Derecho Familiar",
    description:
      "Acompañamiento en divorcios, custodia, pensión alimentaria y demás asuntos familiares con sensibilidad y firmeza.",
    items: ["Divorcio y separación", "Custodia y régimen de visitas", "Pensión alimentaria"],
  },
  {
    icon: Landmark,
    title: "Derecho Administrativo",
    description:
      "Gestión ante autoridades, amparos administrativos y defensa frente a actos de la administración pública.",
    items: ["Amparos administrativos", "Licencias y permisos", "Recursos administrativos"],
  },
];

export function Areas() {
  return (
    <StickySection
      id="areas"
      zIndex={3}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      {/* Soft glass tint backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, color-mix(in oklch, var(--gold) 10%, transparent), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Áreas de práctica"
            title="Especialidades jurídicas con profundidad real"
            description="Cada área está atendida por especialistas con experiencia probada. Le orientamos hacia la solución que mejor protege sus intereses."
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {PRACTICE_AREAS.map((area) => (
            <RevealItem key={area.title}>
              <article className="group relative h-full">
                {/* Geometric cut-corner glass tile */}
                <div className="geo-cut geo-shadow glass relative h-full overflow-hidden p-8 transition-all duration-300 group-hover:-translate-y-1 group-hover:geo-shadow-lg">
                  {/* Gold accent corner */}
                  <span
                    className="absolute right-0 top-0 h-[26px] w-[26px]"
                    style={{
                      background: "var(--gold)",
                      clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                    }}
                    aria-hidden
                  />
                  {/* Hover wash */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, color-mix(in oklch, var(--gold) 14%, transparent) 0%, transparent 55%)",
                    }}
                    aria-hidden
                  />

                  <div className="relative flex items-start justify-between">
                    <div
                      className="flex size-12 items-center justify-center rounded-lg transition-colors group-hover:bg-gold"
                      style={{ background: "color-mix(in oklch, var(--gold) 14%, transparent)" }}
                    >
                      <area.icon
                        className="size-6 transition-colors"
                        style={{ color: "var(--gold)" }}
                        strokeWidth={1.5}
                      />
                    </div>
                    <ArrowUpRight
                      className="size-5 text-muted-foreground/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    />
                  </div>

                  <h3 className="relative mt-5 font-serif text-xl font-semibold text-navy">
                    {area.title}
                  </h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>

                  <ul className="relative mt-5 space-y-2 border-t border-border/70 pt-5">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-foreground/80"
                      >
                        <span
                          className="size-1.5 shrink-0 rounded-full"
                          style={{ background: "var(--gold)" }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            ¿No encuentra su caso específico?{" "}
            <a
              href="#contacto"
              className="font-medium underline-offset-4 hover:underline"
              style={{ color: "var(--navy)" }}
            >
              Consúltenos directamente
            </a>
            , con seguridad encontraremos la vía adecuada.
          </p>
        </Reveal>
      </div>
    </StickySection>
  );
}
