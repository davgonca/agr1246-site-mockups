# Plataforma do Agrupamento 1246 — Desenho (end-to-end, Google Workspace)

> Estado: **aprovado pela Direção em 2026-12-19.** A Fase 0 (spike) foi corrida só em parte: o S1 (entrada por código) passou, segundo o relato da Direção, o S4 não foi testado por decisão da Direção e os restantes ficaram por testar (trabalho em pausa desde 2026-12-25, ver `README.md`); a demonstração navegável (`demo-plataforma/`) já existe. Cada decisão está marcada como **[Decidido]** (dita por quem gere o Agrupamento) ou **[Proposta]** (minha, para corrigir). Substitui, para esta alternativa, as hipóteses do `docs/handoff/` onde estas divergirem (ver secção 10).

## 1. Intenção

Dar à Direção um **painel único** para gerir a comunicação do Agrupamento, e aos conselheiros um **sítio seguro** para consultar o que a Direção decide. Ao mesmo tempo, mostrar ao público um site que dá a conhecer o Agrupamento **sem expor menores nem locais**.

Cobre cinco coisas: **ordens de serviço**, **circulares**, **atas dos conselhos de agrupamento**, **calendário** (do agrupamento e de cada secção), e **notícias e jornais** (do agrupamento e de cada secção).

## 2. Objetivos, não-objetivos e anti-objetivos

**Objetivos**
- Uma pessoa da Direção, ou um delegado, **mantém tudo por ecrãs simples**, sem mexer em código.
- Documentos oficiais **numerados, datados e arquivados**, só visíveis a conselheiros autenticados.
- Ordens de serviço com **confirmação «Tomei conhecimento»** e painel de quem leu.
- Calendário em **duas camadas**: a pública diz que a atividade acontece, sem local; a privada tem o detalhe.
- Notícias e jornais **públicos só depois de aprovados** (Direção, ou conselheiro em quem a Direção delegou).
- Cumprir o **Escutismo Movimento Seguro** e o RGPD por desenho, não por boa vontade.

**Não-objetivos**
- A plataforma **não envia circulares** nem outras mensagens ao Agrupamento (continuam por email e WhatsApp). **[Decidido]**
- Não guarda contactos de pais nem dados de menores. As listas ficam no SIIE. **[Decidido]**
- Não gere presenças, progresso pessoal nem especialidades (o que a maquete da Área de Gestão simulava). **[Proposta]** Ficam fora desta alternativa; se quiserem, são uma fase posterior.
- Sem pagamentos, loja, fórum ou rastreio de visitantes.

**Anti-objetivos (seria um fracasso mesmo a funcionar)**
- Uma circular ou ata acessível a quem não é conselheiro.
- Um local de atividade, uma foto de menor identificado ou um nome completo de menor na internet pública.
- Um sistema que só uma pessoa sabe operar.

## 3. Quem usa e o que pode fazer

| Papel | Quem | Pode |
|---|---|---|
| **Público** | Qualquer pessoa | Ver site, calendário público, notícias e jornais publicados |
| **Conselheiro** | Dirigentes, candidatos a dirigentes e caminheiros **[Decidido]** | Ler circulares, ordens de serviço e atas; confirmar «Tomei conhecimento»; ver o calendário completo; submeter artigos **em nome de uma equipa** **[Decidido]** |
| **Editor responsável** | Conselheiro em quem a Direção delega uma publicação **[Decidido]** | Rever e aprovar os artigos **dessa** publicação |
| **Direção** | Membros da Direção | Tudo: criar e editar atividades **(só a Direção)** **[Decidido]**, emitir documentos, aprovar ou delegar, gerir a lista de conselheiros |

Os jovens que não são conselheiros (escuteiros, Pioneiros) **não têm acesso**. Escrevem onde quiserem e um conselheiro submete o texto em nome da equipa (por exemplo, «Equipa Farol»). **[Decidido, Caminho A]**

## 4. Módulos

### 4.1 Documentos oficiais (ordens de serviço, circulares, atas)
Um só mecanismo, com três tipos. Cada documento tem **número** (`OS 2027/003`, `CIR 2027/011`, `ATA-CA 2027/002`, `ATA-DIR 2027/005`, automático por tipo e ano), título, data, corpo ou PDF anexo, e autor.

- **Quem lê:** qualquer conselheiro autenticado. **[Decidido]**
- **Quem escreve:** a Direção. **[Decidido]**
- **Ordens de serviço:** opção por documento de exigir **«Tomei conhecimento»**. A Direção vê um painel «lida por 14 de 19» com quem falta e quando cada um confirmou. A plataforma **não envia lembretes**. **[Decidido]**
- **Circulares:** o público-alvo (Todos, Conselheiros, uma secção, pais de uma secção) é **uma etiqueta informativa**. O envio continua por email e WhatsApp, com as listas do SIIE. A plataforma gera uma **versão pronta a copiar** (texto e PDF) para a Direção enviar. **[Proposta, sobre a decisão de não enviar]**
- **Atas:** há **dois tipos**, com aprovações diferentes. **[Decidido]**
  - **Ata do Conselho de Agrupamento** (`ATA-CA 2027/002`): **aprovada pelos conselheiros na reunião seguinte**; **a Direção só regista** na plataforma «Aprovada na reunião de (data)». A plataforma não recolhe votos nem aprovações individuais. Depois de registada como aprovada, qualquer conselheiro a consulta.
  - **Ata da Direção** (`ATA-DIR 2027/005`): **aprovada pela Direção**. **[Proposta]** Só a Direção a vê; os conselheiros não têm acesso, salvo se a Direção a quiser partilhar.
  - Estados de ambas: *Rascunho → Em aprovação → Aprovada*. Na ata do Conselho, «Em aprovação» significa «a aguardar a próxima reunião»; para a ata da Direção, a aprovação é feita pela própria Direção. Uma ata aprovada **não se edita**; uma correção cria nova versão, com a anterior arquivada.
  - Quem redige: a Direção, ou um secretário em quem delegue. **[Proposta]**
- Nunca ficam acessíveis fora da plataforma autenticada.

### 4.2 Calendário
Fonte de verdade: a folha `Atividades`, editada **só pela Direção** no painel. A plataforma mantém dois Google Calendar:
- **«1246 Público»:** título genérico, data e secção. **Nunca local nem detalhes.** Aparece no site para qualquer pessoa.
- **«1246 Interno»:** tudo (local, horário exato, notas). Só conselheiros autenticados, dentro da plataforma.

Cada atividade tem: data, título, secção (ou «Agrupamento»), **visibilidade pública sim/não**, local, notas. Se for pública, aparece nos dois calendários, e no público **sem local**.

### 4.3 Notícias
Texto curto, datado, com fotografias opcionais. **Fluxo:** um conselheiro submete → o editor responsável ou a Direção revê com a lista de verificação → publica no site. **Publicação sempre depois da atividade.**

### 4.4 Jornais
Uma **publicação** é um jornal com nome próprio. Cada secção pode ter a sua (nome à escolha), e existe um **Jornal do Agrupamento** onde todos contribuem. **[Decidido]**
- Cada publicação tem um **editor responsável**: a Direção ou um conselheiro delegado. **[Decidido]**
- Os artigos são **submetidos por um conselheiro em nome de uma equipa**, passam pela lista de verificação e são publicados após aprovação.
- No site público: uma página por publicação, com as edições e os artigos.

### 4.5 Lista de verificação antes de publicar (notícias e jornais)
Obrigatória; sem os 4 pontos assinalados **não há botão «Publicar»**:
1. A atividade já aconteceu.
2. Só primeiro nome de menores, ou nome de equipa.
3. Fotografias com consentimento de imagem verificado **no SIIE** pelo aprovador.
4. Sem local, nem referências que permitam localizar menores.

A plataforma **não guarda** os consentimentos (estão no SIIE). Regista **quem aprovou e quando**.

## 5. Arquitetura

Tudo dentro de Google Workspace, no domínio `1246.escutismo.pt`. **[Decidido]**

```
                 Público (internet)
                        │
        ┌───────────────▼────────────────┐
        │  Google Sites · 1246.escutismo.pt│  páginas, texto, imagens
        │  + blocos Embed (só leitura)     │
        └───────┬────────────────┬────────┘
                │                │
   Apps Script (público)   Apps Script (privado)
   "Feed público"          "Painel + Área de Conselheiros"
   · calendário público    · login por código de email
   · notícias, jornais     · documentos, calendário interno
                           · fila de aprovação, painel da Direção
                │                │
        ┌───────▼────────────────▼────────┐
        │ Drive Partilhada do Agrupamento  │
        │ · Folha «Plataforma 1246»        │
        │ · Pasta privada de PDFs          │
        │ · Google Calendar Público/Interno│
        └──────────────────────────────────┘
```

**Folhas (esboço):** `Conselheiros` (email, nome, papel, ativo) · `Documentos` (id, tipo, número, título, data, ficheiro, exige_leitura) · `Leituras` (documento, email, quando) · `Atividades` · `Noticias` · `Publicacoes` (id, nome, secção, editor_email) · `Artigos` (publicação, título, texto, equipa, estado, aprovador, quando) · `Auditoria` (só acrescenta) · `Config`.

### Entrada na plataforma **[Proposta]**
1. A pessoa indica o email. A aplicação verifica se está em `Conselheiros` com `ativo = sim`.
2. Se estiver, envia um **código alfanumérico de 8 caracteres** (letras maiúsculas e algarismos, **nunca só números**), mostrado em dois grupos, por exemplo `K7M2-QX4P`. Vale 10 minutos e é de uso único. O alfabeto exclui caracteres que se confundem (`0/O`, `1/I/L`). A entrada aceita maiúsculas e minúsculas. Se o email não estiver na lista, responde exatamente o mesmo, para não revelar quem é conselheiro.
   - **Em segredo, só o resumo:** a aplicação guarda apenas um *hash* do código com validade de 10 minutos, nunca o código em claro.
   - **Aleatoriedade:** o código tem de vir de uma fonte aleatória segura. No Apps Script isto precisa de confirmação no teste da secção 9 (por exemplo, usar `Utilities.getUuid()` como origem).
3. Com o código certo abre-se uma sessão curta (horas). **Máximo de 5 tentativas por código** e limite de pedidos por email e por hora; depois, o código fica inválido.
4. A Direção também entra assim, com o email institucional (já protegido por 2FA da Google).

A lista `Conselheiros` é **importada do SIIE** pela Direção, por CSV, sempre que mudar. **[Decidido: os emails vêm do SIIE]**

## 6. Segurança, privacidade e Movimento Seguro

- **Privado por omissão.** A aplicação privada só devolve dados depois de validar a sessão **no servidor**; esconder um botão nunca é a proteção.
- **Minimização:** guarda-se email, nome e papel dos conselheiros. Nada de menores, contactos de pais ou dados clínicos.
- **Auditoria só de acrescentar:** quem emitiu, leu, aprovou ou publicou o quê, e quando.
- **Anti-injeção de fórmulas** em todo o texto gravado nas folhas; **conteúdo mostrado como texto**, nunca como HTML.
- **Público = lista branca:** o feed público devolve só os campos aprovados (título, data, texto publicado). Local, notas e documentos não existem nesse caminho.
- **Revogação:** retirar um conselheiro da lista corta o acesso no próximo pedido.

### Retenção **[Decidido, a confirmar com o EPD do CNE]**
| O quê | Quanto tempo |
|---|---|
| Circulares, ordens de serviço e atas aprovadas | Sem prazo (arquivo histórico) |
| Registos de «Tomei conhecimento» | 2 anos |
| Registo de auditoria | 5 anos |
| Notícias e artigos publicados | Sem prazo, com opção de despublicar |
| Conselheiro que sai da lista do SIIE | Perde o acesso de imediato; email e nome ficam só na auditoria, durante 5 anos |

Os prazos foram propostos por mim e aceites pela Direção. Não são exigência do CNE nem do RGPD; convém validá-los com o Encarregado de Proteção de Dados (`epd@escutismo.pt`), sobretudo o da auditoria, que guarda emails.

## 7. Manutenção por quem não programa **[Decidido como requisito]**

Tudo o que muda no dia a dia faz-se **em ecrãs do painel**: adicionar ou retirar conselheiros (importação do SIIE), criar publicações e escolher editores, emitir documentos, criar atividades, aprovar artigos. Não é preciso abrir folhas nem scripts.

Dois cuidados:
- **Dois administradores** com acesso à Drive e ao Apps Script (para não depender de uma pessoa).
- Um **guia de uma página** para cada tarefa recorrente, e o plano de recuo para a versão anterior da aplicação.

## 8. Abordagens consideradas

| Abordagem | Resultado |
|---|---|
| **A. Google Sites + Apps Script** | **Escolhida pela Direção.** Custo zero, dentro do que já têm. |
| B. WordPress no Plesk | Recomendei-a pela facilidade de edição e papéis prontos. Não foi escolhida; o risco era a manutenção de atualizações de segurança. |
| C. Aplicação à medida no Plesk | Descartada: obriga a um programador para manter. |

## 9. Riscos e o que validar primeiro (spike de ~2 h, **antes de construir**)

Estes pontos **não foram verificados** e podem mudar o desenho:
1. **Apps Script aberto a qualquer pessoa, com a conta da Direção a executar**, e login por código alfanumérico fora do Google. Confirmar que funciona, que o código chega por email e que a geração é aleatória de forma segura.
2. **Sessão dentro do bloco Embed do Sites** (os `iframe` do Apps Script costumam restringir cookies). Alternativa: abrir o painel numa página própria ligada a partir do site.
3. **Limites diários de email** e de execução do Apps Script. Para ~30 conselheiros devem chegar, mas medir.
4. **Servir PDFs privados** através da aplicação (a pasta do Drive não pode ficar partilhada por ligação).
5. **Impressão e aspeto** do que fica dentro de Embed.

Só a falha do **ponto 1** obriga à **abordagem B** (WordPress no Plesk), que a Direção também ofereceu. Se falhar o ponto 2, basta abrir o painel numa página própria ligada a partir do Sites (o painel da Fase 1 já é uma página própria). Os pontos 3, 4 e 5 só ajustam limites e a forma de imprimir (ver a Porta G0 em `docs/superpowers/plans/2026-12-19-plataforma-fase0-1.md`).

## 10. Diferenças face a documentação anterior

- Os documentos de handoff (`esquema-sheets.md`, `matriz-permissoes.md`) e a Área de Gestão simulada assumem que dirigentes e animadores têm email `@escutismo.pt`. **Isso está errado:** só a Direção tem. Aqui os conselheiros entram por código de email, contra a lista do SIIE.
- As folhas `Elementos`, `Presencas`, `Progresso_Trilhos` e `Especialidades` do handoff **não fazem parte desta alternativa** (não guardamos dados de menores).
- O README e o `DESIGN.md` dizem «acesso a dirigentes e animadores `@escutismo.pt`». Corrigido em 2026-12-19, depois da aprovação do desenho.

## 11. Fases propostas

| Fase | Entrega | Critério de pronto |
|---|---|---|
| 0 | Spike (secção 9) e decisão final | Os 5 pontos validados ou alternativa escolhida |
| 1 | Entrada por código + lista de conselheiros + **documentos** (OS, circulares, atas) com «Tomei conhecimento» | Um conselheiro entra, lê e confirma; um estranho não vê nada |
| 2 | **Calendário** em duas camadas | Uma atividade pública aparece no site sem local |
| 3 | **Notícias e jornais** com a lista de verificação e a delegação | Um artigo vai de submetido a publicado só com os 4 pontos |
| 4 | Site público final no Sites e testes com famílias | Critérios do Plano B |

## 12. Por decidir pela Direção

- **Ata da Direção:** confirmar que fica só visível à Direção.
- **Circulares com anexos pesados:** limite de tamanho aceitável.
- **Quem são os dois administradores** técnicos da plataforma.
- Se querem **presenças e progresso** numa fase posterior.
