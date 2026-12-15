import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ecclesia Digital — Le digital au service des églises",
  description: "Créez le site de votre église et rassemblez votre communauté avec Ecclesia Digital, une plateforme simple pensée pour les paroisses et communautés chrétiennes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
