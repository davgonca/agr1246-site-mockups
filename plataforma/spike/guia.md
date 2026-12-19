# Spike da Fase 0 — guia para a Direção

> **Via rápida (recomendada): `kit/LEIA-ME.md`.** Um só projeto, uma só publicação e uma página com todos os testes (S4 fica por testar, por decisão da Direção). O resto deste guia descreve cada teste em separado e fica como referência.

**Tempo previsto:** cerca de 2 horas. **Quem faz:** um membro da Direção, com a conta de Google Workspace do Agrupamento (a conta institucional da Direção).
**Para que serve:** confirmar, antes de construirmos a plataforma, que o Google Workspace faz o que o desenho precisa. Se algo falhar, mudamos de plano **antes** de gastar tempo a construir. Uma falha aqui não é um fracasso, é exatamente o que este teste está a fazer por nós.

Não precisas de saber programar. Cada passo diz o que fazer e o que observar. Os dados são todos de teste; **não uses emails nem nomes de crianças**.

## O que vais precisar

- A conta Google Workspace da Direção (a conta institucional).
- Um **segundo browser, ou um perfil novo / janela anónima, sem sessão Google iniciada**. É o ponto mais importante: simula um conselheiro que não tem conta institucional.
- Um **email que não seja da Google** (por exemplo, um Outlook ou o do SIIE de alguém que te ajude) para receber os códigos.
- Três PDFs reais de cerca de **1 MB, 5 MB e 10 MB** (por exemplo, digitalizações; podem ser documentos antigos sem dados pessoais).
- Um telemóvel.
- O ficheiro `resultados-template.md`: copia-o para `resultados.md` e vai preenchendo à medida que fazes cada teste.

## Como criar e publicar cada teste (igual para todos)

1. Na Drive Partilhada do Agrupamento, escolhe **Novo → Mais → Google Apps Script**. Dá ao projeto o nome do teste (por exemplo, «S1 entrada por código»). **Um projeto por teste**, para os testes não se atrapalharem.
2. Apaga o código que lá está e **cola o conteúdo** do ficheiro indicado em `plataforma/spike/scripts/`. Grava.
3. **Implementar → Nova implementação → Aplicação Web.**
   - **Executar como:** *Eu* (a conta da Direção).
   - **Quem tem acesso:** *Qualquer pessoa*.
   - Autoriza as permissões que o Google pedir. Se aparecer «Aplicação não verificada», é normal: **Avançadas → Aceder (não seguro)**; é o teu próprio script.
4. Copia o **endereço da aplicação web** (termina em `/exec`). Se a opção «Qualquer pessoa» **não aparecer ou estiver bloqueada**, anota a mensagem exata: isso já é um resultado (ver S1).
5. Sempre que alterares o código, faz **Implementar → Gerir implementações → Editar → Nova versão**, senão o endereço continua a servir a versão antiga.

---

## S1 — Entrada anónima por código *(o teste decisivo)*

**Ficheiro:** `S1-login-anonimo.gs`

1. Cria e publica o projeto como acima.
2. No **browser sem sessão Google**, abre o endereço `/exec`.
3. Escreve o teu email não-Google, carrega em **Pedir código**. Anota a hora do pedido e a hora a que o email chegou, e se foi para o spam.
4. Escreve o código (com ou sem hífen, em maiúsculas ou minúsculas) e carrega em **Entrar**. Deve dizer «ENTROU».
5. Tenta usar o mesmo código outra vez: deve recusar. Pede outro e erra 6 vezes seguidas: deve anular o código à 6.ª.
6. No editor do Apps Script, escolhe a função **estatisticaSimbolos** e carrega em **Executar**; abre o **Registo de execução** e cola o resultado em `resultados.md`.

**Passou se:** num perfil sem login Google, a página abre, o email chega e o código entra.
**Falhou se:** a Google pede login, ou o administrador do domínio bloqueia «Qualquer pessoa» nas aplicações web (anota a mensagem exata). Se S1 falhar, **pára aqui**: o plano passa para WordPress no Plesk e os restantes testes deixam de ser necessários.
**Também anota:** quanto tempo demora o código a chegar. Se os símbolos mais e menos frequentes diferirem muito de 1/31, avisa-nos.

## S2 — Sessão dentro do Google Sites

**Ficheiro:** `S2-embed-sessao.gs`

1. Publica e abre o endereço diretamente. Carrega em **Gravar**, recarrega a página (F5) e carrega em **Ler**. Carrega em **Chamar servidor**. Anota o que cada mecanismo diz.
2. Cria uma página de teste no **Google Sites** (um site de teste, não o definitivo). **Inserir → Incorporar → Por URL**, cola o endereço `/exec`. Publica o site de teste e repete os três botões. Repete com **Por código de incorporação** (`<iframe src="…/exec" width="100%" height="500"></iframe>`).

**Passou se:** «Chamar servidor» responde dentro do Sites. O plano só precisa disto (o *token* da sessão fica em memória).
**Se falhar:** não é grave. A plataforma abre numa página própria ligada a partir do Sites.

## S3 — Quotas, cache e cadeado

**Ficheiro:** `S3-quotas-cache.gs`

1. Carrega em **Ver quota de email** e anota o número.
2. **Gravar na cache**; passado 1 minuto, **Ler da cache**.
3. **20 chamadas seguidas**: anota o tempo médio por chamada.
4. Abre a aplicação em **dois separadores**. No primeiro, carrega em **Cadeado**; logo a seguir, no segundo. O segundo deve **esperar** (o texto mostra o tempo) em vez de falhar ou colidir.

**Passou se:** quota diária ≥ 100 emails, a cache devolve o valor, e o segundo pedido espera ou recusa de forma limpa.

## S4 — PDF privado

**Ficheiro:** `S4-pdf-privado.gs`

1. Cria uma pasta na Drive Partilhada **sem partilha por ligação**. Carrega lá os três PDFs.
2. Abre cada PDF no Drive e copia o identificador (o texto comprido do endereço entre `/d/` e `/view`). Cola-os no início do script, no lugar de `COLA_AQUI…`.
3. No editor, corre **verificarPartilha** e lê o registo: nenhum deve estar acessível a «qualquer pessoa com a ligação».
4. Publica. No **browser sem sessão Google**, abre a aplicação e carrega em cada botão. Anota o tempo e se o PDF abre ou se só dá para descarregar.
5. Num browser sem sessão, tenta abrir **diretamente** o endereço do ficheiro no Drive: **deve pedir login ou recusar**.

**Passou se:** o PDF abre pela aplicação sem pedir login Google, e o endereço direto do ficheiro **não** abre.
**Anota:** o **maior tamanho que funciona**. Isto decide o limite de anexos nas circulares.

## S5 — Impressão e telemóvel

**Ficheiro:** `S5-impressao.html`

1. Cria um projeto novo. Em **Ficheiros → + → HTML**, chama-lhe `S5` e cola o conteúdo de `S5-impressao.html`. No ficheiro de código, cola apenas isto:
   `function doGet() { return HtmlService.createHtmlOutputFromFile('S5').setTitle('S5 · Impressão'); }`
2. Publica. No telemóvel, abre o endereço e carrega em **Imprimir → Guardar como PDF**. Repete no computador e **dentro do Sites** (incorporado).

**Passou se:** o PDF sai legível, sem botões nem texto cortado.

## S6 — Módulos UMD e proteção contra fórmulas

**Ficheiro:** `S6-umd.gs` (e `plataforma/apps-script/src/lib/umd-exemplo.js`)

1. Cria um projeto. Cria **dois** ficheiros de script: `umd-exemplo` (com o conteúdo de `umd-exemplo.js`) e `S6-umd` (com o conteúdo de `S6-umd.gs`). Grava.
2. Corre **testeUmd** e, depois, **testeFormulas**. Lê o Registo de execução em cada uma.

**Passou se:** `testeUmd` termina em «S6a PASSOU» e `testeFormulas` em «S6b PASSOU» (as fórmulas ficam como texto e nada é calculado).

---

## No fim

1. Preenche `resultados.md` (um «Passou / Falhou / Parcial» por teste, os números e as observações).
2. **Limpeza:** apaga os projetos de teste, o site de teste, os três PDFs e a pasta; esvazia o lixo da Drive.
3. Envia o `resultados.md`. Nós aplicamos a **Porta G0** (tabela no próprio ficheiro) e decidimos juntos se avançamos para a Fase 1 ou mudamos de abordagem.

Obrigado por dares o primeiro passo: é este teste que garante que a plataforma é construída sobre chão firme.
