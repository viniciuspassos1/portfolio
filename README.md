# Modern Work Atlas

PORTFÓLIO PROFISSIONAL — EXPERIÊNCIA VISUAL IMERSIVA

OBJETIVO

Desenvolver um portfólio profissional moderno, impactante e altamente interativo, com uma identidade visual tecnológica e sofisticada.

Quero um site que fuja dos portfólios tradicionais.

A experiência deve transmitir criatividade, domínio tecnológico, capacidade de desenvolvimento e atenção aos detalhes.

O visitante deve sentir que está navegando por uma experiência digital cuidadosamente projetada, e não apenas por uma página com textos e cards.

Referência de qualidade: sites premiados no Awwwards, portfólios de desenvolvedores criativos e experiências digitais da FIAP.

Não copiar nenhum site. Utilizar essas referências apenas como inspiração para criar uma identidade própria.

1. IDENTIDADE VISUAL

Criar um visual moderno, elegante e tecnológico.

Diretrizes:

Design minimalista com personalidade;

Tipografia moderna e

## Desenvolvimento

Requer Node.js 22 ou mais novo.

```sh
npm install
npm run dev     # http://127.0.0.1:5174/
npm test
npm run build
```

## Estrutura

| Onde | O que tem |
| --- | --- |
| `src/content.tsx` | Textos, links, projetos, certificados e tecnologias |
| `src/components/sections.tsx` | Cabeçalho, hero, sobre e contato |
| `src/components/portfolio.tsx` | Projetos, formação e tech stack |
| `src/components/effects.tsx` | Animações |
| `src/components/portrait-trail.tsx` | Efeito WebGL do retrato |
| `src/routes/` | `__root.tsx` (casca do app) e `index.tsx` (monta a página) |
| `src/styles.css` | Estilos globais e tema |
| `src/server.ts`, `start.ts`, `router.tsx`, `error-page.ts` | Servidor, rotas e erros |
