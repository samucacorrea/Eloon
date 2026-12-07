import Link from "next/link";
export default function NotFound() { return <div className="not-found"><span>404</span><h1>Registro não encontrado</h1><p>Esta página ainda não existe no códice — talvez seja uma lacuna a mapear.</p><Link href="/">Voltar ao dashboard</Link></div>; }
