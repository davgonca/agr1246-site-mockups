# Demonstração da Plataforma — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** Entregar `demo-plataforma/`, uma demonstração navegável e testável da plataforma, com dados fictícios.
**Architecture:** `nucleo.js` (lógica pura UMD, testada em Node) expõe `createPlataforma(seed, deps).handle(acao, token, dados)`; `ui-*.js` desenham as vistas com `textContent`; estado em `localStorage`.
**Tech Stack:** HTML/CSS/JS sem dependências; `node:test`; Playwright + axe (já no repositório).
**Spec:** `docs/superpowers/specs/2026-12-19-demo-plataforma-design.md`

## Global Constraints
- CSP: `default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none'`. Sem `style=` nem `on*=`. Sem pedidos externos.
- `robots: noindex`. Banner permanente «DEMONSTRAÇÃO · dados fictícios · nada é enviado».
- Emails só `@exemplo.invalid`; menores só com primeiro nome ou nome de equipa; **nenhum local nas vistas públicas**.
- Código: 8 símbolos de `23456789ABCDEFGHJKMNPQRSTUVWXYZ`, com letra e algarismo, `K7M2-QX4P`, 10 min, uso único, 5 tentativas; 5 pedidos/hora/email e 40/hora no total; sessão 4 h.
- pt-PT; WCAG 2.1 AA; alvos de toque ≥ 44 px.

## Review Focus
1. Email desconhecido, inativo ou com maiúsculas/espaços: mesma resposta, sem código. (nucleo.test)
2. Duplo clique em «Tomei conhecimento»: um registo. (nucleo.test + demo.mjs)
3. Conselheiro removido na importação perde a sessão. (nucleo.test)
4. Texto com HTML/fórmulas aparece literal. (demo.mjs)
5. Nenhum local nas vistas públicas. (nucleo.test + demo.mjs)

## Tarefas
- [ ] **T1 `nucleo.js` + `dados.js`** com testes `demo-plataforma/tests/nucleo.test.js` (códigos, auth, limites, relógio, documentos e visibilidade, numeração, leituras, importação, calendário em duas camadas, artigos com lista de 4 pontos, delegação, auditoria, projeção pública).
- [ ] **T2 Casca**: `index.html`, `demo.css`, `js/base.js` (helpers `h()`, rotas, foco, avisos, caixa de correio).
- [ ] **T3 Vistas públicas** (início, calendário, notícias, jornais, artigo) e **entrada**.
- [ ] **T4 Área do conselheiro** (documentos, «Tomei conhecimento», calendário completo, submeter, meus artigos, revisão).
- [ ] **T5 Painel da Direção** (documentos, atas, leituras, atividades, publicações e editores, conselheiros e importação, auditoria).
- [ ] **T6 Página de testes** (cenários, relógio, notas, repor, diferenças da plataforma real).
- [ ] **T7 Testes `tests/demo.mjs`** (rotas × personas: consola, h1, overflow, axe, CSP, escape de HTML, sem locais) e CI.
- [ ] **T8 Documentação**: guia da Direção em `demo-plataforma/LEIA-ME.md`, README, PR em rascunho.
