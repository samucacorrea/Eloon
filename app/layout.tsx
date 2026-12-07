import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
import { getAllDocs, getSections } from "@/lib/content";

export const metadata: Metadata = {
  title: { default: "ELOON Game Development Hub", template: "%s · ELOON Hub" },
  description: "Hub privado de documentação de design, mundo, arte e produção de ELOON.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const docs = getAllDocs();
  return <html lang="pt-BR" data-scroll-behavior="smooth"><body><AppShell sections={getSections()} docs={docs}>{children}</AppShell></body></html>;
}
