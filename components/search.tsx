"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Command, Search, X } from "lucide-react";
import type { DocMeta } from "@/lib/content";
import { StatusBadge } from "./status-badge";

type SearchDoc = Pick<DocMeta, "slug" | "title" | "description" | "section" | "status" | "tags" | "body">;

const clean = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function SearchCommand({ docs }: { docs: SearchDoc[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen((value) => !value); }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const needle = clean(query.trim());
    if (!needle) return docs.slice(0, 8);
    return docs.filter((doc) => clean([doc.title, doc.description, doc.section, doc.tags.join(" "), doc.body].join(" ")).includes(needle)).slice(0, 12);
  }, [docs, query]);

  function go(slug: string) { setOpen(false); setQuery(""); router.push(`/docs/${slug}`); }

  return <>
    <button className="search-trigger" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}><Search size={16} /><span>Buscar no códice…</span><kbd>⌘ K</kbd></button>
    {open && <div className="search-overlay" onMouseDown={() => setOpen(false)}>
      <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Busca" onMouseDown={(event) => event.stopPropagation()}>
        <div className="search-input"><Search size={18} /><input autoFocus placeholder="Personagem, região, sistema…" value={query} onChange={(e) => setQuery(e.target.value)} /><button onClick={() => setOpen(false)} aria-label="Fechar"><X size={18} /></button></div>
        <div className="search-results">
          <p className="result-label">{results.length} resultado{results.length === 1 ? "" : "s"}</p>
          {results.map((doc) => <button className="result" key={doc.slug} onClick={() => go(doc.slug)}>
            <span><small>{doc.section}</small><b>{doc.title}</b><em>{doc.description}</em></span><StatusBadge status={doc.status} />
          </button>)}
          {!results.length && <div className="empty-search"><Command size={26} /><b>Nenhum registro encontrado</b><span>Tente outro termo ou registre a lacuna no backlog editorial.</span></div>}
        </div>
      </section>
    </div>}
  </>;
}
