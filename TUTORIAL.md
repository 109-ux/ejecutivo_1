# Tutorial del Proyecto — Mendoza & Asociados

Guía completa para entender la estructura, modificar el contenido, y agregar/quitar/reordenar secciones y calculadoras.

---

## 1. Estructura del código

```
mendoza-abogados/
├── src/
│   ├── app/                          # App Router de Next.js
│   │   ├── layout.tsx                # Layout raíz: fuentes, metadatos SEO, ThemeProvider
│   │   ├── page.tsx                  # Página única: importa y ordena todas las secciones
│   │   ├── globals.css               # Sistema de color, glass, formas geométricas, tema
│   │   └── api/
│   │       ├── route.ts              # Endpoint de prueba (GET /api)
│   │       └── contact/route.ts      # POST /api/contact — procesa el formulario
│   │
│   ├── components/
│   │   ├── theme-provider.tsx        # Wrapper de next-themes (modo día/noche)
│   │   ├── ui/                       # Componentes shadcn/ui (NO editar salvo necesidad)
│   │   │   ├── button.tsx, input.tsx, tabs.tsx, accordion.tsx, sheet.tsx,
│   │   │   │   select.tsx, label.tsx, textarea.tsx, collapsible.tsx, ...
│   │   │   └── (40+ componentes Radix)
│   │   │
│   │   └── firma/                    # ⭐ COMPONENTES DEL DESPACHO (aquí trabajas tú)
│   │       ├── navbar.tsx            # Barra superior fija + menú móvil + toggle tema
│   │       ├── hero.tsx              # Sección 1: titular + 2 CTAs + stats
│   │       ├── sobre.tsx             # Sección 2: "Sobre el despacho" + 5 valores
│   │       ├── areas.tsx             # Sección 3: 6 áreas de práctica (tarjetas geométricas)
│   │       ├── metodologia.tsx       # Sección 4: 5 pasos del proceso
│   │       ├── por-que.tsx           # Sección 5: "Por qué elegirnos" + 5 razones
│   │       ├── testimonios.tsx       # Sección 6: 3 testimonios + 3 casos
│   │       ├── faq.tsx               # Sección 7: 6 preguntas (accordion)
│   │       ├── calculadoras/         # Sección 8: calculadoras laborales ⭐
│   │       │   ├── index.tsx         #   Contenedor: Tabs + editor de constantes
│   │       │   ├── shared.tsx        #   Constantes 2026, utils, componentes Field/ResultRow
│   │       │   └── calculators.tsx   #   Las 7 calculadoras
│   │       ├── contacto.tsx          # Sección 9: formulario + WhatsApp + datos
│   │       ├── footer.tsx            # Pie de página
│   │       ├── section-heading.tsx   # Componente reutilizable: eyebrow + título + desc
│   │       ├── sticky-section.tsx    # Wrapper: efecto de páginas apiladas al scroll
│   │       ├── reveal.tsx            # Animación Framer Motion al entrar en viewport
│   │       └── mode-toggle.tsx       # Botón sol/luna (modo día/noche)
│   │
│   ├── hooks/
│   │   ├── use-toast.ts              # Notificaciones toast
│   │   └── use-mobile.ts             # Detección de móvil
│   │
│   └── lib/
│       ├── utils.ts                  # cn() — merge de clases Tailwind
│       └── db.ts                     # Cliente Prisma (no usado actualmente)
│
├── prisma/schema.prisma              # Esquema de base de datos (vacío por defecto)
├── public/                           # Logo SVG, robots.txt
├── package.json                      # Dependencias y scripts
├── tailwind.config.ts, postcss.config.mjs, components.json
├── tsconfig.json, eslint.config.mjs, next.config.ts
└── Caddyfile                         # Gateway
```

### ¿Dónde encuentro cada cosa?

| Quiero cambiar... | Abro este archivo |
|---|---|
| El logo o enlaces del menú | `src/components/firma/navbar.tsx` (constante `NAV_LINKS`) |
| El título o subtítulo del Hero | `src/components/firma/hero.tsx` |
| Los valores del despacho | `src/components/firma/sobre.tsx` (constante `VALUES`) |
| Las áreas de práctica | `src/components/firma/areas.tsx` (constante `PRACTICE_AREAS`) |
| Los pasos de la metodología | `src/components/firma/metodologia.tsx` (constante `STEPS`) |
| Las razones "por qué elegirnos" | `src/components/firma/por-que.tsx` (constante `REASONS`) |
| Los testimonios | `src/components/firma/testimonios.tsx` (constantes `TESTIMONIALS`, `CASES`) |
| Las preguntas frecuentes | `src/components/firma/faq.tsx` (constante `FAQS`) |
| **Las calculadoras** | `src/components/firma/calculadoras/calculators.tsx` |
| **Los valores legales 2026** | `src/components/firma/calculadoras/shared.tsx` (`DEFAULTS_2026`) |
| El formulario de contacto | `src/components/firma/contacto.tsx` |
| El teléfono/correo/dirección | `src/components/firma/contacto.tsx` (constante `CONTACT_INFO`) y `footer.tsx` |
| Los colores / tipografías | `src/app/globals.css` |
| Metadatos SEO (title, description) | `src/app/layout.tsx` |
| El orden de las secciones | `src/app/page.tsx` |

---

## 2. Cómo agregar, quitar o reordenar una SECCIÓN

Todas las secciones están listadas en **`src/app/page.tsx`** en orden. El archivo es muy simple:

```tsx
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />          {/* zIndex 1 */}
        <Sobre />         {/* zIndex 2 */}
        <Areas />         {/* zIndex 3 */}
        <Metodologia />   {/* zIndex 4 */}
        <PorQue />        {/* zIndex 5 */}
        <Testimonios />   {/* zIndex 6 */}
        <Faq />           {/* zIndex 7 */}
        <Calculadoras />  {/* zIndex 8 */}
        <Contacto />      {/* zIndex 9 */}
      </main>
      <Footer />
    </div>
  );
}
```

### Reordenar
Corta y pega la línea de la sección donde quieras. **Importante:** cada sección tiene un `zIndex` que debe ser creciente de arriba hacia abajo (para que la de abajo se superponga a la de arriba). El `zIndex` se define dentro de cada archivo de sección:

```tsx
// Ejemplo en sobre.tsx
<StickySection id="despacho" zIndex={2} ...>
```

Si reordenas, actualiza los `zIndex` para que sigan aumentando en el nuevo orden (1, 2, 3, …).

### Quitar
Borra la línea en `page.tsx` y, si quieres, elimina el archivo del componente. También quita el enlace del menú en `navbar.tsx` (constante `NAV_LINKS`).

### Agregar una sección nueva
1. Crea `src/components/firma/mi-seccion.tsx` copiando la estructura de una existente (por ejemplo `faq.tsx`).
2. Usa `<StickySection>` como wrapper con un `zIndex` nuevo (ej. `10`) y clase `glass` para la textura.
3. Importa y añade `<MiSeccion />` en `page.tsx` donde corresponda.
4. Añade un enlace a `NAV_LINKS` en `navbar.tsx` con `href="#mi-seccion"`.

Plantilla mínima:
```tsx
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { StickySection } from "./sticky-section";

export function MiSeccion() {
  return (
    <StickySection
      id="mi-seccion"
      zIndex={10}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Mi sección"
            title="Título de mi sección"
            description="Descripción opcional."
          />
        </Reveal>
        {/* Tu contenido aquí */}
      </div>
    </StickySection>
  );
}
```

---

## 3. Cómo agregar, quitar o reordenar una CALCULADORA

Las calculadoras viven en **`src/components/firma/calculadoras/`**. Hay 3 archivos:

| Archivo | Para qué sirve |
|---|---|
| `shared.tsx` | Constantes legales editables (salario mínimo, UMA, etc.), utilidades (`formatMXN`, `vacationDays`, `parseNum`), y componentes reutilizables (`Field`, `ResultRow`, `Disclaimer`). |
| `calculators.tsx` | Las 7 calculadoras como funciones exportadas (`CalcAguinaldo`, `CalcVacaciones`, etc.). |
| `index.tsx` | El contenedor: define las pestañas, las renderiza en `<Tabs>`, e incluye el editor de constantes. |

### 3.1 Agregar una calculadora nueva

**Paso 1 — Crea la función en `calculators.tsx`**

Copia esta plantilla y personaliza:

```tsx
export function CalcMiCalculadora() {
  const { c } = useConstants();          // accede a constantes legales
  const [salario, setSalario] = useState("");
  const [anios, setAnios] = useState("");

  // Cálculos (usa parseNum para evitar NaN)
  const sd = parseNum(salario);
  const years = Math.floor(parseNum2(anios));
  const resultado = sd * years * 10;     // tu fórmula

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Columna izquierda: inputs */}
      <div className="space-y-4">
        <Field
          id="mi-salario"
          label="Salario diario"
          value={salario}
          onChange={setSalario}
          placeholder="500.00"
          suffix="MXN"
        />
        <Field
          id="mi-anios"
          label="Años"
          value={anios}
          onChange={setAnios}
          placeholder="5"
          suffix="años"
          hint="Texto de ayuda opcional."
        />
      </div>

      {/* Columna derecha: resultados */}
      <div className="space-y-2">
        <ResultRow
          label="Resultado parcial"
          value={formatMXN(resultado / 2)}
          hint="Explicación de la fórmula"
        />
        <ResultRow
          label="Total"
          value={formatMXN(resultado)}
          highlight                          // resalta en dorado
        />
        <Disclaimer>
          Nota legal referencial.
        </Disclaimer>
      </div>
    </div>
  );
}
```

**Paso 2 — Registra la pestaña en `index.tsx`**

Añade una entrada al arreglo `TABS` (línea ~24):

```tsx
const TABS = [
  { value: "aguinaldo", label: "Aguinaldo" },
  { value: "vacaciones", label: "Vacaciones" },
  // ... otras ...
  { value: "mi-calc", label: "Mi calculadora" },   // ← añade esto
];
```

**Paso 3 — Añade el contenido de la pestaña**

En `index.tsx`, dentro del `<CalculadorasProvider>`, añade un `<TabsContent>`:

```tsx
<TabsContent
  value="mi-calc"
  className="mt-6 rounded-2xl border border-border/50 bg-background/30 p-5 sm:p-6"
>
  <CalcMiCalculadora />
</TabsContent>
```

Y no olvides el import arriba:
```tsx
import {
  CalcAguinaldo,
  // ...
  CalcMiCalculadora,   // ← añade
} from "./calculators";
```

Listo. La nueva calculadora aparece como pestaña.

### 3.2 Quitar una calculadora

1. Borra su entrada del arreglo `TABS` en `index.tsx`.
2. Borra su `<TabsContent>` en `index.tsx`.
3. Borra su import en `index.tsx`.
4. Borra su función exportada en `calculators.tsx` (opcional, si no la usas más).

### 3.3 Reordenar las pestañas

Solo cambia el orden de las entradas en el arreglo `TABS` en `index.tsx`. El orden del arreglo determina el orden visual de las pestañas. (No necesitas mover los `<TabsContent>` — Radix los empareja por `value`.)

### 3.4 Modificar una calculadora existente

Abre `calculators.tsx`, busca la función `CalcXxx` y edita:
- **Inputs:** añade/quita componentes `<Field>`.
- **Fórmula:** modifica las líneas de cálculo (recuerda usar `parseNum` para sanitize).
- **Resultados:** añade/quita componentes `<ResultRow>`.
- **Constantes legales:** accede vía `const { c } = useConstants()` → `c.salarioMinimo`, `c.uma`, `c.diasAguinaldo`, `c.primaVacacionalPct`.

---

## 4. Constantes legales 2026 (editables)

En `shared.tsx`, línea ~19:

```tsx
export const DEFAULTS_2026: Constants = {
  salarioMinimo: 313.39,   // Salario mínimo general diario (tope prima = 2×este)
  uma: 119.04,             // UMA diaria
  diasAguinaldo: 15,       // Art. 87 LFT
  primaVacacionalPct: 25,  // Art. 80 LFT
};
```

- Estas son **proyecciones estimadas para 2026**. Cuando el DOF publique los valores oficiales, actualiza estos números.
- El usuario también puede editarlos en vivo con el panel "Ajustar valores legales" de la UI (botón con icono de engrane).
- Para cambiar los defaults, edita este objeto. Para añadir una constante nueva, añade el campo al `interface Constants` Y al `DEFAULTS_2026`, y un `<ConstantField>` en `index.tsx` (dentro de `ConstantsEditor`).

---

## 5. Sistema de diseño (globals.css)

En `src/app/globals.css` encuentras:

- **Variables de color** (`:root` para modo día, `.dark` para noche): `--navy`, `--navy-deep`, `--gold`, `--background`, etc.
- **`.glass` / `.glass-navy` / `.glass-soft`**: efecto vidrio con textura de grano (ruido SVG) + borde de luz superior.
- **`.geo-cut`, `.geo-corner`, `.geo-hex`**: formas geométricas con `clip-path` para tarjetas.
- **`.navy-radial`**: fondo del hero (degradado navy).
- **`body::before`**: blobs de color decorativos visibles a través del glass.

### Cambiar la paleta
Edita los valores `oklch(...)` en `:root` y `.dark`. Por ejemplo, para un dorado más cobrizo:
```css
--gold: oklch(0.62 0.15 55);
```

### Cambiar tipografías
En `layout.tsx`, cambia el import de Google Fonts:
```tsx
import { Fraunces, Hanken_Grotesk } from "next/font/google";
```
Y actualiza las variables en `globals.css`:
```css
--font-sans: var(--font-hanken);
--font-serif: var(--font-fraunces);
```

---

## 6. Modo día/noche

- `ThemeProvider` (`src/components/theme-provider.tsx`) usa `next-themes` con `attribute="class"`.
- `ModeToggle` (`src/components/firma/mode-toggle.tsx`) alterna entre `light` y `dark`.
- El toggle está en el `navbar.tsx` (esquina superior derecha, desktop y móvil).
- El tema se aplica añadiendo/removiendo la clase `dark` en `<html>`.
- Para que un componente reaccione al tema, usa las variables CSS (`var(--navy)`, etc.) en lugar de colores fijos. Las variables ya cambian solas según el tema.

---

## 7. Ejecutar el proyecto localmente

```bash
# 1. Instalar dependencias
bun install        # o: npm install

# 2. Iniciar el servidor de desarrollo
bun run dev        # o: npm run dev
# Abre http://localhost:3000

# 3. Verificar código
bun run lint

# 4. (Opcional) Base de datos
bun run db:push    # aplica el schema de Prisma
```

---

## 8. Lista de verificación rápida

| Tarea | Archivo a tocar |
|---|---|
| Cambiar texto del hero | `hero.tsx` |
| Cambiar colores | `globals.css` (`:root` y `.dark`) |
| Agregar área de práctica | `areas.tsx` (`PRACTICE_AREAS`) |
| Agregar testimonio | `testimonios.tsx` (`TESTIMONIALS`) |
| Agregar FAQ | `faq.tsx` (`FAQS`) |
| Agregar calculadora | `calculators.tsx` + `index.tsx` (ver §3.1) |
| Cambiar valores 2026 | `shared.tsx` (`DEFAULTS_2026`) |
| Cambiar teléfono/correo | `contacto.tsx` + `footer.tsx` |
| Reordenar secciones | `page.tsx` (+ actualizar `zIndex`) |
| Cambiar SEO | `layout.tsx` (`metadata`) |

---

## 9. Notas técnicas

- **Next.js 16 + App Router + TypeScript + Tailwind 4 + shadcn/ui.**
- Las secciones usan `position: sticky` + Framer Motion (`useScroll`/`useTransform`) para el efecto de páginas apiladas.
- `overflow-x-clip` en el contenedor raíz (NO usar `overflow-hidden`, rompe el sticky).
- El formulario de contacto envía a `/api/contact` (validación server-side, sin base de datos por ahora — solo log).
- Las calculadoras son 100% client-side (`"use client"`), sin llamadas al backend.

Si tienes dudas sobre un componente específico, abre el archivo: todos tienen comentarios explicando la lógica.
