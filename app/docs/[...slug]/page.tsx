import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Hash } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllDocs, getDoc } from "@/lib/content";
import { mdxComponents } from "@/components/mdx-components";
import { StatusBadge } from "@/components/status-badge";

export function generateStaticParams() { return getAllDocs().map((doc) => ({ slug: doc.slug.split("/") })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = getDoc((await params).slug);
  return doc ? { title: doc.title, description: doc.description } : {};
}

export default async function DocPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = getDoc((await params).slug);
  if (!doc) notFound();
  const docs = getAllDocs();
  const index = docs.findIndex((item) => item.slug === doc.slug);
  const prev = docs[index - 1]; const next = docs[index + 1];
  return <article className="doc-page">
    <header className="doc-header">
      <div className="doc-kicker"><span>{doc.section}</span><i>/</i><StatusBadge status={doc.status}/></div>
      <h1>{doc.title}</h1><p>{doc.description}</p>
      <div className="doc-meta"><span><CalendarDays size={14}/>Atualizado em {new Date(`${doc.updated}T12:00:00`).toLocaleDateString("pt-BR")}</span><span><Hash size={14}/>{doc.tags.join(" · ")}</span></div>
    </header>
    <div className="doc-rule" />
    <div className="prose"><MDXRemote source={doc.body} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} /></div>
    <nav className="doc-pagination">
      {prev ? <Link href={`/docs/${prev.slug}`}><ArrowLeft size={15}/><span><small>Anterior</small>{prev.title}</span></Link> : <span/>}
      {next ? <Link href={`/docs/${next.slug}`}><span><small>Próximo</small>{next.title}</span><ArrowRight size={15}/></Link> : <span/>}
    </nav>
  </article>;
}
