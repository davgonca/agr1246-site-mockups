/* Dados comuns do Agrupamento 1246 — fonte única para todas as propostas e para a Área de Gestão.
 * Cores referem tokens de tokens.css (nunca hex). Conteúdo fictício de demonstração. */
window.AGR1246 = Object.freeze({
  EMAILS: Object.freeze({
    geral: 'geral.1246@escutismo.pt',
    epd: 'epd@escutismo.pt'
  }),
  /* Ordem oficial das secções. */
  SECTION_IDS: Object.freeze(['alcateia', 'expedicao', 'comunidade', 'cla']),
  SECTIONS: Object.freeze({
    alcateia: Object.freeze({
      ordinal: 'I', nome: 'Alcateia', membros: 'Lobitos', idades: '6 aos 10 anos',
      cor: Object.freeze({ bg: 'var(--alcateia-tint)', ink: 'var(--alcateia-ink)', border: 'var(--alcateia)' }),
      etapas: Object.freeze(['Pata-Tenra', 'Lobo Valente', 'Lobo Cortês', 'Lobo Amigo']),
      email: 'alcateia.1246@escutismo.pt'
    }),
    expedicao: Object.freeze({
      ordinal: 'II', nome: 'Expedição', membros: 'Exploradores', idades: '10 aos 14 anos',
      cor: Object.freeze({ bg: 'var(--expedicao-tint)', ink: 'var(--expedicao-ink)', border: 'var(--expedicao)' }),
      etapas: Object.freeze(['Apelo', 'Aliança', 'Rumo', 'Descoberta']),
      email: 'expedicao.1246@escutismo.pt'
    }),
    comunidade: Object.freeze({
      ordinal: 'III', nome: 'Comunidade', membros: 'Pioneiros', idades: '14 aos 18 anos',
      cor: Object.freeze({ bg: 'var(--comunidade-tint)', ink: 'var(--comunidade)', border: 'var(--comunidade)' }),
      etapas: Object.freeze(['Desprendimento', 'Conhecimento', 'Vontade', 'Construção']),
      email: 'comunidade.1246@escutismo.pt'
    }),
    cla: Object.freeze({
      ordinal: 'IV', nome: 'Clã', membros: 'Caminheiros', idades: '18 aos 22 anos',
      cor: Object.freeze({ bg: 'var(--cla-tint)', ink: 'var(--cla-ink)', border: 'var(--cla)' }),
      etapas: Object.freeze(['Caminho', 'Comunidade', 'Serviço', 'Partida']),
      email: 'cla.1246@escutismo.pt'
    })
  }),
  /* «1. Pata-Tenra → 2. Lobo Valente → …» */
  etapasEmTexto(id) {
    return this.SECTIONS[id].etapas.map((e, i) => `${i + 1}. ${e}`).join(' → ');
  }
});
