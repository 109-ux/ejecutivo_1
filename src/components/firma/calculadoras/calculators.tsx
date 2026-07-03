"use client";

import { useState } from "react";
import {
  Field,
  ResultRow,
  Disclaimer,
  useConstants,
  formatMXN,
  vacationDays,
  parseNum,
  parseNum2,
} from "./shared";

/* ================================================================== */
/*  1. Aguinaldo — LFT Art. 87                                        */
/* ================================================================== */
export function CalcAguinaldo() {
  const { c } = useConstants();
  const [salario, setSalario] = useState("");
  const [dias, setDias] = useState("");

  const sd = parseNum(salario);
  const d = parseNum(dias);
  const monto = (d / 365) * c.diasAguinaldo * sd;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="ag-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="ag-dias"
          label="Días trabajados en el año"
          value={dias}
          onChange={setDias}
          placeholder="365"
          suffix="días"
          hint="Días efectivamente trabajados en el año calendario."
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label={`Aguinaldo proporcional (${c.diasAguinaldo} días)`}
          value={formatMXN(monto)}
          hint={`(días trabajados ÷ 365) × ${c.diasAguinaldo} × salario diario`}
          highlight
        />
        <Disclaimer>
          Mínimo legal: 15 días de salario (Art. 87 LFT). Si su contrato otorga
          más días, ajuste el valor en &ldquo;Ajustar valores&rdquo;.
        </Disclaimer>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  2. Vacaciones y Prima Vacacional — LFT Art. 76 y 80              */
/* ================================================================== */
export function CalcVacaciones() {
  const { c } = useConstants();
  const [salario, setSalario] = useState("");
  const [anios, setAnios] = useState("");

  const sd = parseNum(salario);
  const years = Math.floor(parseNum2(anios));
  const vacDays = vacationDays(years);
  const vacMonto = vacDays * sd;
  const primaPct = c.primaVacacionalPct / 100;
  const prima = vacMonto * primaPct;
  const total = vacMonto + prima;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="vac-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="vac-anios"
          label="Años de antigüedad"
          value={anios}
          onChange={setAnios}
          placeholder="3"
          suffix="años"
          hint="Reforma LFT Art. 76 (dic-2022): año 1 = 14 días, aumenta 2 días cada año."
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label="Días de vacaciones correspondientes"
          value={`${vacDays} días`}
          hint={
            years < 1
              ? "Se requiere al menos 1 año de servicio para tener vacaciones."
              : `Fórmula: 12 + 2 × ${years} = ${vacDays} días`
          }
        />
        <ResultRow
          label="Monto de vacaciones"
          value={formatMXN(vacMonto)}
          hint={`${vacDays} × salario diario`}
        />
        <ResultRow
          label={`Prima vacacional (${c.primaVacacionalPct}%)`}
          value={formatMXN(prima)}
          hint="Art. 80 LFT — mínimo 25% sobre vacaciones"
        />
        <ResultRow
          label="Total vacaciones + prima"
          value={formatMXN(total)}
          highlight
        />
      </div>
    </div>
  );
}

/* ================================================================== */
/*  3. Finiquito (renuncia voluntaria)                                */
/* ================================================================== */
export function CalcFiniquito() {
  const { c } = useConstants();
  const [salario, setSalario] = useState("");
  const [anios, setAnios] = useState("");
  const [diasAnio, setDiasAnio] = useState("");

  const sd = parseNum(salario);
  const years = Math.floor(parseNum2(anios));
  const daysYear = parseNum(diasAnio);

  // Aguinaldo proporcional (Art. 87)
  const aguinaldo = (daysYear / 365) * c.diasAguinaldo * sd;
  // Vacaciones proporcionales del año en curso (Art. 76)
  const vacDays = vacationDays(years);
  const vacProp = (daysYear / 365) * vacDays * sd;
  // Prima vacacional (Art. 80)
  const primaVac = vacProp * (c.primaVacacionalPct / 100);
  // Prima de antigüedad (Art. 162) — sólo si ≥15 años, tope 2×SM
  const aplicaPrima = years >= 15;
  const topePrima = 2 * c.salarioMinimo;
  const salarioParaPrima = Math.min(sd, topePrima);
  const primaAntig = aplicaPrima ? years * 12 * salarioParaPrima : 0;

  const total = aguinaldo + vacProp + primaVac + primaAntig;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="fin-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="fin-anios"
          label="Años de antigüedad"
          value={anios}
          onChange={setAnios}
          placeholder="5"
          suffix="años"
        />
        <Field
          id="fin-dias"
          label="Días trabajados del año en curso"
          value={diasAnio}
          onChange={setDiasAnio}
          placeholder="180"
          suffix="días"
          hint="Días desde el aniversario hasta la fecha de renuncia."
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label="Aguinaldo proporcional"
          value={formatMXN(aguinaldo)}
          hint={`(días ÷ 365) × ${c.diasAguinaldo} × salario`}
        />
        <ResultRow
          label="Vacaciones proporcionales"
          value={formatMXN(vacProp)}
          hint={`(días ÷ 365) × ${vacDays} días × salario`}
        />
        <ResultRow
          label={`Prima vacacional (${c.primaVacacionalPct}%)`}
          value={formatMXN(primaVac)}
        />
        <ResultRow
          label="Prima de antigüedad"
          value={formatMXN(primaAntig)}
          hint={
            aplicaPrima
              ? `${years} × 12 × $${salarioParaPrima.toFixed(2)} (tope 2×SM)`
              : "Aplica sólo con 15+ años (Art. 162)"
          }
        />
        <ResultRow
          label="Total finiquito"
          value={formatMXN(total)}
          highlight
        />
        <Disclaimer>
          Calculado para renuncia voluntaria. La prima de antigüedad procede
          únicamente con 15 o más años de servicio.
        </Disclaimer>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  4. Indemnización (despido injustificado) — Art. 50, 89, 162      */
/* ================================================================== */
export function CalcIndemnizacion() {
  const { c } = useConstants();
  const [salario, setSalario] = useState("");
  const [anios, setAnios] = useState("");
  const [diasCaidos, setDiasCaidos] = useState("");

  const sd = parseNum(salario);
  const years = Math.floor(parseNum2(anios));
  const caidos = Math.min(parseNum(diasCaidos), 365); // tope 12 meses (reforma 2019)

  // 3 meses de salario (Art. 50-II) — sin tope desde 2019
  const tresMeses = 90 * sd;
  // 20 días por año (Art. 89) — sin tope desde 2019
  const veinteDias = years * 20 * sd;
  // Prima de antigüedad (Art. 162) — tope 2×SM, todo trabajador
  const topePrima = 2 * c.salarioMinimo;
  const salarioParaPrima = Math.min(sd, topePrima);
  const primaAntig = years * 12 * salarioParaPrima;
  // Salarios caídos (Art. 48) — tope 12 meses
  const salariosCaidos = caidos * sd;

  const total = tresMeses + veinteDias + primaAntig + salariosCaidos;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="ind-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="ind-anios"
          label="Años de antigüedad"
          value={anios}
          onChange={setAnios}
          placeholder="5"
          suffix="años"
        />
        <Field
          id="ind-caidos"
          label="Días desde el despido (salarios caídos)"
          value={diasCaidos}
          onChange={setDiasCaidos}
          placeholder="60"
          suffix="días"
          hint="Tope legal: 12 meses (365 días) — reforma 2019."
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label="3 meses de salario"
          value={formatMXN(tresMeses)}
          hint="90 × salario diario (Art. 50-II)"
        />
        <ResultRow
          label="20 días por año de servicio"
          value={formatMXN(veinteDias)}
          hint={`${years} × 20 × salario (Art. 89)`}
        />
        <ResultRow
          label="Prima de antigüedad"
          value={formatMXN(primaAntig)}
          hint={`${years} × 12 × $${salarioParaPrima.toFixed(2)} (tope 2×SM)`}
        />
        <ResultRow
          label="Salarios caídos"
          value={formatMXN(salariosCaidos)}
          hint={`${caidos} días × salario (Art. 48)`}
        />
        <ResultRow
          label="Total indemnización"
          value={formatMXN(total)}
          highlight
        />
        <Disclaimer>
          La reforma de 2019 eliminó el tope salarial para los 3 meses y los 20
          días; se calculan sobre el salario real. La prima mantiene el tope de
          2× salario mínimo.
        </Disclaimer>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  5. Horas extra — LFT Art. 66, 67, 68                             */
/* ================================================================== */
export function CalcHorasExtra() {
  const [salario, setSalario] = useState("");
  const [horas, setHoras] = useState("");

  const sd = parseNum(salario);
  const h = parseNum(horas);
  const salarioHora = sd / 8; // jornada de 8 horas (Art. 61)

  // Art. 67: primeras 9 horas/semana al doble; Art. 68: excedente al triple
  const dobles = Math.min(h, 9);
  const triples = Math.max(0, h - 9);
  const montoDobles = dobles * 2 * salarioHora;
  const montoTriples = triples * 3 * salarioHora;
  const total = montoDobles + montoTriples;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="he-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="he-horas"
          label="Horas extra en la semana"
          value={horas}
          onChange={setHoras}
          placeholder="6"
          suffix="horas"
          hint="Máximo legal: 9 horas/semana (Art. 66). El excedente está prohibido."
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label="Salario por hora"
          value={formatMXN(salarioHora)}
          hint="salario diario ÷ 8 (jornada Art. 61)"
        />
        <ResultRow
          label={`${dobles} horas al doble`}
          value={formatMXN(montoDobles)}
          hint="Art. 67 — primeras 9 horas/semana"
        />
        {triples > 0 && (
          <ResultRow
            label={`${triples} horas al triple`}
            value={formatMXN(montoTriples)}
            hint="Art. 68 — excedente de 9 horas"
          />
        )}
        <ResultRow
          label="Total horas extra (semana)"
          value={formatMXN(total)}
          highlight
        />
      </div>
    </div>
  );
}

/* ================================================================== */
/*  6. Pensión alimenticia (estimador referencial)                   */
/* ================================================================== */
export function CalcPensionAlimenticia() {
  const [ingreso, setIngreso] = useState("");
  const [hijos, setHijos] = useState("");

  const neto = parseNum(ingreso);
  const rawHijos = Math.floor(parseNum2(hijos));
  const n = Math.min(Math.max(rawHijos, 0), 8);
  const sinHijos = n < 1;

  // Referencia común en tribunales: 15%-25% por hijo, tope 50%
  const pctMin = sinHijos ? 0 : Math.min(n * 0.15, 0.5);
  const pctMax = sinHijos ? 0 : Math.min(n * 0.25, 0.5);
  const montoMin = neto * pctMin;
  const montoMax = neto * pctMax;
  const sugerido = (montoMin + montoMax) / 2;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="pa-ingreso"
          label="Ingreso mensual neto del obligado"
          value={ingreso}
          onChange={setIngreso}
          placeholder="25000"
          suffix="MXN"
        />
        <Field
          id="pa-hijos"
          label="Número de hijos beneficiarios"
          value={hijos}
          onChange={setHijos}
          placeholder="2"
          suffix="hijos"
        />
      </div>
      <div className="space-y-2">
        {sinHijos ? (
          <ResultRow
            label="Pensión alimenticia"
            value="$0.00"
            hint="Indique al menos 1 hijo beneficiario para calcular el estimado."
            highlight
          />
        ) : (
          <div className="space-y-2">
            <ResultRow
              label="Rango mínimo estimado"
              value={formatMXN(montoMin)}
              hint={`${(pctMin * 100).toFixed(0)}% del ingreso (15% por hijo)`}
            />
            <ResultRow
              label="Rango máximo estimado"
              value={formatMXN(montoMax)}
              hint={`${(pctMax * 100).toFixed(0)}% del ingreso (25% por hijo, tope 50%)`}
            />
            <ResultRow
              label="Pensión sugerida (punto medio)"
              value={formatMXN(sugerido)}
              highlight
            />
          </div>
        )}
        <Disclaimer>
          Estimación referencial. El juez fija el monto según las necesidades
          del menor, la capacidad económica de ambos padres y los gastos
          demostrados. No sustituye asesoría legal personalizada.
        </Disclaimer>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  7. IMSS — Semanas cotizadas y edad de retiro (LSS 1997)          */
/* ================================================================== */
export function CalcImss() {
  const [semanas, setSemanas] = useState("");
  const [edad, setEdad] = useState("");
  const [porAnio, setPorAnio] = useState("52");

  const sem = Math.floor(parseNum2(semanas));
  const age = Math.floor(parseNum2(edad));
  const perYear = Math.max(1, Math.floor(parseNum2(porAnio)));

  // LSS 1997 — Art. 154 (vejez: 750 semanas, 65 años), Art. 145 (cesantía: 1250, 60 años)
  const VEJEZ_SEM = 750;
  const CESANTIA_SEM = 1250;

  const semFaltanVejez = Math.max(0, VEJEZ_SEM - sem);
  const aniosParaVejez = Math.ceil(semFaltanVejez / perYear);
  const edadVejez = age + aniosParaVejez;
  const cualificaVejez = sem >= VEJEZ_SEM && age >= 65;

  const semFaltanCes = Math.max(0, CESANTIA_SEM - sem);
  const aniosParaCes = Math.ceil(semFaltanCes / perYear);
  const edadCes = age + aniosParaCes;
  const cualificaCes = sem >= CESANTIA_SEM && age >= 60;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <Field
          id="im-semanas"
          label="Semanas cotizadas actuales"
          value={semanas}
          onChange={setSemanas}
          placeholder="500"
          suffix="semanas"
        />
        <Field
          id="im-edad"
          label="Edad actual"
          value={edad}
          onChange={setEdad}
          placeholder="45"
          suffix="años"
        />
        <Field
          id="im-anio"
          label="Semanas que cotiza por año"
          value={porAnio}
          onChange={setPorAnio}
          placeholder="52"
          suffix="sem/año"
        />
      </div>
      <div className="space-y-2">
        <ResultRow
          label="Pensión por vejez (65 años)"
          value={cualificaVejez ? "Cualifica" : "En proceso"}
          hint={
            cualificaVejez
              ? `Cumple ${VEJEZ_SEM} semanas y 65 años`
              : `Faltan ${semFaltanVejez} semanas · edad estimada ${edadVejez} años`
          }
          highlight={cualificaVejez}
        />
        <ResultRow
          label="Cesantía en edad avanzada (60 años)"
          value={cualificaCes ? "Cualifica" : "En proceso"}
          hint={
            cualificaCes
              ? `Cumple ${CESANTIA_SEM} semanas y 60 años`
              : `Faltan ${semFaltanCes} semanas · edad estimada ${edadCes} años`
          }
          highlight={cualificaCes}
        />
        <Disclaimer>
          Referencia según Ley del Seguro Social 1997. El monto de la pensión
          depende del saldo de su cuenta individual, cuota social y rendimientos.
          Solicite una consulta para un cálculo personalizado.
        </Disclaimer>
      </div>
    </div>
  );
}
