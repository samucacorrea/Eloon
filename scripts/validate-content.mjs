import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const contentRoot = path.join(root, "content");
const allowedStatuses = new Set(["aprovado", "proposta", "rascunho", "lacuna"]);
const requiredFields = ["title", "description", "section", "status", "updated", "order", "tags"];

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : target.endsWith(".mdx") ? [target] : [];
  });
}

const files = walk(contentRoot);
const slugs = new Set(files.map((file) => path.relative(contentRoot, file).replace(/\.mdx$/, "").split(path.sep).join("/")));
const errors = [];

for (const file of files) {
  const relative = path.relative(root, file);
  const raw = fs.readFileSync(file, "utf8");
  const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!frontmatter) {
    errors.push(`${relative}: frontmatter ausente`);
    continue;
  }

  const values = Object.fromEntries(frontmatter[1].split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^([a-z]+):\s*(.*)$/i);
    return match ? [[match[1], match[2].trim()]] : [];
  }));

  for (const field of requiredFields) if (!values[field]) errors.push(`${relative}: campo obrigatório ausente: ${field}`);
  if (values.status && !allowedStatuses.has(values.status)) errors.push(`${relative}: status inválido: ${values.status}`);
  if (values.updated && !/^\d{4}-\d{2}-\d{2}$/.test(values.updated)) errors.push(`${relative}: data inválida: ${values.updated}`);

  for (const match of raw.matchAll(/\]\(\/docs\/([^)#]+)(?:#[^)]+)?\)/g)) {
    if (!slugs.has(match[1])) errors.push(`${relative}: link interno sem destino: /docs/${match[1]}`);
  }
}

if (errors.length) {
  console.error(`Falha na validação de conteúdo (${errors.length}):\n${errors.map((error) => `- ${error}`).join("\n")}`);
  process.exit(1);
}

console.log(`Conteúdo válido: ${files.length} documentos, frontmatter e links internos verificados.`);
