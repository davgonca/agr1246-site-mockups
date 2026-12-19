# Demonstração da Plataforma do Agrupamento 1246 — desenho curto

> Estado: **aprovado pela Direção em 2026-12-19** (resposta «Sim, avança com a demonstração» ao desenho apresentado em conversa). Complementa `2026-12-19-plataforma-agrupamento-design.md` (PR #3).

## Porquê
A Direção vai **testar a plataforma inteira antes de ela ser construída**: fluxos, textos, permissões e aspeto. Custa pouco corrigir agora; custa muito depois do Apps Script.

## O que é
Uma aplicação estática em `demo-plataforma/` (GitHub Pages, mesma origem do repositório), com **dados inventados**, que simula o site público, a área de conselheiros e o painel da Direção. Não envia nada, não chama serviços externos e não guarda dados reais.

## O que NÃO valida (dito na própria demo)
Login anónimo do Apps Script, quotas de email, PDFs privados e comportamento dentro do Google Sites. Isso é o spike da Fase 0.

## Objetivos
- Percorrer os 5 módulos: ordens de serviço, circulares, atas (Conselho e Direção), calendário em duas camadas, notícias e jornais com delegação.
- Aplicar **as regras reais**: código alfanumérico de 8 símbolos (10 min, uso único, 5 tentativas, limites por hora, resposta igual para email desconhecido), visibilidade das atas, «Tomei conhecimento» idempotente, numeração por tipo e ano, importação com proteções, lista de 4 pontos do Escutismo Movimento Seguro.
- Guiar quem testa: cenários com resultado esperado, relógio de teste, notas exportáveis em texto, «repor dados».
- Cumprir acessibilidade (WCAG 2.1 AA, teclado, leitor de ecrã, 200 % de zoom, impressão) e segurança (CSP estrita, tudo mostrado como texto, sem pedidos externos).

## Anti-objetivos
- Um local de atividade, um nome completo de menor ou um email real em qualquer ecrã público ou nos dados.
- Parecer o sistema final a ponto de alguém inserir dados reais.

## Abordagens
1. **Protótipo autónomo com lógica própria** (escolhida). Cobre os 5 módulos já; a lógica fica com a forma da API do plano (`handle(ação, token, dados)`) para o ecrã poder, mais tarde, falar com o Apps Script.
2. Ecrã ligado aos módulos reais do plano. Descartada: só existem depois da Porta G0 do spike.
3. Maquete só visual. Descartada: não deixa testar permissões nem fluxos.

## Decisões minhas (a corrigir)
- Pasta `demo-plataforma/`, HTML/CSS/JS sem dependências, estado em `localStorage` (só dados fictícios), sessão em `sessionStorage`.
- Aplicação de uma página com rotas por `#`, título e foco geridos para leitores de ecrã.
- Na demo o código fica guardado sem resumo (a plataforma real guarda só o *hash*); está dito na página de testes.
- Estado novo «Devolvido» nos artigos (a Direção/editor devolve com comentário). Proposta nova, para a Direção avaliar.
- Notícias e jornais usam o mesmo mecanismo («Notícias» é uma publicação da Direção).
