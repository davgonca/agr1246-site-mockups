---
name: Agrupamento 1246 — CNE 2025 Design System
version: 1.5.0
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
    alcateia-ink: "#6A5000"
    alcateia-icon-ink: "#13241C"
    alcateia-tint: "#FEF9E3"
    expedicao-teal: "#46AD9B"
    expedicao-ink: "#135A4E"
    expedicao-icon-ink: "#0E2A25"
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
    secondary: "#3B5045"
    muted: "#50655A"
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
- **Prefixo `+` do Manual CNE:** títulos de grandes blocos usam o sinal `+` (`+ SECÇÕES`, `+ HISTÓRIAS E NOTÍCIAS`, `+ PARA FAMÍLIAS`), ecoando a linguagem *"Ser Mais · + Liberdade · + Orientação"*.
- **Padrão geométrico subtil:** marca-d'água de baixa opacidade com os símbolos oficiais CNE (tenda, montanha, chama, bússola, `+`) apenas em faixas de destaque, nunca por baixo de tabelas densas ou texto longo.
- **Voz humana (Português de Portugal):** direta, calorosa e verdadeira — sem jargão corporativo nem fórmulas genéricas.

## 2. Regras da Marca e Assinatura Oficial (Manual pp. 9, 13–14, 21)

- **Assinatura oficial do Agrupamento:** Flor-de-Lis minimalista CNE (`#2B966C`) com Cruz Cristã (`#BD242C`) à esquerda (extraída vetorialmente do Manual oficial); texto em duas linhas à direita:
  - Linha 1–2 (Bold/Black, *tracking* largo): `AGR.1246 SÃO PEDRO E SÃO JOÃO DO ESTORIL`
  - Sublinha exclusiva: `CORPO NACIONAL DE ESCUTAS`
- **Versão negativa (sobre verde escuro `#1E6042` / gradiente):** Flor-de-Lis branca (`#FFFFFF`) com Cruz em amarelo-creme (`#FDF7B9`).
- **Proibições absolutas (pág. 21):** nunca misturar a palavra `ESCUTISMO` com `AGR.1246` na mesma assinatura; nunca acrescentar informação extra (como Região, Núcleo ou etiqueta de protótipo) dentro da assinatura — esse contexto deve ficar fora da área de proteção (`1/3 X` horizontal); nunca rodar, distorcer ou alterar proporções da marca.

## 3. Paleta e Pares de Contraste WCAG 2.1 AA

> **Implementação:** todas as cores existem como variáveis em `tokens.css` (`--cne-green-dark`, `--alcateia`, `--expedicao-ink`, …) e como classes semânticas (`bg-cne-green-dark`, `text-alcateia-ink`). Não usar hex nas páginas.

As cores oficiais do CNE são preservadas intactas para marca, ícones e faixas, aplicando pares verificados para atingir `>= 4.5:1` em texto e `>= 3:1` em elementos gráficos (WCAG 1.4.3 e 1.4.11):

| Uso | Cor Oficial CNE | Regra de Contraste WCAG AA |
|---|---|---|
| Botões primários e texto sobre branco (incl. sublinha do cabeçalho) | `#1E6042` (Verde Escuro) | `7.48:1` (AAA) com texto branco `#FFFFFF` |
| Acentos, Flor-de-Lis e gradientes | `#2B966C` (Verde CNE) | `3.70:1` sobre branco → usar na marca gráfica, títulos grandes (`>= 24px`) ou bordas, nunca em texto pequeno |
| I Secção — Alcateia (Lobitos · Covil) | `#F1CB41` (Amarelo) | Caixa de ícone `#F1CB41` com traço `#13241C` (`11.1:1`), ou texto `#6A5000` sobre `#FEF9E3` (`7.20:1`) |
| II Secção — Expedição (Exploradores · Base) | `#46AD9B` (Verde-Água) | Caixa de ícone `#46AD9B` com traço `#0E2A25` (`6.2:1`), ou texto `#135A4E` sobre `#E8F6F3` (`7.27:1`) |
| III Secção — Comunidade (Pioneiros · Abrigo) | `#1E5A75` (Azul-Marinho) | `7.57:1` (AAA) com texto branco `#FFFFFF`; `6.61:1` sobre `#E8F1F6` |
| IV Secção — Clã (Caminheiros · Clã) | `#DB3E3F` (Vermelho-Coral) | Ícone `#BD242C`/`#DB3E3F` (`>= 3.85:1` sobre `#FDECEC`); texto `#A32224` sobre `#FDECEC` (`6.54:1`) |

## 4. Tipografia e Acessibilidade

- **Hierarquia:** um único `<h1>` por ecrã, sequência lógica `<h1> → <h2> → <h3>`, sem saltar níveis.
- **Fonte:** o Manual define *Brandon Grotesque* (comercial). Na web usa-se `'Brandon Grotesque'` quando licenciada, com *fallback* geométrico limpo (`'Avenir Next', 'Century Gothic', system-ui`), *tracking* generoso nos títulos de marca (`0.14em–0.18em`) e tamanho mínimo absoluto de `12px` (`text-xs`) em todo o DOM.
- **Interação acessível:**
  - Ligação `Saltar para o conteúdo` no topo de cada página.
  - Foco visível de alto contraste (`:focus-visible` com `outline: 3px solid` + `outline-offset: 2px`).
  - Alvos tácteis confortáveis (`>= 36px–40px`, nunca abaixo do mínimo WCAG `24×24px`).
  - Indicadores de estado nunca dependem só da cor (separadores ativos levam sublinhado/barra em `border`; estados de presença levam rótulo explícito + ícone).
  - Separadores (`role="tab"`) com `tabindex="0"` no ativo e `tabindex="-1"` nos inativos desde o HTML inicial.
  - Suporte para `prefers-reduced-motion: reduce` e `forced-colors: active`.
  - Teclado dos separadores (WAI-ARIA): setas, `Home`, `End` e `tabindex` único (verificado em `npm test`).
  - Impressão (`print.css`): papel branco, texto preto, URLs visíveis, sem decoração.

## 5. Pedagogia CNE, Fotografia e RGPD

- **Sistema de Progresso Pessoal (4 etapas por secção):**
  - **I Secção (Alcateia):** *Pata-Tenra → Lobo Valente → Lobo Cortês → Lobo Amigo*
  - **II Secção (Expedição):** *Apelo → Aliança → Rumo → Descoberta*
  - **III Secção (Comunidade):** *Desprendimento → Conhecimento → Vontade → Construção*
  - **IV Secção (Clã):** *Caminho → Comunidade → Serviço → Partida*
  - **Validação:** os trilhos das 6 Áreas de Desenvolvimento (*FACEIS*) são validados em reunião de Bando / Patrulha / Equipa / Tribo, e a etapa é validada em Conselho de Guias, com acompanhamento da Equipa de Animação.
- **Fotografia e RGPD (Normas CNE):**
  - Fotografias publicadas **sempre depois** da atividade, nunca em tempo real, preferindo enquadramentos abertos ou de costas, **sem identificação nominal de menores**.
  - Autorização de participação e autorização de imagem geridas separadamente.
  - **Minimização:** zero dados clínicos (Art. 9.º) ou registos criminais (Art. 10.º) na plataforma — esses mantêm-se exclusivamente no **SIIE**.

## 6. Jornal da Comunidade (Pioneiros) e Ecossistema CNE

- **Jornal da Comunidade (III Secção · Pioneiros):**
  - Os Pioneiros são donos da redação do jornal online, escrevendo em equipa em **Google Docs partilhados** (sem contas na Área de Gestão e sem acesso a dados internos).
  - Um animador da Comunidade ou a Direção revê cada rascunho na fila editorial **Jornal dos Pioneiros** na Área de Gestão, validando três regras obrigatórias **E:MS**: (1) apenas primeiro nome de menores, (2) fotografias com consentimento de imagem verificado e (3) publicação sempre pós-atividade (sem localização em tempo real).
  - Após aprovação, o artigo é publicado no Portal Público com autoria da Equipa de Pioneiros e registo imutável em auditoria.
- **Redes Sociais e Ferramentas Oficiais CNE:**
  - **Portal Público (rodapé):** Redes Sociais do Agrupamento (Instagram, Facebook, YouTube — a configurar pela Direção no lançamento) + ligações diretas para **Escutismo.pt** (`https://escutismo.pt/`), **mySIIE** (`https://mysiie.escutismo.pt/`), **SIIE** (`https://siie.escutismo.pt/`) e **E:MS · Movimento Seguro** (`https://movimento-seguro.escutismo.pt/`, incluindo reporte de ocorrências).
  - **Área de Gestão (Visão Geral):** painel de acesso rápido para dirigentes e animadores com **SIIE**, **SIIC** (`https://siic.escutismo.pt/`), **GeoScouts** (`https://protecaocivil.escutismo.pt/geoscouts/`), **E:MS** e **Escutismo.pt**.

## 7. Mapeamento para a Abordagem 1 (`escutismo.pt`)

| Superfície | Tecnologia | O que controlamos |
|---|---|---|
| **Portal Público** | Google Sites (`escutismo.pt`) | Tema com cores oficiais `#1E6042`/`#2B966C`, cabeçalhos com banners `AGR.1246`, Jornal da Comunidade dos Pioneiros, páginas e Google Calendar público nativos do Google Sites, mais blocos HTML autónomos acessíveis para secções interativas e cartões. |
| **Área de Gestão** | Google Apps Script Web App (`escutismo.pt`) | Interface HTML/CSS/JS a 100% do sistema de design acima, aberta em separador dedicado com `HtmlService.XFrameOptionsMode.DEFAULT` (bloqueio nativo de `iframe` contra *clickjacking*), acesso por código enviado ao email do SIIE (só a Direção tem email `@escutismo.pt`; ver desenho da plataforma; auxiliares não acedem), controlo de acesso no servidor por secção sobre Sheets na Drive Partilhada, fila editorial do Jornal dos Pioneiros (Docs → E:MS → Portal), proteção anti-*Formula Injection* e sincronização com Google Calendar. |

## 8. Propostas Visuais em Avaliação (Galeria da Direção — 5 Opções)

Todas as 5 propostas partilham integralmente a mesma identidade CNE 2025, regras de privacidade RGPD/E:MS, cabeçalhos `<meta>` de CSP e `Referrer-Policy`, e a mesma Área de Gestão (`area-gestao.html`):

1. **Opção 1 — Editorial Base (`portal-publico.html`):** estrutura direta para Google Sites com alternador Computador/Telemóvel, notas técnicas e imagens WebP externas otimizadas.
2. **Opção 2 — Campo & Ar Livre (`proposta-campo.html`):** inspirada em `bedimcode/responsive-camping-website`, com abertura ilustrada em camadas (montanha, pinhal e tenda CNE) sobre céu de bruma, cartões sempre nítidos e acordeão nativo.
3. **Opção 3 — Expedição Fotográfica (`proposta-expedicao.html`):** inspirada em `bedimcode/responsive-travel-website`, com hero fotográfico imersivo, colagens assimétricas e carrossel scroll-snap acessível das 4 secções (todas visíveis em computador e com contraste AAA).
4. **Opção 4 — Institucional Comunitário (`proposta-institucional.html`):** inspirada em `Priyansh42/IT-Company-Website`, com ondas animadas no hero, títulos em cantoneira CNE, cartões de secção em grelha, contactos completos (incluindo IV · Clã) e FAQ nativo com sinal `+`.
5. **Opção 5 — Caderno de Campo (`proposta-caderno.html`, recomendação de autor):** papel quente `#FAF8F2` com curvas topográficas subtis, leitura de conforto extremo (`16–18px`, entrelinha `1.65`, medida até `62ch`, contraste AAA), faixa imediata «Este Sábado no 1246», seletor interativo por idade do educando (`6–22 anos`), gazeta «A Bússola do 1246» (Pioneiros) e agenda filtrável com exportação `.ics`.

