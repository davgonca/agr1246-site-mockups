# Plano A — Melhoria dos protótipos do Agrupamento 1246

> Execução em modo nativo, tarefa a tarefa, um commit por tarefa. Cada tarefa só está concluída com a verificação indicada a passar.

**Objetivo:** tornar os 7 protótipos mais fáceis de manter, mais leves, mais seguros e acessíveis, **sem alterar o aspeto** (verificado por comparação de capturas de ecrã antes/depois).

**Arquitetura:** tokens CSS partilhados (`DESIGN.md` → `:root`), CSS/JS de página em ficheiros externos (CSP sem `'unsafe-inline'` em scripts), dados comuns das secções num único `js/agr-data.js`, imagens responsivas, e uma suíte de testes local + GitHub Action.

**Stack:** HTML/CSS/JS estático (sem framework), Node 22, Playwright (já instalado), axe-core, html-validate.

## Restrições globais
- Zero dados reais; todo o conteúdo de demonstração mantém `(Demo)`.
- Português de Portugal em todo o texto novo.
- Manter `noindex`, `robots.txt` e CSP restritiva (`default-src 'none'`).
- Não alterar o conteúdo visível nem a ordem das secções (exceto o aviso «Maquete» na Área de Gestão e a folha de impressão).
- A decisão «qual das 5 opções avança» fica para a Direção: nenhuma proposta é removida.

## Foco de revisão (falhas prováveis que as tarefas devem cobrir)
1. Scripts externos com CSP `'self'` falham em silêncio se o caminho estiver errado → teste: zero erros de consola em todas as páginas.
2. Trocar hex por variáveis pode mudar cores → teste: diferença de pixéis ≤ 0,1 % face à base.
3. `srcset` mal dimensionado em ecrãs 2× → teste: peso mobile ≤ orçamento e imagem do hero continua nítida a 390 px @2×.
4. Impressão: página da agenda não pode ficar cortada ou com fundos escuros → teste de emulação `print`.
5. Separadores: setas/Home/End a funcionar sem prender o foco.

## Ficheiros
- Criar: `tokens.css`, `print.css`, `js/agr-data.js`, `js/<página>.js` ×6, `css/<página>.css` ×6, `img/*-480.webp`, `img/*-960.webp`, `tests/run.mjs`, `package.json`, `.github/workflows/qualidade.yml`, `docs/handoff/esquema-sheets.md`, `docs/handoff/matriz-permissoes.md`
- Modificar: as 7 páginas HTML, `styles.css`, `README.md`, `DESIGN.md`

---

### Tarefa 1 — Rede de segurança (testes e linha de base)
- [ ] `tests/run.mjs`: servidor estático local + Playwright; para cada página, a 390 px e 1366 px: sem erros de consola, sem overflow horizontal, um só `<h1>`, peso de transferência; axe-core sem violações `serious/critical`; links internos e âncoras `#id` existentes.
- [ ] `tests/visual.mjs`: `baseline` guarda capturas em `tests/.shots/base/`, `compare` gera as novas e falha se >0,1 % dos pixéis diferirem.
- [ ] `package.json` com scripts `test`, `test:visual`, `lint:html`.
- [ ] Gerar a linha de base **antes** de qualquer alteração. Commit.

### Tarefa 2 — Tokens CSS
- [ ] `tokens.css` com todas as variáveis do `DESIGN.md` (`--cne-green-dark`, …).
- [ ] Substituir hex por `var(--…)` em `styles.css` e nos blocos `<style>`; ligar `tokens.css` nas páginas.
- [ ] Verificação: `test:visual compare` sem diferenças. Commit.

### Tarefa 3 — Scripts e estilos externos (CSP)
- [ ] Mover cada `<script>` inline para `js/<página>.js` e cada `<style>` para `css/<página>.css` (com `defer`).
- [ ] CSP: `script-src 'self'` (sem `'unsafe-inline'`). `style-src` mantém `'unsafe-inline'` apenas por causa dos atributos `style=` pontuais.
- [ ] `js/agr-data.js`: metadados canónicos das secções (nome, cores, etapas, email) consumidos pelas páginas que os duplicam.
- [ ] Verificação: `npm test` sem erros de consola + `compare` sem diferenças. Commit.

### Tarefa 4 — Imagens responsivas
- [ ] Gerar variantes 480/960 px de cada imagem (WebP, qualidade 78).
- [ ] `srcset` + `sizes` em todos os `<img>`; manter `width`/`height`, `fetchpriority` no herói e `loading="lazy"` no resto; ajustar `preload` com `imagesrcset`.
- [ ] Orçamento: Expedição mobile ≤ 450 KB, restantes ≤ 350 KB (teste falha acima). Commit.

### Tarefa 5 — Acessibilidade, impressão e clareza da maquete
- [ ] `print.css`: esconder navegação/hero decorativo, fundo branco, tipografia a 11 pt, URLs dos links visíveis, `break-inside: avoid` nos cartões; aplicar à agenda e fichas das secções.
- [ ] Teclado dos separadores: setas, Home, End e `tabindex` roving em todas as páginas com `role="tab"`.
- [ ] `aria-live="polite"` nas regiões que mudam por JS (filtros, seletor de idade, resultados).
- [ ] Área de Gestão: faixa fixa «Maquete visual — papéis simulados no navegador; o controlo de acesso real é feito no servidor (Apps Script)».
- [ ] Verificação: axe a zero, teste de teclado e emulação `print`. Commit.

### Tarefa 6 — Qualidade contínua
- [ ] `lint:html` com html-validate (regras `recommended`, exceções documentadas).
- [ ] `.github/workflows/qualidade.yml`: `npm ci` → `lint:html` → `test`.
- [ ] Commit.

### Tarefa 7 — Handoff para Apps Script
- [ ] `docs/handoff/esquema-sheets.md`: folhas, colunas, tipos e quem escreve/lê (derivado do estado da Área de Gestão: atividades, presenças, percurso, especialidades, jornal).
- [ ] `docs/handoff/matriz-permissoes.md`: papéis × operações, regras E:MS e RGPD.
- [ ] Atualizar `README.md` e `DESIGN.md` (secção de estrutura, build, testes). Commit.

## Autoverificação do plano
- Cobertura dos 6 passos do Plano A: passo 1 (decisão) fica para a Direção; 2→T1–T3, 3→T4, 4→T3+T5, 5→T1+T6, 6→T7.
- Nomes consistentes: `js/agr-data.js`, `tokens.css`, `print.css`, `tests/run.mjs`, `tests/visual.mjs`.

## Resultado e desvios (preenchido no fim da execução)
- **Concluídas:** T1–T7. Regressão visual a 0,000 % após tokens e extração de scripts/estilos; diferenças só nas tarefas que mudam o aspeto de propósito (fotografias responsivas e aviso de maquete).
- **Peso em telemóvel:** Expedição 767 → 311 KB; portal 358 → 177 KB; Caderno 334 → 154 KB.
- **Desvio — `aria-live`:** não foi acrescentado aos painéis de separadores (os separadores já anunciam a seleção; uma região viva tornaria a leitura repetitiva). Foi acrescentado o anúncio do filtro de secção na Área de Gestão. O Caderno e a Expedição já tinham regiões vivas.
- **Desvio — classes de cor:** em vez de manter `bg-[#1E6042]`, as classes foram renomeadas para nomes semânticos (`bg-cne-green-dark`), para que a cor fique num só sítio.
- **Por decidir pela Direção:** escolha da opção final (passo 1) e horários reais por secção (as propostas divergem entre si).
