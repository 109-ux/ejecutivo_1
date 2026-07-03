"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Constantes legales editables (valores estimados 2026)             */
/* ------------------------------------------------------------------ */
export interface Constants {
  salarioMinimo: number; // Salario mínimo general diario (Art. 162 tope prima)
  uma: number; // Unidad de Medida y Actualización diaria
  diasAguinaldo: number; // Días mínimos de aguinaldo (Art. 87 = 15)
  primaVacacionalPct: number; // % prima vacacional (Art. 80 = 25)
}

// Proyección 2026 — editables en la UI.
// Salario mínimo: ~12% sobre $279.81 (2025) ≈ $313.39
// UMA: ~4.5% sobre $113.64 (2025) ≈ $119.04
export const DEFAULTS_2026: Constants = {
  salarioMinimo: 313.39,
  uma: 119.04,
  diasAguinaldo: 15,
  primaVacacionalPct: 25,
};

interface Ctx {
  c: Constants;
  update: (patch: Partial<Constants>) => void;
}

const CalculadorasCtx = createContext<Ctx>({
  c: DEFAULTS_2026,
  update: () => {},
});

export function CalculadorasProvider({ children }: { children: ReactNode }) {
  const [c, setC] = useState<Constants>(DEFAULTS_2026);
  return (
    <CalculadorasCtx.Provider
      value={{ c, update: (patch) => setC((prev) => ({ ...prev, ...patch })) }}
    >
      {children}
    </CalculadorasCtx.Provider>
  );
}

export function useConstants() {
  return useContext(CalculadorasCtx);
}

/* ------------------------------------------------------------------ */
/*  Utilidades                                                        */
/* ------------------------------------------------------------------ */
export const formatMXN = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(isFinite(n) && n > 0 ? n : 0);

// Días de vacaciones por año de servicio — LFT Art. 76 (reforma dic-2022).
// Fórmula: 12 + 2 × años (año 1=14, 2=16, 3=18, 4=20, 5=22, 10=32, 15=42)
// Retorna 0 si aún no se cumple 1 año de servicio.
export function vacationDays(years: number): number {
  const y = Math.floor(years);
  if (y < 1) return 0;
  return 12 + 2 * y;
}

// Parsea un string a número seguro (≥0, finito).
// Elimina separadores de miles (comas) y acepta punto decimal.
export function parseNum(s: string): number {
  if (typeof s !== "string") return 0;
  const cleaned = s.trim().replace(/,/g, "");
  const n = parseFloat(cleaned);
  return isFinite(n) && n >= 0 ? n : 0;
}

export function parseNum2(s: string): number {
  if (typeof s !== "string") return 0;
  const n = parseFloat(s.trim());
  return isFinite(n) && n >= 0 ? n : 0;
}

/* ------------------------------------------------------------------ */
/*  Componentes de UI compartidos                                     */
/* ------------------------------------------------------------------ */
export function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  suffix,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  suffix?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(suffix && "pr-20")}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
            {suffix}
          </span>
        )}
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ResultRow({
  label,
  value,
  hint,
  highlight,
}: {
  label: string;
  value: string;
  hint?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 rounded-lg px-4 py-3",
        highlight
          ? "border bg-gold/10"
          : "bg-background/40"
      )}
      style={highlight ? { borderColor: "color-mix(in oklch, var(--gold) 35%, transparent)" } : undefined}
    >
      <div className="min-w-0">
        <p
          className={cn(
            "text-sm",
            highlight ? "font-semibold text-navy" : "text-foreground/80"
          )}
        >
          {label}
        </p>
        {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      </div>
      <p
        className={cn(
          "shrink-0 font-serif tabular-nums",
          highlight ? "text-lg font-bold text-navy" : "text-base font-semibold"
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function Disclaimer({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-border/60 bg-background/30 p-3 text-xs text-muted-foreground">
      <span className="mt-0.5 size-1.5 shrink-0 rounded-full" style={{ background: "var(--gold)" }} />
      <span>{children}</span>
    </p>
  );
}
