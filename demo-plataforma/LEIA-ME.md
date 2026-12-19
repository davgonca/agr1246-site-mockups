# Demonstração da plataforma do Agrupamento 1246

Uma maquete **navegável e com regras reais**, com **dados inventados**, para a Direção testar a plataforma antes de ela ser construída. Cobre o site público, a área de conselheiros e o painel da Direção.

> **Não introduza dados reais.** Todos os nomes, emails, locais e textos são fictícios (`@exemplo.invalid`). Os dados ficam só no seu browser. Nada é enviado.

## Como abrir
- No GitHub Pages do repositório: `…/demo-plataforma/` (só depois de a alteração ser aceite na `main`).
- Localmente, a partir da raiz do repositório: `python3 -m http.server 8080` e abrir `http://localhost:8080/demo-plataforma/`.

## Por onde começar
1. Abra **«Para quem testa»** (botão no topo). Tem 16 cenários com o resultado esperado, um relógio de teste e um relatório que se copia para enviar.
2. Em **«Entrar»** há atalhos de teste para pessoas inventadas:

| Atalho | O que permite ver |
|---|---|
| Direção (Marta, Rui) | Painel: documentos, atas, atividades, publicações, conselheiros, auditoria, revisão |
| Conselheira (Inês) | Documentos, «Tomei conhecimento», calendário completo, escrever artigos |
| Editor delegado (Jorge) | Rever só os artigos do «Diário de Bordo» |
| Caminheira (Leonor) / Caminheiro (Mateus) | Conselheiros sem funções especiais |
| Pessoa que NÃO está na lista | A entrada recusada, sem revelar nada |

3. Peça o código: aparece no **«Correio simulado»** (botão no topo). Escreva-o com maiúsculas ou minúsculas.

## O que valida
Fluxos, textos, permissões e aspeto: entrada por código de 8 símbolos (10 minutos, uso único, 5 tentativas), ordens de serviço com «Tomei conhecimento», circulares prontas a copiar, atas do Conselho e da Direção, calendário em duas camadas (sem locais no público), notícias e jornais com delegação e lista de 4 pontos do Escutismo Movimento Seguro, importação da lista do SIIE com proteções, e auditoria.

## O que NÃO valida
Login anónimo do Apps Script, quotas de email, PDFs privados e o comportamento dentro do Google Sites. Isso é o **teste técnico da Fase 0** (ver `docs/superpowers/specs/` e `docs/superpowers/plans/`).

## Propostas novas a avaliar (não estavam no desenho aprovado)
- Devolver um artigo com comentário (estado «Devolvido»).
- Quem escreveu não aprova o próprio artigo.
- O título público de uma atividade não pode revelar o local.
- A ata da Direção só é visível à Direção.

## Repor tudo
Em «Para quem testa» → **Repor dados fictícios**. As notas de teste mantêm-se.

## Para quem mantém o código
- `js/nucleo.js`: regras (sem DOM), com a mesma forma da API do plano (`handle(ação, token, dados)`). Testes: `npm run test:demo`.
- `js/dados.js`: dados fictícios, com datas relativas a «hoje».
- `js/base.js`, `js/vistas-*.js`: interface. Todo o conteúdo entra como **texto** (nunca `innerHTML`).
- CSP estrita (`script-src 'self'; style-src 'self'`), sem pedidos externos, sem fotografias.
- Testes de ecrã (28 rotas × 3 perfis × telemóvel/desktop, axe WCAG 2.1 AA, teclado, impressão, CSP, regras de segurança): `npm run test:demo-ui`.
