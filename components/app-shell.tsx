import type { ReactNode } from "react";
import { Bell } from "lucide-react";
import type { DocMeta } from "@/lib/content";
import { Sidebar } from "./sidebar";
import { SearchCommand } from "./search";

export function AppShell({ children, sections, docs }: { children: ReactNode; sections: Record<string, DocMeta[]>; docs: DocMeta[] }) {
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
    <Sidebar sections={sections} />
    <div className="main-column">
      <header className="topbar">
        <span className="breadcrumb">Arquivo interno <i>/</i> Universo ELOON</span>
        <div className="topbar-actions"><SearchCommand docs={docs} /><span className="notification-mark" aria-label="Notificações"><Bell size={19}/><i /></span><span className="profile-sigil" aria-label="Perfil ELOON">E</span></div>
      </header>
      <main id="main-content">{children}</main>
    </div>
  </div>;
}
