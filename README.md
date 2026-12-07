# ELOON Game Development Hub

Portal privado e read-only de documentação do jogo ELOON. O conteúdo é escrito em português brasileiro, preparado para versionamento em Git e separado por estado editorial: cânone aprovado, proposta, rascunho ou lacuna.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- MDX com frontmatter
- Busca local no conteúdo
- Proteção HTTP Basic em produção

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`. Em desenvolvimento, a autenticação fica desativada para facilitar a autoria local.

## Executar com Docker

O container usa o build standalone do Next.js e roda como usuário sem privilégios.

```bash
cp .env.example .env
# Edite .env e troque as credenciais antes de iniciar.
docker compose up --build -d
```

Acesse `http://localhost:3000` e informe `DOCS_USER` e `DOCS_PASSWORD` no diálogo de autenticação. Para usar outra porta no host, adicione `PORT=8080` ao `.env`.

Comandos úteis:

```bash
docker compose logs -f gamehub
docker compose ps
docker compose down
```

## Validar uma versão

```bash
npm run typecheck
npm test
npm run build
npm start
```

## Acesso privado em produção

Copie `.env.example` para `.env.local` no ambiente de hospedagem e defina credenciais fortes:

```text
DOCS_USER=...
DOCS_PASSWORD=...
```

O middleware falha de forma segura em produção: sem as duas variáveis, nenhuma página é liberada. HTTP Basic é adequado para um MVP interno pequeno; antes de ampliar o acesso, substitua por SSO ou um provedor de identidade.

## Conteúdo

Os documentos vivem em `content/**/*.mdx`. Cada arquivo contém frontmatter:

```yaml
title: Título
description: Resumo curto
section: Game Design
status: aprovado # aprovado | proposta | rascunho | lacuna
updated: 2026-10-20
order: 10
tags: [sistema, exemplo]
```

Links internos usam o formato `/docs/pasta/arquivo`. Os componentes MDX disponíveis são:

```mdx
<Decision>Decisão aprovada.</Decision>
<Decision type="proposal">Proposta ainda não aprovada.</Decision>
<Decision type="gap">Pergunta sem resposta.</Decision>
<Risk>Restrição ou risco de escopo.</Risk>
```

Templates copiáveis ficam em `content/templates/` para personagens, inimigos, localidades, mecânicas e decisões. Antes de subir uma mudança, `npm test` verifica frontmatter, estados editoriais e links internos.

## Arte do dashboard

O layout segue a referência visual aprovada fornecida em 20/10/2026. O hero limpo em `assets/concepts/eloon-hub-lumora-hero-v1.png` foi derivado dessa direção de composição, sem copiar os textos ou controles incorporados na captura. A arte é uma referência de direção visual e não confirma biografia, eventos ou geografia como cânone.

O logotipo oficial fornecido pela equipe fica em `assets/brand/eloon-logo-official-v1.png` e é usado tanto na navegação lateral quanto no hero principal. O arquivo original externo não é modificado.

## Regra editorial

Não transformar inferências em fatos. Toda alteração de cânone deve atualizar o documento afetado e o `content/producao/decisoes.mdx`. O diretório `sources/`, quando existir, é referência somente leitura e nunca deve ser editado.

## Estrutura

```text
app/          rotas, layout e estilos
components/   navegação, busca e componentes editoriais
content/      documentação MDX versionada
lib/          leitura e indexação do conteúdo
scripts/      validação básica da base editorial
proxy.ts      proteção de acesso em produção
```

## Publicação no GitHub

O código-fonte oficial está em <https://github.com/samucacorrea/Eloon>. O repositório inclui os arquivos de autoria e os assets do projeto, mas exclui dependências, builds locais, credenciais e artefatos temporários do ambiente de trabalho.
