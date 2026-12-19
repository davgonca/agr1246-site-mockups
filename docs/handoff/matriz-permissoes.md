# Matriz de permissões — Área de Gestão

> **Hipótese anterior, substituída pelo desenho da plataforma nos pontos de autenticação** (`docs/superpowers/specs/2026-12-19-plataforma-agrupamento-design.md`, secção 10).
>
> Derivada dos quatro perfis simulados em `js/area-gestao.js` (`ROLES`). Na maquete a verificação é feita no navegador, **só para ilustrar**. Na versão final **cada linha desta tabela é aplicada no servidor** (Apps Script), a partir da folha `Utilizadores`, em cada pedido. A interface esconde o que não é permitido, mas nunca é ela a barreira.

## Perfis
| Perfil na maquete | `papel` | `ambito` | `revisor_jornal` |
|---|---|---|---|
| Chefe de Agrupamento (Direção) | `direcao` | `todas` | sim |
| Animador da Comunidade | `animador` | `comunidade` | sim |
| Chefe de Unidade (Expedição) | `chefe_unidade` | `expedicao` | não |
| Animador da Alcateia | `animador` | `alcateia` | não |

Auxiliares e Pioneiros **não têm conta** na Área de Gestão. Os Pioneiros escrevem o Jornal em Google Docs partilhados.

## Operações
Legenda: ✔ permitido · ◐ só na própria secção (`ambito`) · ✘ negado · *(proposta)* = não está prototipado, é recomendação para a versão final.

| Operação | Direção | Animador / Chefe de Unidade |
|---|---|---|
| Ver visão geral e KPIs | ✔ (filtrável por secção) | ◐ |
| Ver lista de elementos e consentimentos | ✔ | ◐ |
| Criar atividade (se pública, sincroniza com o Calendar) | ✔ | ◐ |
| Registar presenças | ✔ | ◐ |
| Alterar o estado de um trilho (Por iniciar → Negociado → Validado) | ✔ | ◐ |
| Registar especialidade e mudar o seu estado | ✔ | ◐ |
| Rever, aprovar ou devolver artigo do Jornal | ✔ | só se `revisor_jornal` (Comunidade) |
| Ver registo de auditoria | ✔ (todo) | ◐ (entradas da secção e `todas`) |
| Exportar dados de um elemento (Arts. 15.º/20.º) | ✔ | ✘ |
| Abrir protocolo de incidente (Art. 33.º, 72 h) | ✔ | ✘ |
| Editar ou cancelar atividade *(proposta)* | ✔ | ◐ |
| Gerir utilizadores: ativar/revogar *(proposta)* | ✔ | ✘ |
| Ler/gravar dados clínicos | ✘ (nunca; só no SIIE) | ✘ |

## Regras transversais
1. **Negar por omissão.** Pedido de utilizador que não esteja ativo em `Utilizadores` → resposta vazia e entrada `LOGIN_NEGADO` na auditoria.
2. **Âmbito no servidor.** Toda a leitura e escrita filtra por `ambito` antes de tocar na folha; um `id` fora do âmbito responde como inexistente.
3. **Toda a escrita gera auditoria** (`ator`, `acao`, `seccao`, `alvo`), na mesma execução.
4. **Jornal:** nunca publica sem os três controlos E:MS verdadeiros (apenas primeiro nome de menores, consentimento de imagem verificado, sem localização em tempo real). Publicação sempre depois da atividade.
5. **Acesso em `iframe` bloqueado** (`XFrameOptionsMode.DEFAULT`) para impedir *clickjacking*.
6. **Entrada tratada como não fiável:** validar enums e tamanhos; prefixar texto livre contra injeção de fórmulas; construir DOM com nós nativos (como já faz `h()` na maquete), nunca `innerHTML` com dados.
