# Esquema das Google Sheets — Área de Gestão (Apps Script)

> **Hipótese anterior, substituída pelo desenho da plataforma nos pontos de autenticação** (`docs/superpowers/specs/2026-12-19-plataforma-agrupamento-design.md`, secção 10).
>
> Derivado do estado simulado em `js/area-gestao.js`. Serve de contrato entre a maquete e a implementação em Google Apps Script. Tudo o que aparece nos protótipos é fictício; nenhum dado real vive neste repositório.

## Princípios
1. **Uma Spreadsheet na Drive Partilhada** do Agrupamento, com as folhas abaixo. Só a conta de serviço do Apps Script escreve; as pessoas nunca editam as folhas diretamente (permissão de *Leitor* ou nenhuma).
2. **Minimização (RGPD Arts. 5.º, 9.º, 10.º):** zero dados clínicos, alergias, medicação ou registo criminal. Esses dados vivem só no SIIE.
3. **Nome em exibição:** «Primeiro nome + inicial do apelido» (como nas maquetes). O nome completo só existe no SIIE.
4. **Anti-injeção de fórmulas:** todo o texto livre gravado numa célula que comece por `=`, `+`, `-`, `@`, tabulação ou retorno é prefixado com `'`.
5. **Auditoria só de acrescentar:** a folha `Auditoria` nunca é editada nem apagada pela aplicação (intervalo protegido; `append` apenas).
6. **Datas** em ISO `AAAA-MM-DD` (e `AAAA-MM-DD HH:mm` na auditoria, hora de Lisboa).

## Folhas

### `Utilizadores` — quem pode entrar
| Coluna | Tipo | Notas |
|---|---|---|
| `email` | texto (chave) | Email do SIIE (só a Direção tem conta `@escutismo.pt`; os restantes entram por código) |
| `papel` | enum | `direcao` · `chefe_unidade` · `animador` |
| `ambito` | enum | `todas` · `alcateia` · `expedicao` · `comunidade` · `cla` |
| `revisor_jornal` | booleano | `VERDADEIRO` só para Direção e animadores da Comunidade |
| `ativo` | booleano | Desativar revoga o acesso sem apagar histórico |

### `Elementos` — jovens (dados mínimos)
`id` (ex.: `E-01`) · `nome_exibicao` · `seccao` · `unidade` (Bando/Patrulha/Equipa/Tribo) · `promessa` (booleano) · `noites_campo` (inteiro ≥ 0) · `etapa_idx` (0–3) · `consent_atividades` (booleano) · `consent_imagem` (booleano)

Os dois consentimentos são **independentes** (Normas CNE): a autorização de participação não implica a de imagem.

### `Atividades`
`id` · `data` · `titulo` · `seccao` (`todas` incluída) · `noites` (inteiro) · `visibilidade` (`publico` | `interno`)

Só `publico` é sincronizado com o Google Calendar público.

### `Presencas`
`atividade_id` · `elemento_id` · `estado` (`Presente` · `Atraso` · `Justificada` · `Falta`) · `atualizado_por` · `atualizado_em`

Chave composta (`atividade_id`, `elemento_id`).

### `Progresso_Trilhos`
`elemento_id` · `area` (`Físico` · `Afetivo` · `Carácter` · `Espiritual` · `Intelectual` · `Social`) · `titulo` · `estado` (`Por iniciar` → `Negociado` → `Validado`) · `validado_em`

Seis áreas por elemento (FACEIS). A maquete só mostra o estado de cada trilho. O avanço de etapa (decisão em Conselho de Guias) **não está prototipado**; proposta: registá-lo na auditoria como ação própria.

### `Especialidades`
`id` · `elemento_id` · `nome` · `area` · `estado` (`Em preparação` → `Em avaliação` → `Concluída` → `Insígnia entregue`)

### `Jornal_Fila`
`id` · `titulo` · `autoria` (nome de equipa, nunca nomes completos) · `doc_url` (Google Doc) · `submetido_em` · `estado` (`Por aprovar` · `Devolvido à Equipa` · `Publicado`) · `ems_primeiro_nome` · `ems_consentimento_imagem` · `ems_sem_localizacao_real` (três booleanos) · `revisto_por` · `revisto_em`

Só passa a `Publicado` com os **três** controlos E:MS verdadeiros.

### `Auditoria` (só acrescenta)
`timestamp` · `ator` (email) · `acao` · `seccao` · `alvo`

Ações registadas pela maquete: `ATIVIDADE_CRIADA`, `PRESENCA_ATUALIZADA`, `PROGRESSO_TRILHO`, `ESPECIALIDADE_REGISTADA`, `ESPECIALIDADE_ESTADO`, `JORNAL_APROVADO`, `JORNAL_DEVOLVIDO`, `RGPD_SIMULACAO_EXPORT`. A maquete mostra ainda entradas de exemplo com `CALENDARIO_SYNC` e `PROGRESSO_VALIDAR`, que devem ser harmonizadas com `ATIVIDADE_CRIADA` e `PROGRESSO_TRILHO`. **Propostas (não prototipadas):** `ACESSO_REVOGAR`, `LOGIN_NEGADO`.

## Pontos a decidir pela Direção
- **Horários por secção:** as propostas mostram horas diferentes para a mesma secção (por exemplo, Comunidade às 18h00 numa e às 18h30 noutra). Confirmar os horários reais; passarão a viver numa folha `Config`.
- **Retenção:** durante quanto tempo se mantêm presenças e auditoria após a Partida de um elemento.
- **Quem exporta dados RGPD:** a maquete limita a ação à Direção.
