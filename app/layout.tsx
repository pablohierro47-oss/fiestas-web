import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Fiestas de San Isidro Cerdigo 2026 - Programa Oficial',
  description: 'Consulta los horarios de las fiestas de San Isidro en Cerdigo. Orquestas, bingo, deportes rurales y procesión del 15 al 17 de mayo.',
  keywords: 'San Isidro Cerdigo, Fiestas Cerdigo 2026, programa fiestas Cerdigo, Castro-Urdiales, Cerdigo',
  verification: {
    google: 'DYpv_Jq3mLBXA2uu-PRMrQ-lsM6LtRA3AarlSj_Jl3c', 
  },
  icons: {
    icon: '/icon.png?v=3', // El v=3 fuerza a Google a olvidar el triángulo
    apple: '/icon.png?v=3',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
