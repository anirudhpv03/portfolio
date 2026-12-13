import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./styles/globals.css";
import "./styles/projects.css";
import "./styles/sky.css";
import "./styles/experience.css";
import "./styles/fall.css";

export const metadata: Metadata = {
  title: "Anirudh P V — Security Analyst",
  description: "Portfolio of Anirudh P V, Security Analyst specializing in Web Application & Network Penetration Testing (VAPT).",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
