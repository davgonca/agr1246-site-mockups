---
name: Agrupamento 1246 — CNE 2025 Design System
version: 1.0.0
source: Manual de Identidade CNE v2.4 (Outubro 2025)
accessibility: WCAG 2.1 AA
colors:
  brand:
    cne-green-dark: "#1E6042"
    cne-green-primary: "#2B966C"
    cne-green-soft: "#E7F4EE"
    cne-red-cross: "#BD242C"
    cne-cream-light: "#FDF7B9"
  sections:
    alcateia-yellow: "#F1CB41"
    alcateia-ink: "#6E5400"
    alcateia-tint: "#FEF9E3"
    expedicao-teal: "#46AD9B"
    expedicao-ink: "#155D51"
    expedicao-tint: "#E8F6F3"
    comunidade-navy: "#1E5A75"
    comunidade-tint: "#E8F1F6"
    cla-coral: "#DB3E3F"
    cla-ink: "#A32224"
    cla-tint: "#FDECEC"
  surfaces:
    canvas: "#F7F9F7"
    surface: "#FFFFFF"
    surface-subtle: "#EFF4F0"
    border: "rgba(30, 96, 66, 0.14)"
    border-strong: "rgba(30, 96, 66, 0.28)"
  text:
    primary: "#13241C"
    secondary: "#3D5247"
    muted: "#54695E"
    on-dark: "#FFFFFF"
typography:
  display: "'Brandon Grotesque', 'Avenir Next', 'Century Gothic', system-ui, sans-serif"
  body: "'Avenir Next', 'Segoe UI', system-ui, -apple-system, sans-serif"
  tracking-brand: "0.18em"
  tracking-section: "0.14em"
  min-size: "12px"
spacing:
  base: "4px"
  radius-sm: "6px"
  radius-md: "12px"
  radius-lg: "18px"
motion:
  ease-out: "cubic-bezier(0.22, 1, 0.36, 1)"
  fast: "150ms"
  standard: "220ms"
---

# DESIGN.md — Agrupamento 1246 (São Pedro e São João do Estoril)

Sistema visual para o **Portal Público (Google Sites · `escutismo.pt`)** e a **Área de Gestão de Animadores (Google Apps Script · `escutismo.pt`)**, seguindo rigorosamente o **Manual de Identidade CNE v2.4 (Outubro 2025)**, as normas **WCAG 2.1 AA** e os princípios de **RGPD e OWASP**.

## 1. Personalidade Visual

- **Editorial de campo e comunidade:** superfícies limpas em branco-pedra quente (`#F7F9F7` / `#FFFFFF`), verde-floresta profundo (`#1E6042`) como âncora institucional, e cor de secção usada com critério para orientar famílias e animadores sem ruído visual.
- **Prefixo `+` do Manual CNE:** títulos de grandes blocos usam o sinal `+` (`+ SECÇÕES`, `+ HISTÓRIAS E NOTÍCIAS`, `+ PARA ENCARREGADOS DE EDUCAÇÃO`), ecoando a linguagem *"Ser Mais · + Liberdade · + Orientação"*.
- **Padrão geométrico subtil:** marca-d'água de baixa opacidade com os símbolos oficiais CNE (tenda, montanha, chama, bússola, `+`) apenas em faixas de destaque, nunca por baixo de tabelas densas ou texto longo.
- **Voz humana (Português de Portugal):** direta, calorosa e verdadeira — sem jargão corporativo nem fórmulas genéricas.

## 2. Regras da Marca e Assinatura Oficial (Manual pp. 9, 13–14, 21)

- **Assinatura oficial do Agrupamento:** Flor-de-Lis minimalista CNE (`#2B966C`) com Cruz Cristã (`#BD242C`) à esquerda; texto em duas linhas à direita (por ser nome longo):
  - Linha 1–2 (Bold/Black, tracking largo): `AGR.1246 SÃO PEDRO E SÃO JOÃO DO ESTORIL`
  - Sublinha: `CORPO NACIONAL DE ESCUTAS`
- **Versão negativa (sobre verde escuro `#1E6042` / gradiente):** Flor-de-Lis branca (`#FFFFFF`) com Cruz em amarelo-creme (`#FDF7B9`) ou tudo branco.
- **Proibições absolutas (p. 21):** nunca misturar a palavra `ESCUTISMO` com `AGR.1246` na mesma assinatura; nunca rodar, distorcer ou alterar proporções/cores da marca; respeitar sempre margem de proteção (`1/3 X` horizontal).

## 3. Paleta e Pares de Contraste WCAG 2.1 AA

As cores oficiais do CNE são preservadas intactas para marca, ícones e faixas, mas **em texto pequeno (`< 18px`) e botões** aplicam-se pares verificados para atingir `>= 4.5:1`:

| Uso | Cor Oficial CNE | Regra de Contraste WCAG AA |
|---|---|---|
| Botões primários e texto sobre branco | `#1E6042` (Verde Escuro) | `7.4:1` (AAA) com texto branco `#FFFFFF` |
| Acentos, ícones, bordas e gradientes | `#2B966C` (Verde CNE) | `3.6:1` sobre branco → usar apenas em ícones, títulos grandes (`>= 24px`) ou com texto escuro `#13241C` |
| I Secção — Alcateia (Lobitos) | `#F1CB41` (Amarelo) | Nunca texto branco em cima; usar `#13241C` sobre `#F1CB41`, ou texto `#6E5400` sobre `#FEF9E3` |
| II Secção — Expedição (Exploradores) | `#46AD9B` (Verde-Água) | Usar `#0F2D27` sobre `#46AD9B`, ou texto `#155D51` sobre `#E8F6F3` |
| III Secção — Comunidade (Pioneiros) | `#1E5A75` (Azul-Marinho) | `7.6:1` (AAA) com texto branco `#FFFFFF` |
| IV Secção — Clã (Caminheiros) | `#DB3E3F` (Vermelho-Coral) | Usar `#BD242C` (`6.0:1`) ou `#A32224` para texto pequeno/botões com texto branco |

## 4. Tipografia e Acessibilidade

- **Hierarquia:** um único `<h1>` por ecrã, sequência lógica `<h1> → <h2> → <h3>`, sem saltar níveis.
- **Fonte:** o Manual define *Brandon Grotesque* (comercial). Na web usa-se `'Brandon Grotesque'` quando licenciada, com *fallback* geométrico limpo (`'Avenir Next', 'Century Gothic', system-ui`) e tracking generoso nos títulos de marca (`0.14em–0.18em`).
- **Interação acessível:**
  - Link `Saltar para o conteúdo` no topo de cada página.
  - Foco visível de alto contraste (`:focus-visible` com `outline: 3px solid` + `outline-offset: 2px`).
  - Alvos tácteis mínimos de `40×40px` (acima do mínimo WCAG `24×24px`).
  - Indicadores de estado nunca dependem só da cor (separadores ativos levam sublinhado em `border-block-end`; estados de presença levam rótulo explícito + ícone).
  - Suporte para `prefers-reduced-motion: reduce` e `forced-colors: active`.

## 5. Fotografia e RGPD (Normas CNE)

- Fotografias de atividades publicadas **sempre depois** da atividade, nunca em tempo real.
- Preferir enquadramentos abertos, de costas ou focados na ação e na paisagem, **sem identificação nominal de menores**.
- Autorização de participação e autorização de imagem geridas separadamente na Área de Gestão.
- **Minimização:** zero dados clínicos (Art. 9.º) ou registos criminais (Art. 10.º) na plataforma — esses mantêm-se exclusivamente no SIIE.

## 6. Mapeamento para a Abordagem 1 (`escutismo.pt`)

| Superfície | Tecnologia | O que controlamos |
|---|---|---|
| **Portal Público** | Google Sites (`escutismo.pt`) | Tema com cores oficiais `#1E6042`/`#2B966C`, cabeçalhos com banners `AGR.1246` em alta resolução, blocos HTML embebidos acessíveis (cartões das secções, notícias, FAQ), Google Calendar público nativo e páginas geríveis por qualquer dirigente. |
| **Área de Gestão** | Google Apps Script Web App (`escutismo.pt`) | Interface HTML/CSS/JS a 100% do sistema de design acima, aberta em separador dedicado (`XFrameOptionsMode.DENY` contra *clickjacking*), autenticação `@escutismo.pt`, RBAC server-side por secção sobre Sheets na Drive Partilhada e sincronização direta com Google Calendar. |
