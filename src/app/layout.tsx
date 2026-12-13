import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "Valentin Besnard · Monteur vidéo", template: "%s · Valentin Besnard" },
  description: "Portfolio de Valentin Besnard, monteur vidéo : courts-métrages, aftermovies, films d'événement.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <Header />
        {/* overflow-x: clip (et non hidden) : coupe ce qui dépasse sur les côtés
            (projets cachés hors écran) sans créer de zone défilable, donc la page
            ne peut jamais se décaler horizontalement. */}
        <div className="overflow-x-clip">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
