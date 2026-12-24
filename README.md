# Agrupamento 1246 — Pré-visualização de Protótipos

Repositório temporário de pré-visualização (**GitHub Pages**) para a Direção do **Agrupamento 1246 – São Pedro e São João do Estoril (Núcleo da Barra · Região de Lisboa · CNE)** testar a proposta visual do novo portal público e da área de gestão antes de avançar para a implementação final em **Google Sites + Google Apps Script (`escutismo.pt`)**.

## Privacidade e RGPD
- **Zero dados reais:** todos os nomes, presenças, trilhos e especialidades mostrados nos protótipos são 100% fictícios (`(Demo)`).
- **Acesso na versão final:** só a Direção tem email institucional `@escutismo.pt`; os conselheiros (dirigentes, candidatos a dirigentes e caminheiros) entram por código enviado ao email do SIIE (ver `docs/superpowers/specs/2026-12-19-plataforma-agrupamento-design.md`). A maquete `area-gestao.html` ainda mostra a hipótese anterior.
- **Bloqueio de indexação:** todas as páginas incluem `<meta name="robots" content="noindex, nofollow">` e `robots.txt` com `Disallow: /`.
- **Após a revisão da Direção:** este repositório de pré-visualização pode ser apagado ou arquivado em `Settings → Danger Zone`.

## Ficheiros incluídos
- `index.html` — Índice de revisão para a Direção
- `portal-publico.html` (Opção 1), `proposta-campo.html` (2), `proposta-expedicao.html` (3), `proposta-institucional.html` (4), `proposta-caderno.html` (5) — propostas do Portal Público (Google Sites · `escutismo.pt`)
- `area-gestao.html` — Protótipo da Área de Gestão de Animadores (Google Apps Script; na plataforma final a entrada é por código, ver desenho). **É uma maquete:** os perfis são simulados no navegador; o controlo de acesso real é feito no servidor
- `tokens.css` — Cores do `DESIGN.md` como variáveis CSS (**única fonte das cores**)
- `styles.css` — Utilitários compilados localmente (sem fonte de build; ver «Convenções»)
- `print.css` — Folha de impressão (agenda, fichas, informação para famílias)
- `css/<página>.css` e `js/<página>.js` — Estilos e scripts de cada página (ficheiros externos, para a CSP não precisar de `unsafe-inline`)
- `js/agr-data.js` — Dados comuns das secções (etapas, emails, cores via tokens)
- `img/` — Fotografias WebP com variantes de 480/960 px (`srcset`)
- `demo-plataforma/` — **Demonstração navegável da plataforma do Agrupamento** (site público, área de conselheiros e painel da Direção) com dados fictícios e ferramentas CNE no rodapé. Ver `demo-plataforma/LEIA-ME.md`
- `roteiro/` — **Roteiro 1246**: a mesma plataforma com outra cara, pensada para famílias que ainda não conhecem o Agrupamento (idade → secção, sábado hora a hora, «Quero conhecer», imagem responsiva). Dados fictícios. Ver `roteiro/LEIA-ME.md`
- `cinetico/` — **Estúdio Cinético 1246 (6.ª opção dinâmica)**: demonstração ponta a ponta sobre o mesmo motor, inspirada em `Leonxlnx/cinetic`, com tipografia cinética, progresso de leitura em CSS, transições de vista e botão «Pausar movimento» (WCAG 2.2.2). Ver `cinetico/LEIA-ME.md`
- `nova-sede/` — **Maquete 3D de rascunho da nova sede** (Parque da Quinta da Carreira): onze versões (V1 a V11) sobre a planta de implantação e o levantamento topográfico da CMC, com o relevo e as árvores do parque. Um índice na própria página agrupa as versões por tamanho e por solução (esboços iniciais, variações sobre os 150 m² da CMC e tamanho necessário), com a área de cada uma; abrem diretamente com `#v1` a `#v11` (a V9 é a noite de Natal). Para a Direção rodar o edifício e entrar nas salas. Não é demonstração fictícia, é um esboço de intenções (sem dados pessoais) ainda não enviado à CMC; página única, sem dependências externas e com `noindex`. Endereço: `/nova-sede/`. Só a maquete é pública: os documentos, os desenhos e os ficheiros da CMC ficam num repositório privado.
- `plataforma/spike/kit/` — **Kit único da Fase 0 (Porta G0)** pronto a correr em 15 minutos na conta da Direção
- `docs/superpowers/specs/` e `docs/superpowers/plans/` — Desenho oficial aprovado da plataforma e plano das Fases 0 e 1
- `docs/handoff/` — Esquema das Sheets e matriz de permissões (hipótese anterior anotada face ao desenho aprovado)
- `docs/plans/` — Plano de melhoria executado
- `DESIGN.md` — Especificação CNE 2025 (Manual v2.4) + WCAG 2.1 AA

## Qualidade e testes
```bash
npm ci                      # uma vez
npm run lint:html           # validação de HTML (raiz + 3 demonstrações)
npm run test:demo           # regras da demonstração da plataforma (node:test)
npm run test:demo-ui        # ecrãs da demonstração base: rotas × pessoas × telemóvel/desktop, axe, CSP, segurança, peso
npm run test:roteiro        # regras de idades do Roteiro 1246 (node:test)
npm run test:roteiro-ui     # ecrãs do Roteiro 1246: rotas, idades, privacidade, axe, CSP, peso
npm run test:cinetico-ui    # ecrãs do Estúdio Cinético: rotas, pausa de movimento WCAG 2.2.2, axe, CSP, peso
npm test                    # consola limpa, sem overflow, axe (WCAG 2.1 AA), teclado, impressão, links, peso em telemóvel
npm run test:visual:baseline   # guardar capturas de referência (local)
npm run test:visual         # compara com a referência (falha acima de 0,1 % de píxeis)
```
A GitHub Action `Qualidade` corre a validação e os testes em cada push. Orçamento de peso em telemóvel: 350 KB por página (450 KB na Expedição).

## Convenções
- **Cores:** usar sempre classes semânticas (`bg-cne-green-dark`) ou `var(--cne-green-dark)`. Nunca hex nas páginas. Para uma cor nova, acrescentar o token a `tokens.css` e documentá-lo no `DESIGN.md`.
- **Novos estilos:** escrever no `css/<página>.css`. O `styles.css` é um subconjunto de utilitários sem configuração de build; evitar editá-lo à mão.
- **Sem `style="…"` nem scripts inline** (a CSP bloqueia). Para valores dinâmicos usar `el.style.x = …` no JS.
- **Dados das secções:** alterar em `js/agr-data.js`, não em cada página.
- **Imagens:** gerar variantes de 480/960 px e usar `srcset` + `sizes`.
