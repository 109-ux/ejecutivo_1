import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mendoza-abogados.com"),
  title: {
    default: "Mendoza & Asociados | Despacho Jurídico de Prestigio",
    template: "%s | Mendoza & Asociados",
  },
  description:
    "Despacho jurídico con más de 25 años de experiencia en derecho penal, civil, mercantil, laboral, familiar y administrativo. Defensa estratégica, confidencialidad y acompañamiento personalizado. Solicite su consulta.",
  keywords: [
    "despacho jurídico",
    "abogados",
    "derecho penal",
    "derecho civil",
    "derecho mercantil",
    "derecho laboral",
    "derecho familiar",
    "derecho administrativo",
    "consulta legal",
    "defensa legal",
    "abogados de confianza",
  ],
  authors: [{ name: "Mendoza & Asociados" }],
  creator: "Mendoza & Asociados",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Mendoza & Asociados | Despacho Jurídico de Prestigio",
    description:
      "Defensa estratégica y acompañamiento humano en sus asuntos legales. Más de 25 años protegiendo los intereses de nuestros clientes.",
    url: "https://mendoza-abogados.com",
    siteName: "Mendoza & Asociados",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mendoza & Asociados | Despacho Jurídico",
    description:
      "Defensa estratégica y acompañamiento humano en sus asuntos legales.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${hanken.variable} ${fraunces.variable} antialiased bg-background text-foreground font-sans`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
