import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";

export type DocStatus = "aprovado" | "proposta" | "rascunho" | "lacuna";

export type DocMeta = {
  slug: string;
  title: string;
  description: string;
  section: string;
  status: DocStatus;
  updated: string;
  order: number;
  tags: string[];
  body: string;
};

const contentRoot = path.join(process.cwd(), "content");

function walk(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : target.endsWith(".mdx") ? [target] : [];
  });
}

export function getAllDocs(): DocMeta[] {
  return walk(contentRoot)
    .map((file) => {
      const raw = fs.readFileSync(file, "utf8");
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!match) throw new Error(`Frontmatter ausente ou inválido: ${file}`);
      const data = parseYaml(match[1]) as Record<string, unknown>;
      const content = match[2];
      const slug = path.relative(contentRoot, file).replace(/\.mdx$/, "").split(path.sep).join("/");
      const updated = String(data.updated ?? "2026-10-20");
      return {
        slug,
        title: String(data.title ?? slug),
        description: String(data.description ?? ""),
        section: String(data.section ?? "Outros"),
        status: (data.status ?? "rascunho") as DocStatus,
        updated,
        order: Number(data.order ?? 99),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        body: content,
      } satisfies DocMeta;
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, "pt-BR"));
}

export function getDoc(slug: string[]) {
  return getAllDocs().find((doc) => doc.slug === slug.join("/"));
}

export function getSections() {
  return getAllDocs().reduce<Record<string, DocMeta[]>>((groups, doc) => {
    (groups[doc.section] ??= []).push(doc);
    return groups;
  }, {});
}
