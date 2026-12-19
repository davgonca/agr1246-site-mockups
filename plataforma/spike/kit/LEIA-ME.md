# Kit único do spike — 15 minutos

Um só projeto Apps Script, **uma só publicação**, uma só página com todos os testes. Substitui os passos individuais do `guia.md` (os scripts S1–S6 ficam como referência).

**Dois ficheiros, mais nada:** `Codigo.gs` e `Kit.html`.

## 1. Criar o projeto (2 min)
1. Na Drive Partilhada: **Novo → Mais → Google Apps Script**. Chama-lhe «Spike plataforma».
2. Apaga o código que lá está e cola o conteúdo de **`Codigo.gs`**. Grava (Ctrl+S).
3. Carrega em **+** (Ficheiros) → **HTML**. Chama-lhe exatamente **`Kit`** (sem `.html`). Apaga o que vier e cola o conteúdo de **`Kit.html`**. Grava.

## 2. Primeira verificação, sem publicar (1 min)
1. No menu das funções escolhe **`correrNoEditor`** → **Executar**. Autoriza as permissões (se aparecer «Aplicação não verificada»: *Avançadas → Aceder (não seguro)*; é o teu script).
2. Abre o **Registo de execução**. Deve acabar em **«TODOS OS TESTES AUTOMÁTICOS PASSARAM.»**. Copia o registo.

## 3. Publicar (2 min)
**Implementar → Nova implementação → ⚙ → Aplicação Web** → *Executar como:* **Eu** · *Quem tem acesso:* **Qualquer pessoa** → **Implementar**. Copia o endereço que termina em `/exec`.

## 4. Testar na página (10 min)
Abre o endereço **com a conta da Direção** e vai pela ordem:

| Parte | O que fazer |
|---|---|
| **0 · Automáticos** | Um clique em «Correr testes automáticos». Tudo deve dizer *Passou*. |
| **S3 · Cache** | «1. Gravar na cache»; passado **1 minuto**, «2. Ler da cache». Depois «3. 20 chamadas seguidas». |
| **S3 · Cadeado** | Abre a página em **dois separadores**. Carrega em «4. Cadeado» num e, logo a seguir, no outro. O segundo deve esperar. |
| **S5 · Impressão** | «Imprimir» → *Guardar como PDF*. Tenta também no telemóvel. Escolhe o resultado na página. |
| **S1 · Código** | Abre o **mesmo endereço numa janela anónima (sem sessão Google)**. Pede o código ao teu email não-Google e testa: minúsculas e sem hífen, reutilizar (recusa), errar 6 vezes (anula). Anota o tempo do email e se foi para o spam. |
| **S2 · Sites** | Numa página de teste do Google Sites: **Inserir → Incorporar → Por URL** com o endereço `/exec`. Escolhe «Está incorporado no Google Sites» e carrega em «Testar armazenamento e servidor». |

O **S4 (PDF privado)** está marcado como *Não testado, por decisão da Direção*.

## 5. Enviar o relatório e limpar
1. No fim da página, carrega em **Copiar relatório** e envia-mo (cola no chat). Não tem emails nem identificadores.
2. **Arquiva a implementação:** *Implementar → Gerir implementações → Arquivar*. Apaga o projeto e o site de teste.

## Segurança durante o teste
- Enquanto a implementação está ativa, qualquer pessoa com o endereço (comprido e não adivinhável) abre a página. Por isso:
  - as ações que escrevem na Drive (fórmulas) só correm para o **dono**;
  - o envio de códigos tem limite por email (5/hora) e total (20/hora);
  - não há dados reais, e o teste dura minutos.
- Se o botão «Correr testes automáticos» disser que é «só para o dono», abre a página com a conta da Direção ou usa o passo 2.
