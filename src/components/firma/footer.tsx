import Link from "next/link";
import { Scale, Phone, Mail, MapPin } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Despacho",
    links: [
      { label: "Sobre nosotros", href: "#despacho" },
      { label: "Metodología", href: "#metodologia" },
      { label: "Por qué elegirnos", href: "#por-que" },
      { label: "Testimonios", href: "#testimonios" },
    ],
  },
  {
    title: "Áreas de práctica",
    links: [
      { label: "Derecho Penal", href: "#areas" },
      { label: "Derecho Civil", href: "#areas" },
      { label: "Derecho Mercantil", href: "#areas" },
      { label: "Derecho Laboral", href: "#areas" },
    ],
  },
  {
    title: "Contacto",
    links: [
      { label: "Solicitar consulta", href: "#contacto" },
      { label: "Preguntas frecuentes", href: "#faq" },
      { label: "WhatsApp", href: "https://wa.me/525512345678" },
      { label: "Política de privacidad", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="relative z-50 mt-auto text-white"
      style={{ background: "var(--navy-deep)" }}
    >
      {/* Top border accent */}
      <div className="h-1 w-full" style={{ background: "var(--gold)" }} />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href="#inicio" className="flex items-center gap-2.5">
              <span
                className="flex size-9 items-center justify-center rounded-md"
                style={{ background: "var(--gold)" }}
              >
                <Scale className="size-5 text-white" strokeWidth={1.5} />
              </span>
              <span className="font-serif text-lg font-semibold text-white">
                Mendoza <span style={{ color: "var(--gold)" }}>&amp;</span> Asociados
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Despacho jurídico dedicado a la defensa de sus intereses con rigor
              estratégico, ética profesional y trato humano desde 1999.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href="tel:+525512345678"
                className="flex items-center gap-2.5 text-white/70 transition-colors hover:text-gold"
              >
                <Phone className="size-4" style={{ color: "var(--gold)" }} strokeWidth={1.75} />
                +52 55 1234 5678
              </a>
              <a
                href="mailto:contacto@mendoza-abogados.com"
                className="flex items-center gap-2.5 text-white/70 transition-colors hover:text-gold"
              >
                <Mail className="size-4" style={{ color: "var(--gold)" }} strokeWidth={1.75} />
                contacto@mendoza-abogados.com
              </a>
              <p className="flex items-start gap-2.5 text-white/70">
                <MapPin className="size-4 shrink-0 mt-0.5" style={{ color: "var(--gold)" }} strokeWidth={1.75} />
                Av. Reforma 285, Piso 12, CDMX
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/70 transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Mendoza &amp; Asociados. Todos los derechos
            reservados.
          </p>
          <p className="text-xs text-white/40">
            Información legal · Aviso de privacidad · Términos de uso
          </p>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-center text-[0.7rem] leading-relaxed text-white/35 sm:text-left">
          Este sitio tiene fines informativos y no constituye asesoría legal. La
          relación abogado-cliente se formaliza mediante contrato de prestación de
          servicios profesionales.
        </p>
      </div>
    </footer>
  );
}
