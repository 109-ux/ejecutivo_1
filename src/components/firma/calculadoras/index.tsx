"use client";

import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Settings2, Calculator } from "lucide-react";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { StickySection } from "../sticky-section";
import {
  CalculadorasProvider,
  useConstants,
  DEFAULTS_2026,
  formatMXN,
} from "./shared";
import {
  CalcAguinaldo,
  CalcVacaciones,
  CalcFiniquito,
  CalcIndemnizacion,
  CalcHorasExtra,
  CalcPensionAlimenticia,
  CalcImss,
} from "./calculators";

const TABS = [
  { value: "aguinaldo", label: "Aguinaldo" },
  { value: "vacaciones", label: "Vacaciones" },
  { value: "finiquito", label: "Finiquito" },
  { value: "indemnizacion", label: "Despido" },
  { value: "horas", label: "Horas extra" },
  { value: "pension", label: "Pensión" },
  { value: "imss", label: "IMSS" },
];

function ConstantsEditor() {
  const { c, update } = useConstants();
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-xl border border-border/60 bg-background/40"
    >
      <CollapsibleTrigger className="flex w-full items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-navy transition-colors hover:bg-background/30">
        <span className="flex items-center gap-2">
          <Settings2 className="size-4" style={{ color: "var(--gold)" }} />
          Ajustar valores legales (2026)
        </span>
        <ChevronDown
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="grid gap-4 border-t border-border/60 p-4 sm:grid-cols-2">
          <ConstantField
            label="Salario mínimo general diario"
            value={c.salarioMinimo}
            onChange={(v) => update({ salarioMinimo: v })}
            hint={`Tope prima: ${formatMXN(2 * c.salarioMinimo)}/día`}
          />
          <ConstantField
            label="UMA diaria"
            value={c.uma}
            onChange={(v) => update({ uma: v })}
            hint="Unidad de Medida y Actualización"
          />
          <ConstantField
            label="Días de aguinaldo"
            value={c.diasAguinaldo}
            onChange={(v) => update({ diasAguinaldo: v })}
            hint="Mínimo legal: 15 (Art. 87)"
          />
          <ConstantField
            label="Prima vacacional (%)"
            value={c.primaVacacionalPct}
            onChange={(v) => update({ primaVacacionalPct: v })}
            hint="Mínimo legal: 25% (Art. 80)"
          />
          <button
            type="button"
            onClick={() =>
              update({
                salarioMinimo: DEFAULTS_2026.salarioMinimo,
                uma: DEFAULTS_2026.uma,
                diasAguinaldo: DEFAULTS_2026.diasAguinaldo,
                primaVacacionalPct: DEFAULTS_2026.primaVacacionalPct,
              })
            }
            className="sm:col-span-2 rounded-lg border border-border/60 px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-navy"
          >
            Restablecer valores 2026 (estimados)
          </button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function ConstantField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <label className="space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      <input
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={(e) => {
          const n = parseFloat(e.target.value);
          onChange(isFinite(n) && n >= 0 ? n : 0);
        }}
        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
      />
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function Calculadoras() {
  return (
    <StickySection
      id="calculadoras"
      zIndex={8}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-3 flex justify-center">
            <span
              className="flex size-12 items-center justify-center rounded-xl"
              style={{
                background: "color-mix(in oklch, var(--gold) 14%, transparent)",
              }}
            >
              <Calculator
                className="size-6"
                style={{ color: "var(--gold)" }}
                strokeWidth={1.5}
              />
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <SectionHeading
            eyebrow="Calculadoras laborales"
            title="Calcule sus prestaciones al instante"
            description="Herramientas basadas en la Ley Federal del Trabajo y el Seguro Social, calibradas a 2026. Resultados referenciales para orientar sus decisiones."
          />
        </Reveal>

        <CalculadorasProvider>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <Tabs defaultValue="aguinaldo" className="w-full">
                <TabsList className="flex w-full flex-wrap justify-start gap-1 bg-background/40 p-1.5 h-auto">
                  {TABS.map((t) => (
                    <TabsTrigger
                      key={t.value}
                      value={t.value}
                      className="text-xs font-medium data-[state=active]:bg-gold data-[state=active]:text-navy sm:text-sm"
                    >
                      {t.label}
                    </TabsTrigger>
                  ))}
                </TabsList>

                <TabsContent
                  value="aguinaldo"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcAguinaldo />
                </TabsContent>
                <TabsContent
                  value="vacaciones"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcVacaciones />
                </TabsContent>
                <TabsContent
                  value="finiquito"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcFiniquito />
                </TabsContent>
                <TabsContent
                  value="indemnizacion"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcIndemnizacion />
                </TabsContent>
                <TabsContent
                  value="horas"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcHorasExtra />
                </TabsContent>
                <TabsContent
                  value="pension"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcPensionAlimenticia />
                </TabsContent>
                <TabsContent
                  value="imss"
                  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
                >
                  <CalcImss />
                </TabsContent>
              </Tabs>

              <div className="mt-5">
                <ConstantsEditor />
              </div>

              <p className="mt-5 text-center text-xs text-muted-foreground">
                Los resultados son orientativos y no constituyen asesoría legal.
                Para un cálculo exacto según su situación,{" "}
                <a
                  href="#contacto"
                  className="font-medium underline-offset-4 hover:underline"
                  style={{ color: "var(--navy)" }}
                >
                  solicite una consulta con nuestros abogados
                </a>
                .
              </p>
            </div>
          </Reveal>
        </CalculadorasProvider>
      </div>
    </StickySection>
  );
}
