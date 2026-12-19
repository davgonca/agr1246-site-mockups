# Roteiro 1246

A **mesma plataforma** da demonstração (`demo-plataforma/`) com **outra cara**: um site pensado para famílias que ainda não conhecem o Agrupamento, e uma área de trabalho que começa sempre pelo que cada pessoa tem para fazer.

> **Não introduza dados reais.** Tudo é fictício (`@exemplo.invalid`), as fotografias são ilustrativas e nada é enviado. Os dados ficam só no seu browser.

## Como abrir
- GitHub Pages: `…/roteiro/` (depois de a alteração ser aceite na `main`).
- Localmente, a partir da raiz: `python3 -m http.server 8080` e abrir `http://localhost:8080/roteiro/`.

## A ideia
O site é um **trilho do pinhal até ao mar**. Cada secção responde a uma pergunta de quem chega:

| Secção | Pergunta da família |
|---|---|
| Abertura | O que é isto? O que faço? («Quero conhecer») |
| Quantos anos tem? | Para que secção vai o meu filho? |
| Um sábado, hora a hora | Como é uma tarde típica? |
| Este ano no trilho | O que vai acontecer? (sem locais) |
| Como protegemos as crianças | Posso confiar? |
| Quem escreve por aqui | Os jornais das secções |
| Como se entra / Perguntas | Como começo? A inscrição é feita diretamente com o Agrupamento |
| Acampamento base | A porta para conselheiros |

Atrás, **Acampamento base** (conselheiros) e **Quadro de rota** (Direção) mostram primeiro «o que precisa de si» e «o que falta decidir hoje».

## O que é novo e o que é igual
- **Igual (não mexido):** motor de regras (`demo-plataforma/js/nucleo.js`), dados fictícios, entrada por código, permissões, circulares só para conselheiros, calendário público sem locais.
- **Novo:** aspeto, página inicial, seletor de idades, «Quero conhecer», áreas de trabalho orientadas à tarefa.

## «Quero conhecer» sem guardar dados
A página dá um email já escrito e editável (endereço de exemplo) e um botão para copiar. **A plataforma não guarda nem envia nada.** Uma lista de pedidos de contacto dentro da plataforma seria uma decisão nova da Direção (consentimento e prazo de retenção).

## Para quem testa
Abra **«Para quem testa»** no topo: além dos cenários da demonstração, há quatro cenários novos (r1–r4) e a lista do que é só exemplo (textos, fotografias, endereço de contacto).

## Para quem mantém o código
- `roteiro/index.html`, `roteiro.css`, `js/config.js` (nomes e menus), `js/vistas-roteiro.js` (páginas novas), `js/idades.js` (faixas etárias, com testes).
- Reutiliza `demo-plataforma/js/*`; pequenas extensões em `base.js` (`DEMO.config`) e `vistas-teste.js`.
- Testes: `npm run test:roteiro` e `npm run test:roteiro-ui` (rotas × pessoas × ecrãs, axe, CSP, regras).
- Letras: Bricolage Grotesque e Inter (licença OFL, ver `fonts/`), alojadas no próprio site.
