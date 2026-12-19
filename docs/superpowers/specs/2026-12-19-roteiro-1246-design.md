# Roteiro 1246 — desenho

**Estado:** aprovado pelo utilizador em conversa («Podes avançar», 2026-12-19). Proposta visual e de experiência; não altera o desenho da plataforma aprovado pela Direção.

## Porquê
A demonstração `demo-plataforma/` funciona e passa nos testes, mas a página inicial é genérica (faixa verde, cartões, etiquetas, sem fotografia) e não responde ao que uma família que não conhece o Agrupamento procura saber. As cinco propostas anteriores têm bom aspeto mas são só páginas iniciais.

## Objetivos
1. Uma proposta **ponta a ponta** (site público → conselheiros → Direção) com aspeto próprio e apelativo.
2. Público principal: **famílias que não conhecem o Agrupamento**. Ação única: «Quero conhecer».
3. Áreas de trabalho que começam pelo que a pessoa tem para fazer.

## Fora de âmbito
- Inscrição online: faz-se **diretamente com o Agrupamento**, não no escutismo.pt nem na plataforma.
- Guardar dados de famílias/menores (listas ficam no SIIE).
- Alterar o motor de regras ou as regras já aprovadas.

## Restrições que se mantêm
Circulares e documentos só para conselheiros, nunca na internet; calendário público sem locais; a plataforma não envia circulares; publicação pública só após aprovação da Direção; dados fictícios (`@exemplo.invalid`); sem fotografias de menores identificáveis; WCAG 2.1 AA; CSP estrita sem inline; sem pedidos externos.

## Abordagens consideradas
- **A. Nova pele sobre o mesmo motor (escolhida):** reutiliza `nucleo.js`/`dados.js` e os 31 testes; custo baixo; risco baixo.
- B. Reescrever tudo: mais liberdade, perde-se a validação já feita.
- C. Só melhorar a demonstração atual: rápido, mas mantém a estrutura genérica.

## Desenho
- **Conceito:** o site é um trilho do pinhal ao mar; cada secção responde a uma pergunta de quem chega (ver `roteiro/LEIA-ME.md`).
- **Visual:** verde e cruz vermelha do CNE mantidos; areia, azul da maré e laranja de lume (só para a ação principal de cada ecrã); letras Bricolage Grotesque + Inter alojadas; sem trios de cartões nem etiquetas em pílula; respeita `prefers-reduced-motion`.
- **Contacto:** página «Quero conhecer» com email pré-escrito e editável; nada é guardado.
- **Plataforma:** «Acampamento base» (conselheiros) e «Quadro de rota» (Direção) orientados à tarefa; pré-visualização «o que o público vê» nunca mostra locais.

## Decisões em aberto para a Direção
Texto e faixas etárias reais; passos e perguntas frequentes reais; fotografias do Agrupamento com consentimento; se queremos uma lista de pedidos de contacto na plataforma (consentimento e retenção).
