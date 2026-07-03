import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./section-heading";
import { Reveal, RevealGroup, RevealItem } from "./reveal";
import { StickySection } from "./sticky-section";

const FAQS = [
  {
    question: "¿Cómo agendo una primera consulta?",
    answer:
      "Es muy sencillo. Puede solicitarla a través del formulario de contacto de esta página, llamarnos directamente o escribirnos por WhatsApp. En un plazo máximo de 24 horas hábiles le contactaremos para coordinar una cita presencial o virtual, según su preferencia. La primera consulta tiene una duración aproximada de 45 minutos.",
  },
  {
    question: "¿Qué documentos debo llevar a la primera consulta?",
    answer:
      "Depende del tipo de asunto, pero en general le sugerimos llevar: identificación oficial, documentos relacionados con el caso (contratos, demandas, correos, actas), y cualquier escrito previo de autoridad. Si no cuenta con todo, no se preocupe: en la primera sesión le indicaremos exactamente qué necesita reunir para analizar su caso a fondo.",
  },
  {
    question: "¿Cuánto tiempo tarda en resolverse un caso?",
    answer:
      "Los tiempos varían según el tipo de asunto, la jurisdicción y la complejidad. Un asunto de simple consulta puede resolverse en días, mientras que un litigio puede llevar de varios meses a un par de años. En la primera consulta le daremos una estimación honesta y realista de los plazos esperados, y le mantendremos informado durante todo el proceso.",
  },
  {
    question: "¿Cuáles son los costos iniciales?",
    answer:
      "La primera consulta tiene un costo accesible que se descuenta de los honorarios totales si decide contratarnos. Le entregamos una propuesta de honorarios clara y por escrito, sin letra pequeña ni cobros sorpresivos. Trabajamos con honorarios fijos, por etapas o por éxito, según el tipo de caso y lo que más le convenga.",
  },
  {
    question: "¿La información que comparto es confidencial?",
    answer:
      "Absolutamente. Toda la información que comparte con nosotros está protegida por el secreto profesional, un deber ético y legal que constituye uno de los pilares de nuestra práctica. No compartimos su información con terceros bajo ninguna circunstancia, salvo su autorización expresa o un mandato judicial legítimo.",
  },
  {
    question: "¿Ofrecen consultas virtuales?",
    answer:
      "Sí. Entendemos que por distancia o agenda no siempre es posible acudir presencialmente. Ofrecemos consultas por videollamada con la misma calidad y confidencialidad que una sesión en nuestras oficinas. Una vez contratado el servicio, combinamos encuentros presenciales y virtuales según las necesidades del caso.",
  },
];

export function Faq() {
  return (
    <StickySection
      id="faq"
      zIndex={7}
      className="relative overflow-hidden rounded-t-[2.5rem] border-t border-gold/20 glass py-20 shadow-[0_-18px_50px_-20px_rgba(20,30,55,0.25)] md:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Resolvemos sus dudas antes de empezar"
            description="Las inquietudes más comunes de quienes nos contactan por primera vez. Si su pregunta no está aquí, escríbanos: con gusto le responderemos."
          />
        </Reveal>

        <RevealGroup className="mt-12" stagger={0.06}>
          <Accordion type="single" collapsible className="space-y-3" defaultValue="item-0">
            {FAQS.map((faq, idx) => (
              <RevealItem key={idx}>
                <AccordionItem
                  value={`item-${idx}`}
                  className="glass geo-corner overflow-hidden px-5 data-[state=open]:glass-gold-border"
                >
                  <AccordionTrigger className="py-5 text-left font-serif text-base font-semibold text-navy hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </RevealItem>
            ))}
          </Accordion>
        </RevealGroup>
      </div>
    </StickySection>
  );
}
