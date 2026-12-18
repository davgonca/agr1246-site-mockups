# Plano B — Novo site público do Agrupamento 1246

> Estado: **proposta para aprovação da Direção.** Nada deste plano foi executado. Depende de três decisões (secção 2). Estimativas em horas de trabalho efetivo, não em tempo de calendário.

## 1. Objetivo e critério de sucesso

**Objetivo:** ter um site público em que uma família que nunca ouviu falar do Agrupamento encontre, sem ajuda, *a que horas é a reunião da secção do meu filho* e *como o inscrevo*. Fica também claro para os animadores *quem edita o quê* e *como se publica*.

**Como saberemos que resultou** (medir 30 e 90 dias após o lançamento):
- Um pai novo encontra o horário e a pré-inscrição em menos de 1 minuto (teste com 3 famílias antes de lançar).
- Menos perguntas repetidas por email sobre horários e «o que levar».
- A agenda nunca fica com mais de 7 dias de atraso.
- Lighthouse acessibilidade ≥ 95, axe com 0 violações graves, e a bateria `npm test` do repositório em verde.

**Fora de âmbito (não-objetivos):** loja online, área de sócios com pagamentos, fórum, qualquer dado clínico ou de menores no site público, rastreio/publicidade.

**Anti-objetivo:** um site bonito que só uma pessoa sabe atualizar.

## 2. Decisões prévias (Fase 0)

| # | Decisão | Quem decide | Efeito |
|---|---|---|---|
| D1 | Opção visual final (1 das 5, ou híbrido) | Direção, após teste com 2–3 famílias e 1–2 animadores | Define o que se constrói |
| D2 | **Google Sites obrigatório?** Ou há liberdade de tecnologia | Direção / Núcleo / CNE | Escolhe o Trilho A ou B (secção 4) |
| D3 | Horários reais de cada secção | Chefes de Unidade | Sem isto não se publica |
| D4 | Quem edita e quem aprova (nomes) | Direção | Governação (secção 3, C5) |
| D5 | Domínio: o CNE controla `escutismo.pt`; é possível um endereço do Agrupamento (por exemplo, um subdomínio)? | Direção a pedir ao CNE | Condiciona hospedagem e email |

**Spike de 2 horas, antes de decidir D2** (confirma pressupostos que **não verifiquei**): colocar um bloco HTML estático dentro de uma página do Google Sites (Embed por URL) e confirmar (a) altura e comportamento em telemóvel, (b) se o CSS/JS do bloco corre normalmente, (c) o que acontece à impressão, (d) se o endereço final pode ser `escutismo.pt`. O resultado decide o Trilho.

**Recomendação:** **Trilho B (híbrido)**, se D2 permitir. Se não, **Trilho A**, com as partes interativas como blocos embebidos.

## 3. Trabalho comum aos dois trilhos

| ID | Tarefa | Entregável / critério de pronto | Esforço |
|---|---|---|---|
| C1 | Inventário de conteúdo | Lista de páginas: Início, 4 Secções, Calendário, Famílias e inscrição, Jornal dos Pioneiros, Fotografias, Contactos, Privacidade, Acessibilidade. Cada uma com dono e fonte. | 2 h |
| C2 | Texto final em português de Portugal | Textos aprovados, horários confirmados (D3), sem divergências entre páginas | 6 h |
| C3 | Fotografia | Banco de imagens com consentimento de imagem verificado, só pós-atividade, sem identificação nominal de menores. 10–15 fotos em 3 tamanhos. | 4 h |
| C4 | Privacidade e RGPD | Política e declaração de acessibilidade revistas com o EPD do CNE (`epd@escutismo.pt`). Texto da pré-inscrição que nunca pede dados clínicos nem Cartão de Cidadão. | 3 h |
| C5 | **Governação** | Ficha de uma página: quem escreve, quem aprova, prazo (por exemplo, publicar até quinta para o sábado), checklist E:MS antes de publicar fotos, rotina semanal de 15 minutos. | 3 h |
| C6 | Teste com famílias | 3 famílias e 2 animadores executam 4 tarefas (horário, o que levar, inscrever, contactar). Registar onde hesitam e corrigir. | 4 h |

## 4. Trilho A — Google Sites (se D2 impuser)

| ID | Tarefa | Critério de pronto | Esforço |
|---|---|---|---|
| A1 | Mapa «maquete → Sites» | Tabela bloco a bloco: nativo, Embed ou abandonado. Aprovado pela Direção. | 3 h |
| A2 | Tema e cabeçalho | Cores oficiais, fonte disponível mais próxima, cabeçalho com a assinatura oficial (regras do Manual p. 21) | 3 h |
| A3 | Páginas nativas | Todas as páginas de C1 com texto de C2. Google Calendar público embebido. | 8 h |
| A4 | Blocos embebidos | Seletor por idade e agenda filtrável publicados como site estático (`docs/` ou Pages) e embebidos por URL, testados em telemóvel | 10 h |
| A5 | Ligação à Área de Gestão | Botão para a Web App do Apps Script (plano próprio, secção 6) | 1 h |

**Limites a aceitar:** visual mais simples do que as maquetes; o herói em camadas e a impressão cuidada podem não ser possíveis. **Vantagem:** qualquer dirigente edita sem ferramentas técnicas.

## 5. Trilho B — Site estático próprio + Área de Gestão (recomendado)

Arquitetura: conteúdo em ficheiros de texto simples (Markdown/JSON), gerador estático que produz HTML puro, publicação automática por GitHub Action, e agenda lida do Google Calendar público (feed iCal) em cada publicação.

| ID | Tarefa | Critério de pronto | Esforço |
|---|---|---|---|
| B1 | Escolher o gerador estático | Critério: menos conceitos, HTML puro, suporte a ler iCal. Proposta inicial: **Eleventy**; confirmar com um protótipo de 1 página. | 2 h |
| B2 | Migrar a opção escolhida (D1) para modelos e `content/` | Visual idêntico à maquete (teste visual `npm run test:visual` a ≤ 0,1 %); dados das secções vêm de um único sítio (`js/agr-data.js` passa a `content/secoes.json`) | 12 h |
| B3 | Agenda automática | Build lê o Calendar público. Gera: faixa «Este Sábado», agenda por secção, ficheiro `.ics` por secção. Publicação diária automática mais botão manual. | 10 h |
| B4 | Pré-inscrição | Google Forms (ou email) só com o ano de nascimento e contacto do encarregado. Texto de C4. | 3 h |
| B5 | Impressão | Ficha por secção e agenda a imprimir (`print.css` já existe). Teste em A4. | 3 h |
| B6 | Hospedagem e cabeçalhos | Publicação em Cloudflare Pages ou GitHub Pages. **Com Cloudflare Pages** passam a existir cabeçalhos reais (CSP, `frame-ancestors`, HSTS), o que o GitHub Pages não permite. Domínio conforme D5. | 4 h |
| B7 | Qualidade contínua | `npm test` e `lint:html` obrigatórios em cada alteração; orçamento de peso ≤ 350 KB em telemóvel; Lighthouse no CI | 3 h |
| B8 | Como editar sem saber programar | Guia de 1 página: editar um texto direto no GitHub (botão de lápis) ou, alternativa, formulário Google que cria o rascunho | 4 h |
| B9 | Jornal dos Pioneiros (fase 2) | Fluxo Google Docs → revisão E:MS na Área de Gestão → publicação. Só depois do site estar estável. | 12 h |

## 6. Área de Gestão (plano próprio, fase seguinte)

Fica **fora deste plano** e tem de ter o seu, porque envolve dados de menores e controlo de acesso. Parte dos documentos `docs/handoff/esquema-sheets.md` e `matriz-permissoes.md`. Antes de a começar:
- Revisão de segurança por alguém independente (auditoria, injeção de fórmulas, âmbito por secção no servidor).
- Parecer do EPD do CNE sobre o que se guarda e por quanto tempo.
- Decisão sobre retenção após a Partida de um elemento.

## 7. Lançamento

Checklist de «pronto a publicar» (todos obrigatórios):
- [ ] D1 a D5 decididas e registadas.
- [ ] Horários confirmados em C2, iguais em todas as páginas.
- [ ] Fotografias com consentimento verificado (C3). Nenhuma foto de menor identificado.
- [ ] Política de privacidade revista pelo EPD (C4).
- [ ] `npm test` e `lint:html` verdes; axe 0 violações graves; Lighthouse acessibilidade ≥ 95.
- [ ] Teste com famílias feito e corrigido (C6).
- [ ] `noindex` e `robots.txt` restritivo removidos **só neste passo**.
- [ ] Redirecionamento ou aviso no endereço antigo, se existir.
- [ ] Plano de recuo: saber voltar à versão anterior em menos de 10 minutos.
- [ ] Mensagem aos pais a anunciar o site novo e a explicar onde ver o horário.

## 8. Calendário sugerido (relativo)

| Semana | Marco |
|---|---|
| 1 | Fase 0: spike (2 h), sessão de escolha com famílias, D1 a D5 |
| 2–3 | Trabalho comum C1 a C5 e arranque do trilho escolhido |
| 4–6 | Construção do trilho (B1–B7 ou A1–A5) |
| 7 | C6 teste com famílias, correções, revisão do EPD |
| 8 | Lançamento suave (link partilhado só com animadores e alguns pais) |
| 9–10 | Ajustes e lançamento geral |
| +30 / +90 dias | Revisão dos critérios de sucesso (secção 1) |

Total estimado: **Trilho A ≈ 55–65 h**, **Trilho B ≈ 85–100 h** (sem B9 nem a Área de Gestão), incluindo o trabalho comum.

## 9. Riscos

| Risco | Probabilidade | Mitigação |
|---|---|---|
| Google Sites não suporta o que as maquetes mostram | Alta | Spike de 2 h na Fase 0 antes de decidir |
| O site fica desatualizado | Alta | C5 (governação) e agenda automática (B3) |
| Fotografia de menor publicada sem consentimento | Média, impacto alto | Checklist E:MS obrigatória; só pós-atividade; revisão de dois olhos |
| Dependência de uma só pessoa técnica | Média | B8 (edição sem programar), documentação, segundo administrador do repositório |
| CNE não permite o domínio desejado | Média | Decidir D5 cedo; ter endereço provisório e plano de migração |
| Divergência de horários entre páginas | Já ocorre nas maquetes | Fonte única de dados (B2) |

## 10. Próximo passo

1. A Direção responde a D2 (Google Sites sim ou não) e marca a sessão de escolha da opção visual (D1).
2. Faz-se o spike de 2 h.
3. Converto o trilho escolhido num plano de execução detalhado, tarefa a tarefa, com testes, como foi feito no Plano A.
