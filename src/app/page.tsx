import { Navbar } from "@/components/firma/navbar";
import { Hero } from "@/components/firma/hero";
import { Sobre } from "@/components/firma/sobre";
import { Areas } from "@/components/firma/areas";
import { Metodologia } from "@/components/firma/metodologia";
import { PorQue } from "@/components/firma/por-que";
import { Testimonios } from "@/components/firma/testimonios";
import { Faq } from "@/components/firma/faq";
import { Calculadoras } from "@/components/firma/calculadoras";
import { Contacto } from "@/components/firma/contacto";
import { Footer } from "@/components/firma/footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <Navbar />
      <main className="relative flex-1">
        <Hero />
        <Sobre />
        <Areas />
        <Metodologia />
        <PorQue />
        <Testimonios />
        <Faq />
        <Calculadoras />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}
