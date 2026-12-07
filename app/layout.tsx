import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { profile } from "./data/profile";

export const metadata: Metadata = {
  title: `${profile.name} | Backend Developer & Software Engineer`,
  description:
    "Portfolio of Shaimaa M. Abdelaal, Information Systems student at Cairo University (FCAI), focused on software development, backend engineering, and building robust web applications."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
