"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Scale, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ModeToggle } from "./mode-toggle";

const NAV_LINKS = [
  { label: "Despacho", href: "#despacho" },
  { label: "Áreas", href: "#areas" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Por qué nosotros", href: "#por-que" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "FAQ", href: "#faq" },
  { label: "Calculadoras", href: "#calculadoras" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/60"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 md:h-20">
        {/* Logo */}
        <Link href="#inicio" className="flex items-center gap-2.5 group">
          <span
            className="flex size-9 items-center justify-center rounded-md md:size-10"
            style={{ background: "var(--navy-deep)" }}
          >
            <Scale className="size-5 text-white md:size-[1.35rem]" strokeWidth={1.5} />
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-serif text-lg font-semibold tracking-tight md:text-xl transition-colors",
                scrolled ? "text-navy" : "text-white"
              )}
            >
              Mendoza <span style={{ color: "var(--gold)" }}>&amp;</span> Asociados
            </span>
            <span
              className={cn(
                "mt-0.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] transition-colors",
                scrolled ? "text-muted-foreground" : "text-white/60"
              )}
            >
              Despacho Jurídico
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold",
                scrolled ? "text-foreground" : "text-white/85"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA + theme toggle */}
        <div className="hidden items-center gap-2 lg:flex">
          <ModeToggle
            className={cn(
              "hover:bg-transparent",
              scrolled ? "text-foreground hover:text-gold" : "text-white/85 hover:text-gold"
            )}
          />
          <Button
            asChild
            size="lg"
            className="bg-gold text-navy hover:opacity-90 shadow-sm"
          >
            <Link href="#contacto">Solicitar consulta</Link>
          </Button>
        </div>

        {/* Mobile: theme toggle + menu */}
        <div className="flex items-center gap-1 lg:hidden">
          <ModeToggle
            className={cn(
              "hover:bg-transparent",
              scrolled ? "text-navy hover:text-gold" : "text-white/85 hover:text-gold"
            )}
          />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(scrolled ? "text-navy" : "text-white")}
                aria-label="Abrir menú"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm p-0">
              <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                  <span className="font-serif text-lg font-semibold text-navy">
                    Mendoza <span style={{ color: "var(--gold)" }}>&amp;</span> Asociados
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                    aria-label="Cerrar menú"
                  >
                    <X className="size-5" />
                  </Button>
                </div>
                <nav className="flex flex-col gap-1 px-4 py-6">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent hover:text-navy"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto border-t border-border px-6 py-6">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gold text-navy hover:opacity-90"
                    onClick={() => setOpen(false)}
                  >
                    <Link href="#contacto">Solicitar consulta</Link>
                  </Button>
                  <a
                    href="tel:+525512345678"
                    className="mt-3 block text-center text-sm text-muted-foreground hover:text-navy"
                  >
                    +52 55 1234 5678
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
