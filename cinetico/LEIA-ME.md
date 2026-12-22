# Estúdio Cinético 1246

Terceira demonstração navegável ponta a ponta (e **6.ª proposta visual dinâmica**) do site e da plataforma do **Agrupamento 1246 — São Pedro e São João do Estoril (CNE)**, inspirada nos princípios de direção cinética de [`Leonxlnx/cinetic`](https://github.com/Leonxlnx/cinetic).

## O que traz de novo
- **Palco editorial de alto contraste (CNE 2025):** alternância entre atos escuros de impacto e superfícies claras de leitura AAA.
- **Tipografia cinética com baseline estável:** alternância suave no título principal sem salto de layout (`CLS = 0`).
- **Progresso de leitura e revelações em CSS puro:** `animation-timeline: scroll()` e `animation-timeline: view()` apenas em propriedades de compositor (`transform`), mantendo o contraste WCAG sempre a 100%.
- **Transições de vista entre rotas:** `document.startViewTransition` (progressivo) com gestão acessível de foco no `<h1>`.
- **Controlo explícito de movimento (WCAG 2.2.2):** botão persistente **«Pausar movimento» / «Retomar movimento»** na faixa superior + respeito automático por `prefers-reduced-motion: reduce`.
- **Mesmas regras reais da plataforma:** motor partilhado em `../demo-plataforma/js/nucleo.js` (código único via email do SIIE, zero locais públicos, 4 verificações E:MS, auditoria) + ferramentas oficiais do CNE no rodapé.

## Nota importante sobre o Google Sites
Páginas nativas do Google Sites são estáticas. Se a Direção aprovar esta linguagem dinâmica, a parte cinética funciona em blocos **Embed** ou na **Web App** (Apps Script / alojamento próprio).

## Como testar localmente
```bash
npm run test:cinetico-ui
```
