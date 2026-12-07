import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ImageIcon, MapPin } from "lucide-react";
import heroArt from "@/assets/concepts/eloon-hub-lumora-hero-v1.png";
import orchard from "@/assets/concepts/eloon-gameplay-memory-orchard-v1.png";
import reservoir from "@/assets/concepts/eloon-gameplay-memory-reservoir-v2.png";
import opening from "@/assets/concepts/eloon-opening-common-echo-v3.png";
import forest from "@/assets/concepts/eloon-opening-forest-third-person-v4.png";
import eloonLogo from "@/assets/brand/eloon-logo-official-v1.png";

const archives: Array<{ number: string; title: string; copy: string; href: string; image: StaticImageData; position?: string }> = [
  { number: "01", title: "Game Design", copy: "Pilares, mecânicas, progressão e visão geral do jogo.", href: "/docs/gdd/visao-geral", image: forest },
  { number: "02", title: "Mundo de Eloon", copy: "História, localidades, cronologia e regiões em definição.", href: "/docs/mundo/visao-geral", image: heroArt },
  { number: "03", title: "Personagens", copy: "Bernardo, Lorenzo, Harry, NPCs e relações documentadas.", href: "/docs/personagens/biblia", image: opening, position: "24% center" },
  { number: "04", title: "Bestiário", copy: "Ecos e outras ameaças, sempre separando cânone de proposta.", href: "/docs/bestiario/taxonomia", image: orchard, position: "68% center" },
  { number: "05", title: "Arte & Assets", copy: "Conceitos, modelos, ambientes e referência visual.", href: "/docs/arte/direcao", image: reservoir },
  { number: "06", title: "Produção", copy: "Roadmap, arquitetura, decisões e acompanhamento.", href: "/docs/producao/arquitetura", image: orchard, position: "16% center" },
];

export default function Dashboard() {
  return <div className="reference-home">
    <section className="home-stage" aria-labelledby="home-title">
      <Image className="stage-art" src={heroArt} alt="Lorenzo e um grande lobo observam uma cidade fantástica de arcos, torres e cachoeiras" priority loading="eager" fill sizes="(max-width: 760px) 100vw, calc(100vw - 272px)" />
      <div className="stage-light" />

      <div className="stage-intro">
        <span className="welcome">Bem-vindo ao</span>
        <h1 id="home-title"><Image className="hero-logo" src={eloonLogo} alt="ELOON" priority sizes="(max-width: 760px) 300px, 390px" /></h1>
        <strong>Documentação oficial</strong>
        <div className="intro-rule" />
        <p>Explore o universo, a história, os personagens e os sistemas de ELOON. Este é o registro vivo de um mundo em constante construção.</p>
        <Link href="/docs/arte/direcao" className="concept-link"><span><ImageIcon size={16}/></span><b>Explorar conceito visual<small>Arte de referência</small></b></Link>
      </div>

      <aside className="location-feature">
        <div className="location-pin"><MapPin size={15}/></div>
        <div><span>Lumora</span><strong>Registro territorial em definição</strong><i /></div>
        <p>Geografia, função jogável e relação com Thalorien aguardam decisão de cânone.</p>
        <Link href="/docs/mundo/lumora">Explorar Lumora <ArrowRight size={13}/></Link>
        <div className="feature-progress" aria-hidden="true"><b /><i /><i /></div>
      </aside>

      <div className="stage-dots" aria-hidden="true"><b /><i /><i /></div>

      <nav className="archive-cards" aria-label="Áreas principais da documentação">
        {archives.map((item) => <Link href={item.href} className="archive-card" key={item.title}>
          <Image src={item.image} alt="" fill sizes="(max-width: 760px) 78vw, 16vw" style={{ objectPosition: item.position }} />
          <span className="archive-shade" />
          <div className="archive-copy"><small>{item.number}</small><h2>{item.title}</h2><p>{item.copy}</p></div>
          <span className="archive-arrow"><ArrowRight size={17}/></span>
        </Link>)}
      </nav>
    </section>
  </div>;
}
