"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Boxes, ChevronRight, CircleDotDashed, Compass, FolderKanban, Gamepad2, Map, Menu, Mountain, Palette, Shield, Sparkles, UsersRound, X } from "lucide-react";
import type { DocMeta } from "@/lib/content";
import eloonLogo from "@/assets/brand/eloon-logo-official-v1.png";

const navItems = [
  { label: "Visão Geral", href: "/", icon: Compass },
  { label: "Game Design", href: "/docs/gdd/visao-geral", icon: Gamepad2 },
  { label: "Mundo de Eloon", href: "/docs/mundo/visao-geral", icon: Map },
  { label: "Lumora", href: "/docs/mundo/lumora", icon: Sparkles },
  { label: "Thalorien", href: "/docs/mundo/thalorien", icon: Mountain },
  { label: "Personagens", href: "/docs/personagens/biblia", icon: UsersRound },
  { label: "Bestiário", href: "/docs/bestiario/taxonomia", icon: Shield },
  { label: "Sistemas", href: "/docs/sistemas/visao-geral", icon: Boxes },
  { label: "Arte & Assets", href: "/docs/arte/direcao", icon: Palette },
  { label: "Produção", href: "/docs/producao/arquitetura", icon: FolderKanban },
] as const;

export function Sidebar({ sections }: { sections: Record<string, DocMeta[]> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const templateCount = sections.Templates?.length ?? 0;
  return (
    <aside className={open ? "sidebar mobile-open" : "sidebar"}>
      <Link href="/" className="brand" aria-label="ELOON Codex — início">
        <Image className="brand-logo" src={eloonLogo} alt="ELOON" priority sizes="220px" />
        <small>game development hub</small>
      </Link>
      <button className="mobile-nav-toggle" type="button" aria-label={open ? "Fechar navegação" : "Abrir navegação"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav aria-label="Documentação principal" onClick={() => setOpen(false)}>
        <p className="nav-heading"><span>ARQUIVO</span>Documentação</p>
        {navItems.map(({ label, href, icon: Icon }, index) => {
          const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
          return <Link href={href} key={href} className={active ? "nav-link active" : "nav-link"}>
            <span className="nav-index">{String(index).padStart(2, "0")}</span><Icon size={15} /><span>{label}</span>{active && <ChevronRight size={13} />}
          </Link>;
        })}
      </nav>
      <div className="sidebar-foot"><span><span className="phase-rune">◆</span>Pré-produção</span><CircleDotDashed size={12} /><div><small>Versão 0.1</small><small>Base atualizada em 20 out 2026</small><small>{templateCount || 5} templates editoriais</small></div></div>
    </aside>
  );
}
