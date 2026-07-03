"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";
import { StickySection } from "./sticky-section";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Teléfono",
    value: "+52 55 1234 5678",
    href: "tel:+525512345678",
  },
  {
    icon: Mail,
    label: "Correo",
    value: "contacto@mendoza-abogados.com",
    href: "mailto:contacto@mendoza-abogados.com",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Av. Reforma 285, Piso 12, Ciudad de México",
    href: "https://maps.google.com/?q=Av+Reforma+285+CDMX",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun a Vie · 9:00 — 19:00",
  },
];

const AREAS = [
  "Derecho Penal",
  "Derecho Civil",
  "Derecho Mercantil",
  "Derecho Laboral",
  "Derecho Familiar",
  "Derecho Administrativo",
  "Otra materia",
];

export function Contacto() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (!data.nombre || !data.correo || !data.mensaje) {
      toast({
        variant: "destructive",
        title: "Faltan campos obligatorios",
        description: "Por favor complete nombre, correo y mensaje.",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Error en el envío");
      setSent(true);
      form.reset();
      toast({
        title: "Mensaje enviado correctamente",
        description:
          "Gracias por contactarnos. Le responderemos en un plazo máximo de 24 horas hábiles.",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "No se pudo enviar el mensaje",
        description:
          "Ocurrió un error. Intente nuevamente o escríbanos por WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <StickySection
      id="contacto"
      zIndex={9}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: info */}
          <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8" style={{ background: "var(--gold)" }} />
              <span
                className="text-xs font-semibold uppercase tracking-[0.25em]"
                style={{ color: "var(--gold)" }}
              >
                Contacto
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-navy sm:text-4xl">
              Hablemos de su caso
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Cada situación es distinta. Cuéntenos brevemente lo que necesita y un
              abogado de nuestro equipo le contactará para una primera consulta sin
              compromiso.
            </p>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/525512345678?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-emerald-400/50 hover:shadow-md"
            >
              <span className="flex size-12 items-center justify-center rounded-lg bg-emerald-500/10">
                <MessageCircle className="size-6 text-emerald-600" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-serif text-base font-semibold text-navy">
                  Escríbanos por WhatsApp
                </span>
                <span className="text-sm text-muted-foreground">
                  Respuesta inmediata en horario hábil
                </span>
              </span>
            </a>

            {/* Contact info list */}
            <dl className="mt-8 space-y-4">
              {CONTACT_INFO.map((item) => {
                const content = (
                  <div className="flex items-start gap-4">
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-lg"
                      style={{
                        background:
                          "color-mix(in oklch, var(--gold) 12%, transparent)",
                      }}
                    >
                      <item.icon
                        className="size-5"
                        style={{ color: "var(--gold)" }}
                        strokeWidth={1.75}
                      />
                    </span>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-navy">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
                return (
                  <div key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="block transition-opacity hover:opacity-70"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </dl>
          </Reveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
            <div className="geo-cut glass relative overflow-hidden p-6 shadow-sm sm:p-8">
              {sent ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span
                    className="flex size-16 items-center justify-center rounded-full"
                    style={{
                      background:
                        "color-mix(in oklch, var(--gold) 15%, transparent)",
                    }}
                  >
                    <CheckCircle2
                      className="size-8"
                      style={{ color: "var(--gold)" }}
                      strokeWidth={1.5}
                    />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-navy">
                    Hemos recibido su mensaje
                  </h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                    Gracias por confiar en nosotros. Un abogado de nuestro equipo le
                    contactará en un plazo máximo de 24 horas hábiles.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => setSent(false)}
                  >
                    Enviar otro mensaje
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-sm font-medium">
                        Nombre completo <span style={{ color: "var(--gold)" }}>*</span>
                      </Label>
                      <Input
                        id="nombre"
                        name="nombre"
                        placeholder="Su nombre"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono" className="text-sm font-medium">
                        Teléfono
                      </Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        placeholder="+52 ..."
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="correo" className="text-sm font-medium">
                      Correo electrónico <span style={{ color: "var(--gold)" }}>*</span>
                    </Label>
                    <Input
                      id="correo"
                      name="correo"
                      type="email"
                      placeholder="usted@correo.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="area" className="text-sm font-medium">
                      Área de interés
                    </Label>
                    <Select name="area">
                      <SelectTrigger id="area" className="w-full">
                        <SelectValue placeholder="Seleccione una materia" />
                      </SelectTrigger>
                      <SelectContent>
                        {AREAS.map((a) => (
                          <SelectItem key={a} value={a}>
                            {a}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mensaje" className="text-sm font-medium">
                      Cuéntenos su caso <span style={{ color: "var(--gold)" }}>*</span>
                    </Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      placeholder="Describa brevemente su situación. Toda la información es confidencial."
                      required
                      rows={5}
                      className="resize-none"
                    />
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Al enviar este formulario acepta nuestra política de
                    confidencialidad. Su información no será compartida con terceros.
                  </p>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full bg-gold text-navy hover:opacity-90 sm:w-auto"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        Solicitar consulta
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
            </Reveal>
          </div>
        </div>
      </div>
    </StickySection>
  );
}
