import type { DocStatus } from "@/lib/content";

const labels: Record<DocStatus, string> = {
  aprovado: "Cânone aprovado",
  proposta: "Proposta",
  rascunho: "Em definição",
  lacuna: "Lacuna mapeada",
};

export function StatusBadge({ status }: { status: DocStatus }) {
  return <span className={`status status-${status}`}>{labels[status]}</span>;
}
