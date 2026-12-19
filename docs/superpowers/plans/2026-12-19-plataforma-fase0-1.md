# Plataforma do Agrupamento 1246 — Fase 0 (spike) e Fase 1 (entrada + documentos) — Plano de Implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Validar os 5 riscos técnicos do desenho (Fase 0) e, só se passarem, construir a entrada por código alfanumérico, a lista de conselheiros e os documentos oficiais com «Tomei conhecimento» (Fase 1).

**Architecture:** Toda a lógica que decide algo (códigos, sessões, limites, numeração, estados das atas, importação, leituras, retenção, autorização) vive em módulos JavaScript **puros**, sem dependências do Apps Script, testados em Node com `node:test`. A cola do Apps Script (`.gs`) é fina: implementa as interfaces `repo`, `store`, `clock`, `randomBytes`, `sha256`, `sendCode` e serve o HTML. Um contrato de repositório (`runRepoContract`) corre em Node contra um repositório em memória e, dentro do Apps Script, contra a folha real.

**Tech Stack:** JavaScript (CommonJS nos módulos `plataforma/`), `node:test`, Google Apps Script (runtime V8), Google Sheets / CacheService / LockService / MailApp / DriveApp, Playwright + axe (já no repositório) para o ecrã.

**Spec:** `docs/superpowers/specs/2026-12-19-plataforma-agrupamento-design.md` (aprovada pela Direção em 2026-12-19)

## Estrutura de ficheiros

```
plataforma/
  package.json                      {"type":"commonjs","private":true}  (os módulos têm de ser CJS: o package.json da raiz é ESM)
  spike/guia.md                     guia passo-a-passo para a Direção (Tarefa 2)
  spike/resultados-template.md      tabela de resultados + decisão
  spike/scripts/*.gs                scripts de teste (S1…S6)
  apps-script/
    appsscript.json                 manifesto (web app: executa como o implementador, acesso «qualquer pessoa»)
    src/lib/*.js                    módulos puros (UMD: `module.exports` em Node, `PLAT.<nome>` no Apps Script)
    src/gs/*.gs                     cola do Apps Script
    src/ui/*.html                   Index, Estilos, Cliente
  tests/*.test.js                   testes node:test dos módulos puros
  docs/instalacao.md, docs/aceitacao-fase1.md, docs/guias/*.md
tests/plataforma-ui.mjs             teste Playwright do ecrã (raiz, ESM, reutiliza tests/lib.mjs)
```

## Global Constraints

- **Código:** 8 caracteres, letras maiúsculas e algarismos, **nunca só números**; alfabeto sem `0/O` e `1/I/L`; mostrado `K7M2-QX4P`; a entrada aceita maiúsculas e minúsculas; válido **10 minutos**, **uso único**; só se guarda o *hash*; **máximo de 5 tentativas por código**; limites de pedidos por email e por hora; email desconhecido recebe **exatamente a mesma resposta**.
- **Sessão:** curta (horas); validada **no servidor** em todos os pedidos; retirar o conselheiro da lista corta o acesso no pedido seguinte.
- **Papéis:** Público, Conselheiro, Editor responsável, Direção. Só a Direção emite documentos e importa a lista. Qualquer conselheiro autenticado lê circulares e ordens de serviço.
- **Numeração automática por tipo e ano:** `OS 2027/003`, `CIR 2027/011`, `ATA-CA 2027/002`, `ATA-DIR 2027/005`.
- **Atas:** estados *Rascunho → Em aprovação → Aprovada*; ata aprovada **não se edita** (correção = nova versão, anterior arquivada); ATA-CA aprovada é lida por conselheiros e a Direção só regista «Aprovada na reunião de (data)»; **ATA-DIR só a Direção vê**.
- **A plataforma não envia circulares** nem outras mensagens ao Agrupamento (só envia o código de entrada). Gera a versão pronta a copiar (texto e PDF).
- **«Tomei conhecimento»:** opcional por ordem de serviço; painel «lida por X de Y»; sem lembretes.
- **Retenção:** documentos e atas sem prazo; «Tomei conhecimento» 2 anos; auditoria 5 anos; conselheiro que sai perde o acesso de imediato e fica só na auditoria (5 anos).
- **Privacidade:** nada de menores nem contactos de pais; auditoria só de acrescentar; conteúdo mostrado como **texto**, nunca HTML; anti-injeção de fórmulas nas folhas.
- **Idioma:** todo o texto visível em português europeu (pt-PT). Acessibilidade WCAG 2.1 AA no ecrã.
- **Fora deste plano:** calendário (Fase 2), notícias e jornais (Fase 3), site público no Sites (Fase 4).

## Review Focus

Entradas e falhas que o desenho implica mas que ninguém pensaria em testar à primeira (a mais provável primeiro). Cada linha tem o seu teste na tarefa indicada.

1. **Importação de CSV errado apaga acessos** (ficheiro vazio, colunas trocadas, exportação parcial): deve recusar, nunca remover ninguém da Direção, e mostrar uma pré-visualização antes de aplicar. → Tarefa 7.
2. **Duplo clique em «Tomei conhecimento»** (ou pedido repetido): um só registo, a data da primeira confirmação, contagem «X de Y» intacta. → Tarefas 10, 12 e 14.
3. **Conselheiro removido com sessão ainda válida**: o pedido seguinte falha, mesmo com o token dentro da validade. → Tarefas 5 e 12.
4. **Texto com HTML ou fórmulas** (`<img onerror>`, `=HYPERLINK(...)`) no título ou corpo: guardado e mostrado como texto, sem executar nada. → Tarefas 11 (contrato do repositório, também corrido na folha real por `selfTest()` na Tarefa 13) e 14 (ecrã).
5. **Numeração com falhas, anos novos e dois emissores em simultâneo**: nunca repetir um número; recomeçar em `/001` a 1 de janeiro; usar o maior número e não a contagem. → Tarefas 6 e 11.

---

## Parte A — Preparação (sem risco)

### Task 1: Corrigir o pressuposto dos emails e marcar o desenho como aprovado

**Files:**
- Modify: `docs/superpowers/specs/2026-12-19-plataforma-agrupamento-design.md`, `README.md`, `DESIGN.md`, `docs/handoff/esquema-sheets.md`, `docs/handoff/matriz-permissoes.md`

- [ ] **Step 1:** No desenho: mudar o estado do cabeçalho para «aprovado pela Direção em 2026-12-19»; na secção 9, esclarecer que **só a falha do ponto 1 obriga ao plano B (WordPress)**; a falha do ponto 2 só implica abrir o painel numa página própria ligada a partir do Sites (o painel da Fase 1 já é uma página própria).
- [ ] **Step 2:** Em `README.md`, `DESIGN.md` e `docs/handoff/*`, localizar com `grep -rn "@escutismo.pt"` cada frase que diz que dirigentes/animadores têm email institucional e substituí-la por: «só a Direção tem email institucional; os conselheiros entram por código enviado ao email do SIIE (ver desenho da plataforma)». Marcar os documentos de handoff como «hipótese anterior, substituída pelo desenho da plataforma nos pontos de autenticação».
- [ ] **Step 3:** Verificar: `grep -rn "dirigentes.*@escutismo.pt\|animadores.*@escutismo.pt" README.md DESIGN.md docs/handoff` não devolve linhas; `npm run lint:html && npm test` passam (nada de HTML mudou).
- [ ] **Step 4:** Commit `docs: corrigir pressuposto dos emails e aprovar desenho da plataforma`.

---

## Parte B — Fase 0: spike (2 h, feito pela Direção)

### Task 2: Guia do spike, scripts de teste e modelo de resultados

**Files:**
- Create: `plataforma/spike/guia.md`, `plataforma/spike/resultados-template.md`, `plataforma/spike/scripts/S1-login-anonimo.gs`, `S2-embed-sessao.gs`, `S3-quotas-cache.gs`, `S4-pdf-privado.gs`, `S5-impressao.html`, `S6-umd.gs`

**Interfaces:**
- Produces: `plataforma/spike/resultados.md` (preenchido pela Direção) com, por teste, **Passou / Falhou / Parcial**, os números medidos e a decisão da Porta G0 (abaixo).

O guia está em pt-PT, em passos numerados que alguém sem experiência de programação consegue seguir: pré-requisitos (uma conta da Direção `@escutismo.pt`; um segundo browser/perfil **sem sessão Google**; um email que não seja da Google), como criar o projeto Apps Script na Drive Partilhada, colar cada script, implementar como «Aplicação Web», e o que observar. Cada teste termina com uma linha «Passou se… / Falhou se…».

- [ ] **Step 1: Escrever os scripts** (cada um com `doGet` e as funções indicadas; sem segredos no código):
  - **S1 — entrada anónima por código.** `doGet` serve um formulário; `pedirCodigoTeste(email)` gera um código com 8 símbolos do alfabeto `23456789ABCDEFGHJKMNPQRSTUVWXYZ` tirados de `Utilities.getUuid()` (dígitos hexadecimais como fonte de bytes), envia-o por `MailApp` e guarda `SHA-256(sal+código)` em `CacheService` com TTL de 600 s; `verificarTeste(email, código)` compara e apaga. **Passou se:** num perfil sem login Google, o formulário abre, o email chega (indicar tempo e se foi para spam) e o código entra; **Falhou se** a Google pedir login ou o administrador do domínio bloquear «Qualquer pessoa» nas aplicações web (anotar a mensagem exata). Gerar também 5 000 códigos e imprimir a frequência por símbolo (esperado: sem símbolo a fugir muito de 1/31).
  - **S2 — sessão dentro do Sites.** Página que grava `sessionStorage`, `localStorage` e um cookie, recarrega e lê; chama `google.script.run` e mostra o resultado. Testar (a) aberta diretamente, (b) incorporada numa página de teste do Google Sites por URL e por código de incorporação. **Passou se** o `google.script.run` responde e o armazenamento persiste na recarga; anotar quais dos três mecanismos funcionam dentro do Sites (o plano usa o token em memória, por isso só é necessário que `google.script.run` funcione).
  - **S3 — quotas e cache.** Imprime `MailApp.getRemainingDailyQuota()`; grava no `CacheService` com TTL 21600 s e lê passado 1 minuto; mede o tempo de 20 chamadas seguidas a `google.script.run`; testa `LockService.getScriptLock().tryLock(5000)` com dois separadores a chamar em simultâneo. **Passou se** quota diária ≥ 100 emails (anotar o valor), cache lê de volta, e o segundo pedido espera pelo cadeado em vez de colidir.
  - **S4 — PDF privado.** Ficheiros PDF de 1, 5 e 10 MB numa pasta **sem partilha por ligação**; `lerPdfBase64(id)` devolve o conteúdo e o cliente abre-o num `Blob`. **Passou se** abre sem pedir login Google; anotar o **tamanho máximo que funciona** (isto decide o limite de anexos da secção 12 do desenho). Confirmar que o endereço da pasta/ficheiro **não** abre num browser sem sessão.
  - **S5 — impressão e telemóvel.** Página com texto longo e botão `window.print()`; abrir no telemóvel e imprimir para PDF, aberta diretamente e dentro do Sites. **Passou se** o PDF sai legível, sem cortes.
  - **S6 — módulos UMD no Apps Script.** Colar `plataforma/apps-script/src/lib/umd-exemplo.js` (3 linhas, ver Step 2) e correr `typeof PLAT` e `PLAT.exemplo.ola()`. **Passou se** devolve `object` e `'ola'`. Testar ainda que gravar `=1+1` numa célula formatada como texto simples (`@`) com `setValues` fica como texto e não é calculado, e que `'=1+1` lido de volta não perde caracteres.
- [ ] **Step 2: Criar o padrão UMD de referência** `plataforma/apps-script/src/lib/umd-exemplo.js`: `(function (root) { var m = { ola: function () { return 'ola'; } }; if (typeof module !== 'undefined' && module.exports) module.exports = m; else { root.PLAT = root.PLAT || {}; root.PLAT.exemplo = m; } })(this);`. É o formato que **todos** os módulos da Parte C seguem.
- [ ] **Step 3: Escrever `resultados-template.md`** com uma linha por teste (S1–S6: resultado, números, observações) e a **Porta G0**:

  | Resultado | Decisão |
  |---|---|
  | S1 falha | **Parar.** A Parte C fica anulada; abrir novo plano para WordPress no Plesk (abordagem B do desenho). |
  | S1 passa, S3 com quota < 100/dia | Continuar, mas limitar pedidos de código (Config) e reavaliar com a Direção. |
  | S4 falha ou máximo < 1 MB | Continuar **sem anexos PDF**: circulares e atas só em texto na Fase 1; registar o limite. |
  | S2 falha | Continuar; na Fase 4 o painel abre numa página própria ligada a partir do Sites. |
  | S5 falha | Continuar; a impressão faz-se a partir da página própria. |
  | S6 falha na formatação de texto | Rever a estratégia anti-fórmulas das Tarefas 11 e 13 antes de as começar. |

- [ ] **Step 4: Verificar sintaxe** dos scripts: `for f in plataforma/spike/scripts/*.gs; do node --check "$f" || echo FAIL $f; done` — sem `FAIL`. Verificar que `grep -rn "password\|@escutismo.pt" plataforma/spike` não devolve emails reais nem segredos.
- [ ] **Step 5:** Commit `spike: guia, scripts de teste e modelo de resultados da Fase 0`; abrir/atualizar a PR e **parar aqui**.

**Porta G0 (não é uma tarefa de código):** a Direção corre o guia, preenche `plataforma/spike/resultados.md` e envia-o. A Parte C só começa depois de eu e a Direção lermos o resultado e aplicarmos a tabela acima.

---

## Parte C — Fase 1 (só depois da Porta G0)

Branch nova a partir de `main`: `claude/plataforma-fase1`.

### Task 3: Arrancar o pacote `plataforma/` e o teste na CI

**Files:**
- Create: `plataforma/package.json`, `plataforma/tests/umd.test.js`
- Modify: `package.json` (raiz), `.github/workflows/qualidade.yml`

- [ ] **Step 1: Teste** `umd.test.js`: `require('../apps-script/src/lib/umd-exemplo.js').ola() === 'ola'`.
- [ ] **Step 2:** `plataforma/package.json` = `{"name":"plataforma-1246","private":true,"type":"commonjs"}`; script na raiz `"test:plataforma": "node --test plataforma/tests/*.test.js"` (o glob é obrigatório: no Node 22 passar só a pasta falha com MODULE_NOT_FOUND).
- [ ] **Step 3:** Correr `npm run test:plataforma` → PASS. No workflow, acrescentar o passo `npm run test:plataforma` depois de `npm test`.
- [ ] **Step 4:** Commit `plataforma: pacote CJS, teste node:test e passo de CI`.

### Task 4: Códigos de entrada (`codes.js`)

**Files:** Create `plataforma/apps-script/src/lib/codes.js`; Test `plataforma/tests/codes.test.js`

**Interfaces — Produces:**
```js
ALPHABET            // '23456789ABCDEFGHJKMNPQRSTUVWXYZ' (31 símbolos)
generateCode(randomBytes: (n:number)=>number[]): string          // 8 símbolos, sem hífen
formatCode(code: string): string                                  // 'K7M2QX4P' -> 'K7M2-QX4P'
normalizeCode(input: string): string | null                      // maiúsculas, sem espaços/hífen; null se inválido
hashCode(code: string, salt: string, sha256: (s:string)=>string): string  // sha256(salt + ':' + code)
```

- [ ] **Step 1: Testes que falham.**
```js
test('alfabeto tem 31 símbolos e exclui 0 O 1 I L', () => {
  assert.equal(ALPHABET.length, 31);
  for (const c of '0O1IL') assert.ok(!ALPHABET.includes(c));
});
test('descarta bytes >= 248 (sem enviesamento)', () => {
  const q = [255, 248, 0, 8, 1, 9, 2, 10, 3, 11];
  assert.equal(generateCode(n => q.splice(0, n)), '2A3B4C5D');
});
test('nunca só números nem só letras: repete até ter ambos', () => {
  const lotes = [[0,0,0,0,0,0,0,0], [0,8,1,9,2,10,3,11]];
  assert.equal(generateCode(() => lotes.shift()), '2A3B4C5D');
});
test('formatCode e normalizeCode', () => {
  assert.equal(formatCode('K7M2QX4P'), 'K7M2-QX4P');
  for (const v of [' k7m2 qx4p ', 'K7M2-QX4P', 'k7m2qx4p']) assert.equal(normalizeCode(v), 'K7M2QX4P');
  assert.equal(normalizeCode('K7M2QX4'), null);      // 7 símbolos
  assert.equal(normalizeCode('K7M2-QX4O'), null);    // O não existe no alfabeto
});
test('hashCode usa o sal e não revela o código', () => {
  const h = hashCode('K7M2QX4P', 'sal', s => 'H(' + s + ')');
  assert.equal(h, 'H(sal:K7M2QX4P)');
});
```
- [ ] **Step 2:** `node --test plataforma/tests/codes.test.js` → FAIL (módulo inexistente).
- [ ] **Step 3: Implementar** com amostragem por rejeição (aceitar byte `< 248`, índice `byte % 31`) e repetir o código completo até conter ≥ 1 letra e ≥ 1 algarismo; módulo UMD (`PLAT.codes`).
- [ ] **Step 4:** testes → PASS. **Step 5:** commit `plataforma: códigos alfanuméricos de entrada`.

### Task 5: Fluxo de entrada, limites e sessões (`auth.js`)

**Files:** Create `plataforma/apps-script/src/lib/auth.js`; Test `plataforma/tests/auth.test.js`, helper `plataforma/tests/helpers/fakes.js` (`makeStore()` com TTL controlado pelo relógio, `makeClock()`, `makeAuthDeps()`)

**Interfaces:**
- Consumes: `codes.js` (Tarefa 4).
- Produces:
```js
createAuth(deps: AuthDeps, config?: Partial<AuthConfig>): {
  requestCode(email: string): {ok: true},                       // sempre igual, exista ou não
  verifyCode(email: string, code: string): {ok: true, token: string, nome: string, papel: 'conselheiro'|'direcao'} | {ok: false, erro: 'codigo_invalido'},
  checkSession(token: string): {email: string, nome: string, papel: string} | null,
  logout(token: string): void
}
AuthDeps = { repo: {findConselheiro(emailNorm): {email,nome,papel,ativo:boolean}|null},
             store: {get(k): string|null, put(k, v, ttlSec): void, remove(k): void},
             clock(): number /*ms*/, randomBytes(n): number[], sha256(s): string,
             sendCode(emailNorm: string, formattedCode: string): void }
AuthConfig = { codeTtlSec: 600, maxAttempts: 5, maxRequestsPerEmailPerHour: 5,
               maxRequestsPerHourTotal: 40, sessionTtlSec: 14400, salt: string }
```
Os valores de limites por hora e a sessão de 4 h são **propostas minhas** (o desenho só diz «limite» e «horas»); vão para a folha `Config`.

- [ ] **Step 1: Testes que falham** (todos com `makeAuthDeps()`; `sendCode` regista chamadas):
  - `email conhecido recebe código formatado` → 1 chamada a `sendCode` com `/^[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/`; `email desconhecido devolve exatamente a mesma resposta` (`deepEqual` com `{ok:true}`) e **0** chamadas; conselheiro com `ativo:false` comporta-se como desconhecido.
  - `email com maiúsculas e espaços` (`' David@Gmail.com '`) encontra `david@gmail.com`.
  - `só o hash fica na store`: nenhum valor em `store` contém o código em claro nem o token.
  - `código certo entra; segunda utilização falha` (uso único); `expira aos 10 min` (relógio +601 s); `6.ª tentativa com o código certo falha depois de 5 erradas`.
  - `6.º pedido na mesma hora devolve {ok:true} mas não envia`; após +1 h volta a enviar; `limite total por hora` idem.
  - `resposta de falha é igual para email desconhecido e código errado` (`{ok:false, erro:'codigo_invalido'}`).
  - `sessão válida até 4 h; a seguir null`; **`sessão de conselheiro removido ou inativo → null no pedido seguinte`** (Review Focus 3); `logout` invalida o token.
- [ ] **Step 2:** FAIL. **Step 3: Implementar** `createAuth`: chaves de `store` `code:<sha(email)>` (hash, tentativas, validade), `rl:e:<sha(email)>:<hora>` e `rl:t:<hora>` (contadores), `sess:<sha(token)>` (email); `checkSession` volta a consultar `repo.findConselheiro` em **cada** chamada. Token = 32 símbolos do mesmo alfabeto via `randomBytes`.
- [ ] **Step 4:** PASS. **Step 5:** commit `plataforma: entrada por código, limites e sessões`.

### Task 6: Numeração dos documentos (`numbering.js`)

**Files:** Create `plataforma/apps-script/src/lib/numbering.js`; Test `plataforma/tests/numbering.test.js`

**Interfaces — Produces:** `TIPOS = ['OS','CIR','ATA-CA','ATA-DIR']`; `nextNumber(tipo: string, ano: number, existentes: {tipo:string, ano:number, seq:number}[]): {seq: number, numero: string}` (lança `Error('tipo_invalido')`).

- [ ] **Step 1: Testes.**
```js
assert.deepEqual(nextNumber('OS', 2027, []), { seq: 1, numero: 'OS 2027/001' });
assert.equal(nextNumber('OS', 2027, [s('OS',2027,1), s('OS',2027,2), s('OS',2027,5)]).numero, 'OS 2027/006'); // maior, não contagem
assert.equal(nextNumber('CIR', 2027, [s('OS',2027,9), s('CIR',2026,40)]).numero, 'CIR 2027/001');             // outro tipo/ano ignorados
assert.equal(nextNumber('ATA-CA', 2027, [s('ATA-CA',2027,1)]).numero, 'ATA-CA 2027/002');
assert.equal(nextNumber('ATA-DIR', 2027, [s('ATA-DIR',2027,999)]).numero, 'ATA-DIR 2027/1000');               // sem truncar
assert.throws(() => nextNumber('XX', 2027, []), /tipo_invalido/);
```
- [ ] **Step 2–5:** FAIL → implementar → PASS → commit `plataforma: numeração por tipo e ano`.

### Task 7: Importação da lista do SIIE (`conselheiros-import.js`)

**Files:** Create `plataforma/apps-script/src/lib/conselheiros-import.js`; Test `plataforma/tests/conselheiros-import.test.js`

**Interfaces — Produces:**
```js
parseConselheirosCsv(text: string): {rows: {email:string, nome:string}[], errors: {linha:number, motivo:string}[]}
diffConselheiros(atuais: Conselheiro[], novos: {email,nome}[]): {adicionar: Conselheiro[], remover: Conselheiro[], manter: Conselheiro[], avisos: string[]} | {erro: 'lista_vazia'|'perda_excessiva'}
Conselheiro = {email: string, nome: string, papel: 'conselheiro'|'direcao', ativo: boolean}
```
**Pressuposto a confirmar:** não vi uma exportação real do SIIE. O *parser* aceita cabeçalhos `email|e-mail|correio eletrónico` e `nome|name`, separador `,` ou `;` (deteção automática), aspas e BOM. **Antes de fechar esta tarefa, pedir à Direção um CSV de exemplo (sem dados reais, só os cabeçalhos e 2 linhas fictícias)** e ajustar `HEADER_ALIASES`.

- [ ] **Step 1: Testes.** `aceita ; e , e BOM`; `normaliza email (minúsculas, trim) e ignora duplicados com aviso`; `linha sem @ vai para errors com o número da linha`; `cabeçalho desconhecido → erro explícito`.
  - **Review Focus 1:** `CSV vazio → {erro:'lista_vazia'}`; `CSV que removeria mais de 50 % dos conselheiros → {erro:'perda_excessiva'}` (o limiar é parâmetro, por omissão 0,5); `nunca remove papel 'direcao'` (aparece em `manter` com aviso «não consta do SIIE»); `novos entram com papel 'conselheiro' e ativo true`; `quem já existe mantém papel e ativo` (reimportar não apaga a marcação da Direção).
- [ ] **Step 2–5:** FAIL → implementar → PASS → commit `plataforma: importação e diferenças da lista do SIIE`.

### Task 8: Regras dos documentos e das atas (`documents.js`)

**Files:** Create `plataforma/apps-script/src/lib/documents.js`; Test `plataforma/tests/documents.test.js`

**Interfaces:**
- Consumes: `numbering.TIPOS`.
- Produces:
```js
Documento = {id, tipo, ano, seq, numero, versao: number, titulo, data /*yyyy-mm-dd*/, corpo, ficheiroId: string|null,
             exige_leitura: boolean, publico_alvo: string|null, estado: string, aprovada_em: string|null, substituida: boolean, autor: string}
validateDraft(d): {ok: true} | {ok: false, erros: string[]}
canRead(doc: Documento, papel: 'conselheiro'|'direcao'): boolean
canEdit(doc: Documento): boolean
applyTransition(doc: Documento, para: string, ctx: {papel: string, data?: string}): Documento   // lança Error('transicao_invalida'|'sem_permissao')
newVersion(doc: Documento): Documento      // versao+1, estado 'Rascunho', mesmo número; o anterior fica substituida=true (devolvido por quem chama)
```
Estados (proposta minha para OS/CIR): *Rascunho → Publicado*. Atas: *Rascunho → Em aprovação → Aprovada* e *Em aprovação → Rascunho*.

- [ ] **Step 1: Testes.**
  - `validateDraft`: título vazio ou > 200 → erro; corpo > 20 000 → erro; `exige_leitura` só em `OS`; sem corpo e sem ficheiro → erro; data inválida (`2027-02-30`) → erro; tipo inválido → erro.
  - `canRead`: OS/CIR `Publicado` → conselheiro sim; `Rascunho` → só direcao; `ATA-CA` → conselheiro só se `Aprovada` **e** não substituída; `ATA-DIR` → **nunca** conselheiro; direcao lê tudo.
  - `applyTransition`: `Em aprovação → Aprovada` exige `ctx.data` e regista `aprovada_em`; conselheiro → `sem_permissao`; `Aprovada → Rascunho` → `transicao_invalida`.
  - `canEdit` falso para `Aprovada` e `Publicado`; `newVersion(Aprovada)` dá `versao 2`, `Rascunho`, mesmo `numero`, `aprovada_em null`.
- [ ] **Step 2–5:** FAIL → implementar → PASS → commit `plataforma: estados, visibilidade e versões dos documentos`.

### Task 9: Circular pronta a copiar (`circular.js`)

**Files:** Create `plataforma/apps-script/src/lib/circular.js`; Test `plataforma/tests/circular.test.js`

**Interfaces — Produces:** `PUBLICOS_ALVO = ['Todos','Conselheiros']` + etiquetas por secção `Secção: <nome>` e `Pais: <nome>` geradas a partir de `SECTION_IDS` de `js/agr-data.js` (passadas por parâmetro); `renderCircularText(doc: Documento, nomePublicoAlvo: string): string`.

- [ ] **Step 1: Teste** com um documento fixo: `renderCircularText({numero:'CIR 2027/011', titulo:'Acampamento de Natal', data:'2027-12-19', corpo:'Olá a todos.', ...}, 'Todos')` devolve exatamente `"CIR 2027/011 — Acampamento de Natal\nPara: Todos\nData: 19 de dezembro de 2027\n\nOlá a todos.\n\nDireção do Agrupamento 1246"`; teste dos 12 meses por extenso (nomes num *array* próprio, sem `Intl`, que pode não existir no Apps Script).
- [ ] **Step 2–5:** FAIL → implementar → PASS → commit `plataforma: texto de circular pronto a copiar`.

### Task 10: «Tomei conhecimento» e retenção (`leituras.js`)

**Files:** Create `plataforma/apps-script/src/lib/leituras.js`; Test `plataforma/tests/leituras.test.js`

**Interfaces — Produces:**
```js
Leitura = {docId: string, email: string, quando: string /*ISO*/}
readStats(conselheiros: Conselheiro[], leituras: Leitura[], docId: string): {lidas: number, total: number, faltam: {email,nome}[], confirmadas: {email,nome,quando}[]}
purgeLeituras(leituras: Leitura[], nowMs: number): Leitura[]        // remove quem tem mais de 2 anos
purgeAuditoria(entradas: {quando: string}[], nowMs: number): {quando: string}[]   // mais de 5 anos
```
- [ ] **Step 1: Testes.** `«lida por 14 de 19»` com 19 ativos e 14 leituras; **o denominador só conta conselheiros ativos** e leituras de quem já saiu são ignoradas; leituras duplicadas do mesmo email contam uma vez e **ganha a primeira** (Review Focus 2); `faltam` ordenado por nome; `purgeLeituras`: 2024-12-18 sai a 2026-12-19 e 2025-12-19 fica; `purgeAuditoria` 5 anos com o mesmo limite.
- [ ] **Step 2–5:** FAIL → implementar → PASS → commit `plataforma: leituras e retenção`.

### Task 11: Contrato do repositório e repositório em memória

**Files:** Create `plataforma/apps-script/src/lib/repo-contract.js`, `plataforma/tests/helpers/memory-repo.js`; Test `plataforma/tests/memory-repo.test.js`

**Interfaces — Produces** (a interface `Repo` que a API e a folha real implementam):
```js
Repo = {
  findConselheiro(emailNorm): Conselheiro|null,
  listConselheiros(): Conselheiro[],
  replaceConselheiros(lista: Conselheiro[]): void,
  listDocumentos(): Documento[],
  getDocumento(id): Documento|null,
  createDocumento(draft): Documento,           // atribui id, ano, seq e numero, de forma atómica
  saveDocumento(doc: Documento): void,
  listLeituras(docId): Leitura[],
  addLeitura(docId, email, quandoIso): {inserida: boolean, leitura: Leitura},   // idempotente por (docId,email)
  appendAuditoria({quando, email, acao, alvo}): void,
  listAuditoria(): {quando,email,acao,alvo}[]
}
runRepoContract(makeRepo: () => Repo, assert: {equal, deepEqual, ok}): void
```
- [ ] **Step 1:** `runRepoContract` afirma: `createDocumento` ×3 do mesmo tipo/ano dá `001,002,003`; ano novo recomeça em `001`; `addLeitura` duas vezes → 2.ª `inserida:false` e `quando` da primeira; **título `=HYPERLINK("http://x","y")` e `<img src=x onerror=alert(1)>` voltam idênticos e não avaliados** (Review Focus 4); `appendAuditoria` só acrescenta (`listAuditoria` cresce, sem forma de apagar na interface); `replaceConselheiros` troca a lista toda.
- [ ] **Step 2:** `memory-repo.test.js` chama `runRepoContract(() => makeMemoryRepo(), require('node:assert/strict'))` → FAIL.
- [ ] **Step 3:** implementar `makeMemoryRepo()` (usa `nextNumber`). **Step 4:** PASS. **Step 5:** commit `plataforma: contrato do repositório e versão em memória`.

### Task 12: API da plataforma (`api.js`)

**Files:** Create `plataforma/apps-script/src/lib/api.js`; Test `plataforma/tests/api.test.js`

**Interfaces:**
- Consumes: `createAuth`, `documents`, `leituras`, `circular`, `conselheiros-import`, `Repo`.
- Produces: `createApi(deps: AuthDeps & {repo: Repo}): {handle(action: string, token: string|null, payload: object): Result}` com `Result = {ok: true, ...dados} | {ok: false, erro: 'sessao_expirada'|'sem_permissao'|'nao_encontrado'|'invalido'|'lista_vazia'|'perda_excessiva', detalhes?: string[]}`.

| Ação | Quem | Efeito |
|---|---|---|
| `pedirCodigo {email}`, `entrar {email, codigo}` | qualquer | delegam em `createAuth`; `entrar` devolve `token` |
| `sair` | sessão | invalida o token |
| `listarDocumentos {tipo?}` | conselheiro/direção | só os que `canRead` permite; lista sem corpo |
| `lerDocumento {id}` | idem | documento completo (+ `confirmadoEm` se o utilizador já confirmou); `nao_encontrado` para o que não pode ler (**não distingue de inexistente**) |
| `confirmarLeitura {id}` | conselheiro/direção | só `exige_leitura` e `Publicado`; idempotente |
| `textoCircular {id}` | direção | `renderCircularText` |
| `estatisticasLeitura {id}` | direção | `readStats` |
| `criarDocumento {rascunho}`, `guardarDocumento`, `mudarEstado {id, para, data?}`, `novaVersao {id}` | direção | validam com `documents` |
| `previsualizarImportacao {csv}`, `aplicarImportacao {csv}` | direção | `diffConselheiros`; aplicar repete a validação no servidor |

- [ ] **Step 1: Testes** (com `makeMemoryRepo()` e `makeAuthDeps()` da Tarefa 5):
  - `estranho sem token não obtém nada`: **cada** ação exceto `pedirCodigo` e `entrar` com `token=null` e com token inventado → `{ok:false, erro:'sessao_expirada'}` (iterar a lista toda de ações).
  - `conselheiro não chama ações da Direção` → `sem_permissao` (todas as marcadas «direção»).
  - `ATA-DIR invisível ao conselheiro`: não aparece em `listarDocumentos` e `lerDocumento` devolve `nao_encontrado`; idem `ATA-CA` por aprovar e versões substituídas.
  - `ata aprovada não se edita`: `guardarDocumento` → erro; `novaVersao` cria a v2 e a v1 deixa de aparecer ao conselheiro.
  - `Tomei conhecimento`: 1.ª chamada `ok`; 2.ª `ok` com o **mesmo** `confirmadoEm`; `estatisticasLeitura` mostra `lidas:1`; em documento sem `exige_leitura` → `invalido`. **Review Focus 2.**
  - **Review Focus 3:** conselheiro entra, a Direção aplica uma importação que o remove, e a chamada seguinte com o mesmo token dá `sessao_expirada`.
  - `auditoria`: `entrar`, `lerDocumento`, `confirmarLeitura`, `criarDocumento`, `mudarEstado`, `aplicarImportacao` acrescentam uma entrada cada (`email`, `acao`, `alvo`, `quando`); falhas de autorização também (`acao` com sufixo `:negado`).
  - `previsualizarImportacao` não altera a lista; `aplicarImportacao` com CSV vazio → `lista_vazia` e lista intacta.
- [ ] **Step 2–5:** FAIL → implementar `handle` como tabela `acao → {papeis, fn}` com uma única verificação de sessão à entrada → PASS → commit `plataforma: API com permissões, auditoria e leituras`.

---

## Parte D — Cola do Apps Script e ecrã

### Task 13: Cola do Apps Script e auto-teste na folha real

**Files:** Create `plataforma/apps-script/appsscript.json`, `src/gs/Code.gs`, `SheetsRepo.gs`, `CacheStore.gs`, `Mailer.gs`, `Instalar.gs`, `SelfTest.gs`, `Retencao.gs`

**Interfaces:** Consumes `Repo`, `AuthDeps`, `createApi`. Produces as funções globais `doGet()`, `chamarApi(acao: string, token: string|null, payload: object): object`, `instalar()`, `selfTest()`, `purgaDiaria()`.

- [ ] **Step 1:** `appsscript.json`: runtime V8, fuso `Europe/Lisbon`, `webapp: {executeAs: "USER_DEPLOYING", access: "ANYONE_ANONYMOUS"}`, âmbitos mínimos (`spreadsheets`, `drive`, `script.send_mail`, `script.external_request` não).
- [ ] **Step 2: `SheetsRepo.gs`** implementa `Repo` sobre a folha «Plataforma 1246» com as folhas do desenho (`Conselheiros`, `Documentos`, `Leituras`, `Auditoria`, `Config`). `instalar()` cria as folhas, cabeçalhos e formata **todas as colunas de texto como texto simples (`@`)** antes de escrever (anti-fórmulas); `createDocumento` corre dentro de `LockService.getScriptLock()` (espera até 10 s) e usa `nextNumber`; `addLeitura` também sob cadeado; `appendAuditoria` usa `appendRow`, sem funções de apagar.
- [ ] **Step 3: `CacheStore.gs`** (`CacheService.getScriptCache()`, TTL máximo 21 600 s), `Mailer.gs` (`sendCode` por `MailApp` em pt-PT: «O seu código de entrada é K7M2-QX4P. Vale 10 minutos. Se não pediu, ignore.»; sem nenhum link), `randomBytes(n)` a partir de `Utilities.getUuid()` (como validado no S1), `sha256` por `Utilities.computeDigest`; `chamarApi` envolve `handle` em `try/catch` devolvendo `{ok:false, erro:'invalido'}` sem pormenores de erro internos; `pedirCodigo` e `entrar` correm sob `LockService`.
- [ ] **Step 4: `SelfTest.gs`:** `selfTest()` cria uma folha temporária, corre `runRepoContract` com `SheetsRepo` e `assert` simples, regista cada resultado em `Logger` e apaga a folha. **Verificação (pela Direção ou pelo administrador):** correr `selfTest()` no editor; esperado: todas as linhas `OK`, nenhuma `FALHOU`.
- [ ] **Step 5: `Retencao.gs`** com `purgaDiaria()` (aplica `purgeLeituras` e `purgeAuditoria`) e criação do acionador diário em `instalar()`.
- [ ] **Step 6:** Verificação local: `for f in plataforma/apps-script/src/gs/*.gs; do node --check "$f"; done` sem erros; commit `plataforma: cola do Apps Script e auto-teste`.

### Task 14: Ecrã (entrada, documentos, «Tomei conhecimento», painel da Direção)

**Files:** Create `plataforma/apps-script/src/ui/Index.html`, `Estilos.html`, `Cliente.html`, `tests/plataforma-ui.mjs`; Modify `package.json` (raiz: script `test:plataforma-ui`), `.github/workflows/qualidade.yml`

**Interfaces:** Consumes `chamarApi(acao, token, payload)` através de `google.script.run`; no teste, um *stub* de `google.script.run` injetado com `page.addInitScript` que fala com a API real em memória (`createApi` + `makeMemoryRepo`) através de `page.exposeFunction`. O teste monta `Index.html` resolvendo `<?!= include('X') ?>`.

Regras: identidade CNE (`tokens.css` copiado para `Estilos.html`, verde `--cne-green-dark`), pt-PT, mobile-first, **todo o conteúdo vindo do servidor entra com `textContent`**, token só em memória (e `sessionStorage` em `try/catch`, se o S2 mostrou que funciona), enviado em **todas** as chamadas.

- [ ] **Step 1: Testes Playwright** (`tests/plataforma-ui.mjs`):
  - Entrada: campo de código com `autocomplete="one-time-code"`, `autocapitalize="characters"`, `inputmode="text"` (**nunca `numeric`**), `maxlength="12"`; mensagem após pedir código igual para qualquer email («Se o email estiver registado, enviámos um código…»); código escrito em minúsculas e com espaço entra.
  - Documento com corpo `<img src=x onerror="window.__pwned=1">` e título `=HYPERLINK("http://x")` aparecem **literais**; `window.__pwned` indefinido (**Review Focus 4**).
  - OS com `exige_leitura`: botão «Tomei conhecimento» visível; **duplo clique rápido** gera uma só chamada (botão desativa-se) e passa a «Confirmado em 19 de dezembro de 2026»; documentos sem `exige_leitura` não mostram botão.
  - Painel da Direção só aparece com `papel:'direcao'`; mostra «lida por X de Y» e a lista de quem falta; importação mostra a pré-visualização (adicionar/remover/avisos) e só aplica depois de «Confirmar».
  - Erro `sessao_expirada` do servidor devolve ao ecrã de entrada com a mensagem «A sessão terminou. Entre outra vez.».
  - axe WCAG 2.1 AA sem violações nos 4 ecrãs (esperar o fim das animações antes de medir, como em `tests/run.mjs`); sem overflow horizontal a 360 px; sem erros na consola.
- [ ] **Step 2:** `node tests/plataforma-ui.mjs` → FAIL. **Step 3:** implementar o ecrã. **Step 4:** PASS. Acrescentar o passo à CI (instala o Chromium como o passo existente).
- [ ] **Step 5:** commit `plataforma: ecrã de entrada, documentos e painel da Direção`.

### Task 15: Instalação, guias de uma página e aceitação

**Files:** Create `plataforma/docs/instalacao.md`, `plataforma/docs/aceitacao-fase1.md`, `plataforma/docs/guias/emitir-ordem-de-servico.md`, `guias/importar-conselheiros.md`, `guias/registar-ata.md`, `guias/copiar-circular.md`

- [ ] **Step 1: `instalacao.md`** em pt-PT, para um administrador sem programação: criar a folha na Drive Partilhada; colar os ficheiros de `src/` (ou `clasp push`, opcional); correr `instalar()`; **acrescentar a primeira pessoa da Direção à mão** na folha `Conselheiros` (a única vez que se edita a folha à mão); implementar como Aplicação Web; guardar o endereço; correr `selfTest()`; nomear os **dois administradores técnicos**; plano de recuo (voltar à versão anterior da implementação).
- [ ] **Step 2: Guias** de uma página cada (passos numerados, capturas só descritas em texto), no tom do Agrupamento.
- [ ] **Step 3: `aceitacao-fase1.md`** — lista a assinalar pela Direção, derivada do critério da Fase 1:
  1. Um conselheiro de teste pede o código, recebe-o, entra, lê uma OS e confirma «Tomei conhecimento».
  2. Um email que não está na lista pede código: vê a mesma mensagem e **nada chega**.
  3. Sem sessão (janela anónima), o endereço de um PDF/documento **não abre**.
  4. A Direção vê «lida por 1 de N» e quem falta.
  5. Retirar o conselheiro por importação: o telemóvel dele perde o acesso no clique seguinte.
  6. Uma ATA-DIR não aparece na conta de um conselheiro; uma ATA-CA só aparece depois de «Aprovada na reunião de…».
  7. Duas pessoas da Direção emitem uma OS ao mesmo tempo: números diferentes.
  8. `selfTest()` sem `FALHOU`.
- [ ] **Step 4:** `npm run lint:html && npm test && npm run test:plataforma && node tests/plataforma-ui.mjs` — tudo passa. Commit `plataforma: instalação, guias e lista de aceitação`; abrir PR (rascunho) e subscrever a atividade.

---

## Auto-revisão

- **Cobertura do desenho (Fase 0 e 1):** entrada por código (T4, T5, T13, T14); lista do SIIE (T7); numeração (T6); OS/CIR/atas e visibilidade (T8, T12); «Tomei conhecimento» e painel (T10, T12, T14); circular pronta a copiar, em texto (T9); **a geração de PDF a partir do texto não tem tarefa e é uma lacuna que assumo**: na Fase 1 a Direção anexa o PDF que já tem (se o S4 permitir) e o texto copiável cobre o uso real. Confirmar com a Direção; retenção (T10, T13); auditoria (T11, T12); manutenção por ecrãs, dois administradores, plano de recuo (T15). Calendário, notícias, jornais e site público ficam para as fases 2–4, com os seus próprios planos.
- **Valores do desenho copiados à letra:** 8 símbolos, 10 min, 5 tentativas, alfabeto, formatos de número, 2 e 5 anos. **Valores que são meus (não do desenho):** 5 pedidos/hora/email, 40/hora no total, sessão de 4 h, limiar de 50 % na importação, limites de 200/20 000 caracteres, estados *Rascunho/Publicado* para OS e CIR. Estão na `Config` ou em constantes nomeadas e a Direção pode alterá-los.
- **Consistência de nomes:** `createAuth`, `Repo`, `Conselheiro`, `Documento`, `Leitura` e as ações da API usam os mesmos nomes entre T5, T8, T10, T11, T12 e T13.
- **Não verificado (depende do spike):** comportamento anónimo e quotas do Apps Script, `Utilities.getUuid()` como fonte aleatória, limite de 21 600 s do `CacheService`, formato de texto simples a bloquear fórmulas, tamanho máximo de PDF por `google.script.run`, `this` global no V8. Cada um tem o teste S1–S6 ou o `selfTest()` para o confirmar.
