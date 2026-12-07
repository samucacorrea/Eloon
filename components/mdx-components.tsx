import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, FlaskConical, HelpCircle } from "lucide-react";

export function Decision({ children, type = "approved" }: { children: ReactNode; type?: "approved" | "proposal" | "gap" }) {
  const Icon = type === "approved" ? CheckCircle2 : type === "proposal" ? FlaskConical : HelpCircle;
  const label = type === "approved" ? "Decisão aprovada" : type === "proposal" ? "Proposta em avaliação" : "Lacuna de conteúdo";
  return (
    <aside className={`decision decision-${type}`}>
      <Icon size={17} aria-hidden="true" />
      <div><strong>{label}</strong>{children}</div>
    </aside>
  );
}

export function Risk({ children }: { children: ReactNode }) {
  return <aside className="decision decision-risk"><AlertTriangle size={17} aria-hidden="true" /><div><strong>Restrição de escopo</strong>{children}</div></aside>;
}

export const mdxComponents = {
  Decision,
  Risk,
  a: ({ href = "", ...props }: ComponentPropsWithoutRef<"a">) => href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} rel="noreferrer" target="_blank" {...props} />,
};
