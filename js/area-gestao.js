// === METADADOS DAS SECÇÕES (Paleta e 4 Etapas Oficiais CNE 2025) ===
const SECTIONS = {
  alcateia:   { label: 'I · Alcateia',   short: 'Alcateia',   bg: '#FEF9E3', ink: '#6A5000', border: '#F1CB41', stages: ['Pata-Tenra', 'Lobo Valente', 'Lobo Cortês', 'Lobo Amigo'] },
  expedicao:  { label: 'II · Expedição', short: 'Expedição',  bg: '#E8F6F3', ink: '#135A4E', border: '#46AD9B', stages: ['Apelo', 'Aliança', 'Rumo', 'Descoberta'] },
  comunidade: { label: 'III · Comunidade', short: 'Comunidade', bg: '#E8F1F6', ink: '#1E5A75', border: '#1E5A75', stages: ['Desprendimento', 'Conhecimento', 'Vontade', 'Construção'] },
  cla:        { label: 'IV · Clã',       short: 'Clã',        bg: '#FDECEC', ink: '#A32224', border: '#DB3E3F', stages: ['Caminho', 'Comunidade', 'Serviço', 'Partida'] }
};

const ROLES = {
  direcao:         { name: 'Chefe de Agrupamento (Demo)', initials: 'CA', email: 'ca.demo@escutismo.pt', scope: 'todas', label: 'Direção · Todas as secções', isAdmin: true, canReviewJournal: true },
  anim_comunidade: { name: 'Animador Comunidade (Demo)', initials: 'AC', email: 'animador.comunidade@escutismo.pt', scope: 'comunidade', label: 'III Secção · Só Comunidade (Jornal)', isAdmin: false, canReviewJournal: true },
  cu_expedicao:    { name: 'Chefe de Unidade (Demo)', initials: 'CE', email: 'cu.expedicao@escutismo.pt', scope: 'expedicao', label: 'II Secção · Só Expedição', isAdmin: false, canReviewJournal: false },
  anim_alcateia:   { name: 'Animador Alcateia (Demo)', initials: 'AA', email: 'animador.alcateia@escutismo.pt', scope: 'alcateia', label: 'I Secção · Só Alcateia', isAdmin: false, canReviewJournal: false }
};

// === 100% FICTIONAL DEMO STATE (ZERO REAL PERSONAL DATA) ===
const state = {
  role: 'direcao',
  sectionFilter: 'todas',
  activeView: 'visao',
  selectedActivityId: 'act-acagru',
  selectedScoutId: 'E-01',
  badgeFilter: 'todos',
  journalDrafts: [
    {
      id: 'j-01',
      title: 'Preparação do Acagru 2027: entrevista aos Guias de Bando e Patrulha',
      authors: 'Sofia e Miguel (Equipa Atlântico)',
      docLabel: 'Google Docs · Edição #05 — Rascunho Acagru',
      submittedAt: '17 dez 2026',
      excerpt: 'Fomos falar com os Guias da Alcateia e da Expedição sobre o que mais esperam das três noites de campo de fevereiro e reunimos dicas práticas para os mais novos.',
      status: 'Por aprovar',
      emsChecks: { firstNameOnly: true, imageConsent: false, noLiveLocation: true }
    },
    {
      id: 'j-02',
      title: 'Receita de campo sem desperdício para o inverno',
      authors: 'Mariana e Duarte (Equipa Farol)',
      docLabel: 'Google Docs · Edição #05 — Cozinha de Campo',
      submittedAt: '16 dez 2026',
      excerpt: 'Sopa quente de legumes da época e pão torrado em fogão de campo, testados no último fim de semana da Comunidade com embalagens 100% reutilizáveis.',
      status: 'Por aprovar',
      emsChecks: { firstNameOnly: true, imageConsent: true, noLiveLocation: true }
    },
    {
      id: 'j-03',
      title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
      authors: 'Sofia e Miguel (Equipa Atlântico)',
      docLabel: 'Google Docs · Edição #04 — Novo Abrigo',
      submittedAt: '10 dez 2026',
      excerpt: 'Do projeto em papel às estantes de madeira reutilizada — como as Equipas da Comunidade organizaram o espaço para o ano escutista.',
      status: 'Publicado',
      emsChecks: { firstNameOnly: true, imageConsent: true, noLiveLocation: true }
    }
  ],
  scouts: [
    { id: 'L-01', name: 'Inês M. (Demo)', section: 'alcateia', unit: 'Bando Branco', promessa: true, nights: 5, stageIdx: 2, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Cuidar da higiene e arrumação da mochila em campo', status: 'Validado' },
        { area: 'Afetivo', title: 'Partilhar o que sente no Conselho de Alcateia', status: 'Validado' },
        { area: 'Carácter', title: 'Cumprir uma tarefa do Bando até ao fim sem desistir', status: 'Negociado' },
        { area: 'Espiritual', title: 'Preparar uma oração simples inspirada em S. Francisco', status: 'Validado' },
        { area: 'Intelectual', title: 'Reconhecer 5 árvores ou plantas do parque local', status: 'Por iniciar' },
        { area: 'Social', title: 'Acolher um lobito novo no primeiro sábado', status: 'Negociado' }
      ]
    },
    { id: 'L-02', name: 'Diogo P. (Demo)', section: 'alcateia', unit: 'Bando Castanho', promessa: false, nights: 1, stageIdx: 0, consentAct: true, consentImg: false,
      trilhos: [
        { area: 'Físico', title: 'Participar na primeira caçada de dia inteiro', status: 'Validado' },
        { area: 'Afetivo', title: 'Conhecer os nomes de todos no Bando', status: 'Validado' },
        { area: 'Carácter', title: 'Aprender a Lei da Alcateia e a Saudação', status: 'Negociado' },
        { area: 'Espiritual', title: 'Descobrir a história de São Francisco de Assis', status: 'Por iniciar' },
        { area: 'Intelectual', title: 'Fazer o nó direito e o nó de escota', status: 'Por iniciar' },
        { area: 'Social', title: 'Ajudar na arrumação da sede no fim da reunião', status: 'Validado' }
      ]
    },
    { id: 'L-03', name: 'Clara T. (Demo)', section: 'alcateia', unit: 'Bando Cinzento', promessa: true, nights: 6, stageIdx: 3, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Orientar jogos de pista seguros para o Bando', status: 'Validado' },
        { area: 'Afetivo', title: 'Apoiar os lobitos mais novos nas noites de campo', status: 'Validado' },
        { area: 'Carácter', title: 'Assumir o papel de Guia de Bando com justiça', status: 'Validado' },
        { area: 'Espiritual', title: 'Animar um momento de agradecimento na refeição', status: 'Validado' },
        { area: 'Intelectual', title: 'Ler sinais de pista e mapas simples da zona', status: 'Negociado' },
        { area: 'Social', title: 'Participar numa recolha solidária com o Agrupamento', status: 'Validado' }
      ]
    },
    { id: 'E-01', name: 'Tomás R. (Demo)', section: 'expedicao', unit: 'Patrulha Falcão', promessa: true, nights: 11, stageIdx: 2, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Planear e preparar uma refeição equilibrada de patrulha', status: 'Validado' },
        { area: 'Afetivo', title: 'Gerir um desacordo na patrulha através do diálogo', status: 'Validado' },
        { area: 'Carácter', title: 'Conduzir uma construção de pioneirismo em segurança', status: 'Negociado' },
        { area: 'Espiritual', title: 'Escrever e animar a oração da patrulha em campo', status: 'Validado' },
        { area: 'Intelectual', title: 'Orientar percurso com bússola e carta topográfica 1:25000', status: 'Negociado' },
        { area: 'Social', title: 'Organizar recolha de bens com a paróquia', status: 'Por iniciar' }
      ]
    },
    { id: 'E-02', name: 'Beatriz F. (Demo)', section: 'expedicao', unit: 'Patrulha Lince', promessa: false, nights: 2, stageIdx: 0, consentAct: true, consentImg: false,
      trilhos: [
        { area: 'Físico', title: 'Montar a tenda da patrulha e cuidar do material', status: 'Validado' },
        { area: 'Afetivo', title: 'Integrar-se na rotina e cargos da patrulha', status: 'Validado' },
        { area: 'Carácter', title: 'Escrever a carta da Promessa por palavras próprias', status: 'Negociado' },
        { area: 'Espiritual', title: 'Conhecer a vida de São Tiago Maior', status: 'Por iniciar' },
        { area: 'Intelectual', title: 'Dominar os 6 nós base da Expedição', status: 'Negociado' },
        { area: 'Social', title: 'Colaborar na preparação da Gala de Natal', status: 'Validado' }
      ]
    },
    { id: 'E-03', name: 'Martim S. (Demo)', section: 'expedicao', unit: 'Patrulha Falcão', promessa: true, nights: 8, stageIdx: 1, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Completar raide de 14 km respeitando o ritmo de todos', status: 'Validado' },
        { area: 'Afetivo', title: 'Acolher um novo explorador vindo da Alcateia', status: 'Validado' },
        { area: 'Carácter', title: 'Manter o diário de patrulha atualizado durante o trimestre', status: 'Por iniciar' },
        { area: 'Espiritual', title: 'Participar na preparação da celebração da Luz da Paz', status: 'Validado' },
        { area: 'Intelectual', title: 'Usar código Morse ou semafórico num jogo de campo', status: 'Negociado' },
        { area: 'Social', title: 'Cumprir regras de mínimo impacto ambiental em campo', status: 'Validado' }
      ]
    },
    { id: 'P-01', name: 'Afonso C. (Demo)', section: 'comunidade', unit: 'Equipa Caravela', promessa: true, nights: 24, stageIdx: 3, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Coordenar a logística e segurança do empreendimento', status: 'Validado' },
        { area: 'Afetivo', title: 'Fazer revisão de equipa aberta após o acampamento', status: 'Validado' },
        { area: 'Carácter', title: 'Gerir o orçamento do empreendimento com transparência', status: 'Validado' },
        { area: 'Espiritual', title: 'Conduzir um momento de reflexão sobre o tema Fé', status: 'Negociado' },
        { area: 'Intelectual', title: 'Documentar o projeto comunitário para apresentar aos pais', status: 'Validado' },
        { area: 'Social', title: 'Preparar a passagem e reativação do Clã em 2027', status: 'Negociado' }
      ]
    },
    { id: 'P-02', name: 'Mariana V. (Demo)', section: 'comunidade', unit: 'Equipa Farol', promessa: true, nights: 19, stageIdx: 1, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Aplicar técnicas de primeiros socorros em simulação', status: 'Validado' },
        { area: 'Afetivo', title: 'Acompanhar o crescimento de um pioneiro mais novo', status: 'Negociado' },
        { area: 'Carácter', title: 'Assumir a coordenação da equipa num fim de semana', status: 'Validado' },
        { area: 'Espiritual', title: 'Refletir sobre o compromisso de cidadania e fé', status: 'Validado' },
        { area: 'Intelectual', title: 'Desenhar o plano de comunicação do Arraial 1246', status: 'Negociado' },
        { area: 'Social', title: 'Apoiar ação solidária local com a Conferência Vicentina', status: 'Validado' }
      ]
    },
    { id: 'C-01', name: 'Henrique L. (Demo)', section: 'cla', unit: 'Tribo Atlântico', promessa: true, nights: 28, stageIdx: 1, consentAct: true, consentImg: true,
      trilhos: [
        { area: 'Físico', title: 'Planear travessia de montanha de 2 dias em autonomia segura', status: 'Validado' },
        { area: 'Afetivo', title: 'Redigir e partilhar reflexão do Projeto Pessoal de Vida (PPV) na Tribo', status: 'Validado' },
        { area: 'Carácter', title: 'Assumir compromisso anual de serviço regular na comunidade local', status: 'Validado' },
        { area: 'Espiritual', title: 'Preparar vigília e partilha de fé para a caminhada de Clã', status: 'Negociado' },
        { area: 'Intelectual', title: 'Coordenar orçamento e avaliação de impacto do projeto de serviço', status: 'Validado' },
        { area: 'Social', title: 'Apoiar a transição dos Pioneiros que entram no Clã em 2027', status: 'Negociado' }
      ]
    }
  ],
  activities: [
    { id: 'act-reuniao-alc', date: '2027-01-16', title: 'Reunião de Sede · Preparação da Caçada', section: 'alcateia', nights: 0, vis: 'publico' },
    { id: 'act-raide-exp', date: '2027-01-23', title: 'Raide de Patrulhas · Serra de Sintra', section: 'expedicao', nights: 0, vis: 'publico' },
    { id: 'act-reuniao-anim', date: '2027-01-27', title: 'Reunião de Direção e Chefes de Unidade', section: 'todas', nights: 0, vis: 'interno' },
    { id: 'act-acagru', date: '2027-02-06', title: 'Acagru 2027 · Acampamento de Agrupamento', section: 'todas', nights: 3, vis: 'publico' },
    { id: 'act-conselho-com', date: '2027-03-13', title: 'Conselho de Empreendimento · Projeto Verão', section: 'comunidade', nights: 0, vis: 'publico' }
  ],
  attendance: {
    'act-acagru': { 'L-01': 'Presente', 'L-02': 'Presente', 'L-03': 'Presente', 'E-01': 'Presente', 'E-02': 'Justificada', 'E-03': 'Presente', 'P-01': 'Presente', 'P-02': 'Presente', 'C-01': 'Presente' },
    'act-reuniao-alc': { 'L-01': 'Presente', 'L-02': 'Atraso', 'L-03': 'Presente' },
    'act-raide-exp': { 'E-01': 'Presente', 'E-02': 'Presente', 'E-03': 'Falta' },
    'act-conselho-com': { 'P-01': 'Presente', 'P-02': 'Presente' }
  },
  badges: [
    { id: 'b1', scoutId: 'L-01', name: 'Amigo da Natureza', area: 'Vida em Campo', status: 'Em avaliação' },
    { id: 'b2', scoutId: 'L-03', name: 'Observador', area: 'Ciência e Técnica', status: 'Insígnia entregue' },
    { id: 'b3', scoutId: 'E-01', name: 'Pioneirismo', area: 'Vida em Campo', status: 'Em avaliação' },
    { id: 'b4', scoutId: 'E-03', name: 'Cozinheiro de Campo', area: 'Vida em Campo', status: 'Em preparação' },
    { id: 'b5', scoutId: 'P-01', name: 'Socorrismo', area: 'Serviço e Cidadania', status: 'Concluída' },
    { id: 'b6', scoutId: 'P-02', name: 'Comunicação', area: 'Expressão e Arte', status: 'Em preparação' },
    { id: 'b7', scoutId: 'C-01', name: 'Orientação e Cartografia', area: 'Vida em Campo', status: 'Em avaliação' }
  ],
  auditLog: [
    { ts: '2026-12-18 09:14', actor: 'ca.demo@escutismo.pt', action: 'CALENDARIO_SYNC', sec: 'todas', target: 'Acagru 2027 publicado no Google Calendar público' },
    { ts: '2026-12-17 19:42', actor: 'cu.expedicao@escutismo.pt', action: 'PROGRESSO_VALIDAR', sec: 'expedicao', target: 'E-01 · Trilho Espiritual validado em reunião de Patrulha' },
    { ts: '2026-12-16 18:05', actor: 'animador.alcateia@escutismo.pt', action: 'PRESENCA_GUARDAR', sec: 'alcateia', target: 'Reunião de Sede · 3 elementos atualizados' }
  ]
};

const BADGE_FLOW = ['Em preparação', 'Em avaliação', 'Concluída', 'Insígnia entregue'];
const TRILHO_FLOW = ['Por iniciar', 'Negociado', 'Validado'];

// === SAFE DOM BUILDER (NÓS NATIVOS · OWASP A03) ===
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'className') el.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k === 'dataset' && typeof v === 'object') Object.assign(el.dataset, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

// === HELPERS ===
function effectiveSection() {
  const role = ROLES[state.role];
  return role.scope === 'todas' ? state.sectionFilter : role.scope;
}

function visibleScouts() {
  const sec = effectiveSection();
  return sec === 'todas' ? state.scouts : state.scouts.filter(s => s.section === sec);
}

function visibleActivities() {
  const sec = effectiveSection();
  return sec === 'todas' ? state.activities : state.activities.filter(a => a.section === sec || a.section === 'todas');
}

function sectionPill(secKey) {
  if (secKey === 'todas') {
    return h('span', { className: 'inline-flex px-2 py-0.5 rounded text-xs font-bold bg-cne-green-soft text-cne-green-dark' }, 'Agrupamento');
  }
  const s = SECTIONS[secKey];
  return h('span', { className: 'inline-flex px-2 py-0.5 rounded text-xs font-bold', style: { backgroundColor: s.bg, color: s.ink } }, s.short);
}

function logAudit(action, sec, target) {
  const role = ROLES[state.role];
  const now = new Date();
  const ts = `2026-12-18 ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  state.auditLog.unshift({ ts, actor: role.email, action, sec, target });
  renderAudit();
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast-status');
  el.replaceChildren(
    h('div', { className: 'rounded-xl bg-ink text-white px-4 py-3 text-xs font-semibold shadow-lg border border-white/15 flex items-center gap-2' },
      h('span', { className: 'text-cne-cream', 'aria-hidden': 'true' }, '✓'),
      h('span', {}, msg)
    )
  );
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.replaceChildren(); }, 3400);
}

// === RENDER ALL VIEWS ===
function renderAll() {
  const role = ROLES[state.role];
  const sec = effectiveSection();

  // Header identity & access scope lock
  document.getElementById('user-avatar').textContent = role.initials;
  document.getElementById('user-name').textContent = role.name;
  document.getElementById('user-email').textContent = `${role.email} · 2FA`;
  document.getElementById('rbac-scope-pill').textContent = `Âmbito de acesso: ${role.label}`;

  const secSelect = document.getElementById('section-filter');
  if (role.scope !== 'todas') {
    secSelect.value = role.scope;
    secSelect.disabled = true;
    secSelect.title = 'Restrito pelo controlo de acesso da tua secção (OWASP A01)';
  } else {
    secSelect.disabled = false;
    secSelect.value = state.sectionFilter;
    secSelect.title = '';
  }

  // Ensure selected scout is inside visible scope
  const scouts = visibleScouts();
  if (!scouts.some(s => s.id === state.selectedScoutId) && scouts.length) {
    state.selectedScoutId = scouts[0].id;
  }

  renderOverview(scouts, sec);
  renderCalendar();
  renderAttendance(scouts);
  renderProgress(scouts);
  renderBadges(scouts);
  renderJournal();
  renderRGPD(scouts);
  renderAudit();
}

function renderOverview(scouts, sec) {
  document.getElementById('overview-heading').textContent = sec === 'todas'
    ? 'Visão Geral · Todas as Secções'
    : `Visão Geral · ${SECTIONS[sec].label}`;

  const riskNights = scouts.filter(s => !s.promessa && s.nights < 4);
  const visIds = new Set(scouts.map(s => s.id));
  const activeBadges = state.badges.filter(b => visIds.has(b.scoutId) && b.status !== 'Insígnia entregue');

  // Compute attendance rate on Acagru + section activities
  const acts = visibleActivities();
  let totalMarks = 0, presentMarks = 0;
  acts.forEach(a => {
    const rec = state.attendance[a.id] || {};
    Object.entries(rec).forEach(([sid, val]) => {
      if (visIds.has(sid)) {
        totalMarks++;
        if (val === 'Presente' || val === 'Atraso') presentMarks++;
      }
    });
  });
  const rate = totalMarks ? Math.round((presentMarks / totalMarks) * 100) : 100;

  document.getElementById('kpi-scouts').textContent = scouts.length;
  document.getElementById('kpi-attendance').textContent = `${rate}%`;
  document.getElementById('kpi-nights-risk').textContent = riskNights.length;
  document.getElementById('kpi-badges').textContent = activeBadges.length;

  // Next activities list
  const actUl = document.getElementById('overview-activities');
  actUl.replaceChildren(
    ...acts.slice(0, 4).map(a =>
      h('li', { className: 'py-2.5 flex items-center justify-between gap-3' },
        h('div', { className: 'min-w-0' },
          h('p', { className: 'font-semibold text-ink m-0 truncate' }, a.title),
          h('p', { className: 'text-xs text-[var(--ink-muted)] m-0 mt-0.5' }, `${a.date} · ${a.vis === 'publico' ? 'Público (Pais)' : 'Interno Animadores'}`)
        ),
        sectionPill(a.section)
      )
    )
  );

  // Pedagogical alerts
  const alertUl = document.getElementById('overview-alerts');
  const items = [];
  riskNights.forEach(s => {
    items.push(
      h('li', { className: 'rounded-xl bg-alcateia-tint border border-alcateia p-3 text-xs text-ink' },
        h('strong', { className: 'text-alcateia-ink' }, 'Noites de campo pré-Promessa: '),
        `${s.name} tem ${s.nights} noite(s) acumulada(s). Garantir ida a campo antes da Promessa aumenta em 5× a retenção.`
      )
    );
  });
  scouts.filter(s => !s.consentImg).forEach(s => {
    items.push(
      h('li', { className: 'rounded-xl bg-cla-tint border border-cla/40 p-3 text-xs text-ink' },
        h('strong', { className: 'text-cla-ink' }, 'RGPD Imagem: '),
        `${s.name} não tem autorização de imagem — excluir de fotografias públicas.`
      )
    );
  });
  if (!items.length) {
    items.push(
      h('li', { className: 'rounded-xl bg-cne-green-soft p-3 text-xs text-cne-green-dark' },
        'Sem alertas pendentes nesta secção. Bom trabalho de equipa!'
      )
    );
  }
  alertUl.replaceChildren(...items);
}

function renderCalendar() {
  const tbody = document.getElementById('calendar-tbody');
  const acts = visibleActivities();
  tbody.replaceChildren(
    ...acts.map(a =>
      h('tr', { className: 'hover:bg-canvas' },
        h('th', { scope: 'row', className: 'px-4 py-3 font-mono text-xs font-bold text-cne-green-dark whitespace-nowrap' }, a.date),
        h('td', { 'data-label': 'Atividade', className: 'px-4 py-3 font-semibold text-ink' }, a.title),
        h('td', { 'data-label': 'Secção', className: 'px-4 py-3' }, sectionPill(a.section)),
        h('td', { 'data-label': 'Noites', className: 'px-4 py-3 tabular-nums text-[var(--ink-secondary)]' }, String(a.nights)),
        h('td', { 'data-label': 'Visibilidade', className: 'px-4 py-3' },
          a.vis === 'publico'
            ? h('span', { className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-cne-green-soft text-cne-green-dark' }, 'Público · Google Cal')
            : h('span', { className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold bg-surface-subtle text-[var(--ink-secondary)]' }, 'Interno Animadores')
        ),
        h('td', { 'data-label': 'Ação', className: 'px-4 py-3 text-right' },
          h('button', {
            type: 'button',
            dataset: { openAtt: a.id },
            className: 'open-att-btn btn-press px-3 py-1.5 min-h-[36px] rounded-lg border border-[var(--border-strong)] bg-white hover:bg-cne-green-soft text-xs font-bold text-cne-green-dark cursor-pointer',
            onClick: () => {
              state.selectedActivityId = a.id;
              switchView('presencas');
            }
          }, 'Presenças')
        )
      )
    )
  );
}

function renderAttendance(scouts) {
  const acts = visibleActivities();
  const select = document.getElementById('attendance-activity');
  if (!acts.some(a => a.id === state.selectedActivityId) && acts.length) {
    state.selectedActivityId = acts[0].id;
  }
  select.replaceChildren(
    ...acts.map(a => h('option', { value: a.id }, `${a.date} · ${a.title}`))
  );
  select.value = state.selectedActivityId;

  const currentAct = acts.find(a => a.id === state.selectedActivityId) || acts[0];
  const targetScouts = currentAct && currentAct.section !== 'todas'
    ? scouts.filter(s => s.section === currentAct.section)
    : scouts;

  if (!state.attendance[currentAct.id]) state.attendance[currentAct.id] = {};
  const record = state.attendance[currentAct.id];

  const counts = { Presente: 0, Justificada: 0, Falta: 0, Atraso: 0 };
  targetScouts.forEach(s => {
    const st = record[s.id] || 'Presente';
    record[s.id] = st;
    counts[st] = (counts[st] || 0) + 1;
  });

  document.getElementById('attendance-summary').replaceChildren(
    h('div', { className: 'flex flex-wrap items-center gap-3' },
      h('span', { className: 'font-bold text-ink' }, currentAct.title),
      h('span', { className: 'text-xs px-2 py-0.5 rounded bg-cne-green-soft text-cne-green-dark font-bold' }, `${currentAct.nights} noite(s) de campo`)
    ),
    h('div', { className: 'flex flex-wrap items-center gap-3 text-xs font-bold tabular-nums' },
      h('span', { className: 'text-cne-green-dark' }, `✓ Presentes: ${counts.Presente}`),
      h('span', { className: 'text-comunidade' }, `◔ Atrasos: ${counts.Atraso}`),
      h('span', { className: 'text-alcateia-ink' }, `○ Justificadas: ${counts.Justificada}`),
      h('span', { className: 'text-cla-ink' }, `✕ Faltas: ${counts.Falta}`)
    )
  );

  const statuses = [
    { val: 'Presente', icon: '✓', activeClass: 'bg-cne-green-dark text-white border-cne-green-dark' },
    { val: 'Atraso', icon: '◔', activeClass: 'bg-comunidade text-white border-comunidade' },
    { val: 'Justificada', icon: '○', activeClass: 'bg-alcateia-tint text-alcateia-ink border-alcateia' },
    { val: 'Falta', icon: '✕', activeClass: 'bg-cne-red-cross text-white border-cne-red-cross' }
  ];

  const tbody = document.getElementById('attendance-tbody');
  tbody.replaceChildren(
    ...targetScouts.map(s => {
      const cur = record[s.id];
      const lowNights = !s.promessa && s.nights < 4;
      return h('tr', {},
        h('th', { scope: 'row', className: 'px-4 py-3 font-bold text-ink' },
          s.name,
          h('span', { className: 'block text-xs font-normal text-[var(--ink-muted)] font-mono' }, s.id)
        ),
        h('td', { 'data-label': 'Secção', className: 'px-4 py-3' },
          sectionPill(s.section),
          h('span', { className: 'block text-xs text-[var(--ink-muted)] mt-0.5' }, s.unit)
        ),
        h('td', { 'data-label': 'Noites', className: `px-4 py-3 tabular-nums font-bold ${lowNights ? 'text-alcateia-ink' : 'text-ink'}` },
          String(s.nights),
          lowNights ? h('span', { className: 'block text-xs font-semibold' }, 'Pré-Promessa') : null
        ),
        h('td', { 'data-label': 'Estado', className: 'px-4 py-3' },
          h('div', { className: 'inline-flex flex-wrap gap-1.5', role: 'group', 'aria-label': `Presença de ${s.name}` },
            ...statuses.map(st => {
              const active = cur === st.val;
              return h('button', {
                type: 'button',
                dataset: { attScout: s.id, attVal: st.val },
                'aria-pressed': String(active),
                className: `att-mark-btn btn-press px-2.5 py-1.5 min-h-[36px] rounded-lg border text-xs font-bold cursor-pointer ${active ? st.activeClass : 'bg-white text-[var(--ink-secondary)] border-[var(--border-strong)] hover:bg-mist'}`,
                onClick: () => {
                  const prev = state.attendance[currentAct.id][s.id];
                  if (prev === st.val) return;
                  state.attendance[currentAct.id][s.id] = st.val;
                  if (currentAct.nights > 0) {
                    const wasIn = (prev === 'Presente' || prev === 'Atraso');
                    const nowIn = (st.val === 'Presente' || st.val === 'Atraso');
                    if (!wasIn && nowIn) s.nights += currentAct.nights;
                    if (wasIn && !nowIn) s.nights = Math.max(0, s.nights - currentAct.nights);
                  }
                  logAudit('PRESENCA_ATUALIZADA', s.section, `${s.id} (${currentAct.title}) → ${st.val}`);
                  showToast(`Presença de ${s.name} guardada: ${st.val}`);
                  renderAll();
                }
              },
                h('span', { 'aria-hidden': 'true' }, st.icon),
                ` ${st.val}`
              );
            })
          )
        )
      );
    })
  );
}

function renderProgress(scouts) {
  const list = document.getElementById('progress-scout-list');
  list.replaceChildren(
    ...scouts.map(s => {
      const active = s.id === state.selectedScoutId;
      const sec = SECTIONS[s.section];
      const done = s.trilhos.filter(t => t.status === 'Validado').length;
      return h('button', {
        type: 'button',
        dataset: { pickScout: s.id },
        'aria-pressed': String(active),
        className: `pick-scout-btn w-full text-left px-3 py-2.5 min-h-[48px] rounded-xl border cursor-pointer transition-colors ${active ? 'bg-cne-green-soft border-cne-green-dark' : 'bg-white border-transparent hover:bg-mist'}`,
        onClick: () => {
          state.selectedScoutId = s.id;
          renderProgress(scouts);
        }
      },
        h('div', { className: 'flex items-center justify-between gap-2' },
          h('span', { className: 'font-bold text-sm text-ink' }, s.name),
          h('span', { className: 'text-xs font-bold tabular-nums text-cne-green-dark' }, `${done}/${s.trilhos.length}`)
        ),
        h('div', { className: 'flex items-center justify-between gap-2 mt-1' },
          h('span', { className: 'text-xs font-semibold', style: { color: sec.ink } }, `${sec.short} · ${sec.stages[s.stageIdx]}`),
          h('span', { className: 'text-xs text-[var(--ink-muted)]' }, s.unit)
        )
      );
    })
  );

  const scout = scouts.find(s => s.id === state.selectedScoutId) || scouts[0];
  if (!scout) return;
  const sec = SECTIONS[scout.section];
  const validated = scout.trilhos.filter(t => t.status === 'Validado').length;
  const pct = Math.round((validated / scout.trilhos.length) * 100);

  const detail = document.getElementById('progress-detail');
  detail.replaceChildren(
    h('div', { className: 'flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-soft)]' },
      h('div', {},
        h('div', { className: 'flex flex-wrap items-center gap-2' },
          sectionPill(scout.section),
          h('span', { className: 'text-xs font-semibold text-[var(--ink-muted)]' }, scout.unit),
          h('span', { className: `text-xs font-semibold ${scout.promessa ? 'text-cne-green-dark' : 'text-alcateia-ink'}` }, `· ${scout.promessa ? 'Com Promessa' : 'Pré-Promessa'}`)
        ),
        h('h3', { className: 'font-brand font-extrabold text-xl text-ink m-0 mt-1.5' }, scout.name)
      ),
      h('div', { className: 'text-right' },
        h('p', { className: 'text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] m-0' }, 'Trilhos validados'),
        h('p', { className: 'font-brand font-extrabold text-2xl text-cne-green-dark m-0 tabular-nums' }, `${validated}/${scout.trilhos.length} (${pct}%)`)
      )
    ),
    h('div', {},
      h('p', { className: 'text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] m-0 mb-2' }, `Etapa de Progresso (${sec.short}) · Conselho de Guias`),
      h('ol', { className: 'list-none m-0 p-0 flex flex-wrap gap-2' },
        ...sec.stages.map((st, i) =>
          h('li', {
            className: `px-3 py-1.5 rounded-lg text-xs font-bold border ${i === scout.stageIdx ? 'bg-cne-green-dark text-white border-cne-green-dark' : (i < scout.stageIdx ? 'bg-cne-green-soft text-cne-green-dark border-cne-green/40' : 'bg-mist text-[var(--ink-muted)] border-transparent')}`
          }, `${i < scout.stageIdx ? '✓ ' : ''}${st}`)
        )
      )
    ),
    h('div', {},
      h('div', { className: 'flex flex-wrap items-center justify-between gap-2 mb-1' },
        h('p', { className: 'text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] m-0' }, '6 Áreas de Desenvolvimento (FACEIS) · Clica para alterar estado'),
        h('span', { className: 'text-xs text-[var(--ink-muted)]' }, 'Por iniciar → Negociado → Validado')
      ),
      h('p', { className: 'text-xs text-[var(--ink-secondary)] m-0 mb-2.5' }, 'Validação em Bando/Patrulha/Equipa/Tribo e etapa em Conselho de Guias.'),
      h('div', { className: 'space-y-2' },
        ...scout.trilhos.map((t, idx) => {
          const badgeCls = t.status === 'Validado'
            ? 'bg-cne-green-dark text-white border-cne-green-dark'
            : t.status === 'Negociado'
              ? 'bg-alcateia-tint text-alcateia-ink border-alcateia'
              : 'bg-mist text-[var(--ink-secondary)] border-[var(--border-strong)]';
          const prefix = t.status === 'Validado' ? '✓ ' : (t.status === 'Negociado' ? '◐ ' : '○ ');
          return h('div', { className: 'rounded-xl border border-[var(--border-soft)] p-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 bg-paper-soft' },
            h('div', { className: 'min-w-0' },
              h('span', { className: 'inline-block text-xs font-extrabold uppercase tracking-wider text-cne-green-dark' }, t.area),
              h('p', { className: 'text-sm font-medium text-ink m-0 mt-0.5' }, t.title)
            ),
            h('button', {
              type: 'button',
              dataset: { trilhoIdx: String(idx) },
              className: `toggle-trilho btn-press shrink-0 px-3 py-1.5 min-h-[36px] rounded-lg border text-xs font-bold cursor-pointer ${badgeCls}`,
              onClick: () => {
                const next = TRILHO_FLOW[(TRILHO_FLOW.indexOf(t.status) + 1) % TRILHO_FLOW.length];
                t.status = next;
                logAudit('PROGRESSO_TRILHO', scout.section, `${scout.id} · ${t.area} → ${next}`);
                showToast(`Trilho (${t.area}) atualizado para «${next}»`);
                renderProgress(scouts);
              }
            }, `${prefix}${t.status}`)
          );
        })
      )
    )
  );
}

function renderBadges(scouts) {
  const visIds = new Set(scouts.map(s => s.id));
  const list = state.badges.filter(b => visIds.has(b.scoutId) && (state.badgeFilter === 'todos' || b.status === state.badgeFilter));
  const tbody = document.getElementById('badges-tbody');
  if (!list.length) {
    tbody.replaceChildren(
      h('tr', {},
        h('td', { colspan: '5', className: 'px-4 py-6 text-center text-sm text-[var(--ink-muted)]' }, 'Sem especialidades neste filtro.')
      )
    );
    return;
  }

  tbody.replaceChildren(
    ...list.map(b => {
      const scout = state.scouts.find(s => s.id === b.scoutId);
      const idx = BADGE_FLOW.indexOf(b.status);
      const canAdvance = idx < BADGE_FLOW.length - 1;
      const stStyle = b.status === 'Insígnia entregue'
        ? 'bg-cne-green-dark text-white'
        : b.status === 'Concluída'
          ? 'bg-cne-green-soft text-cne-green-dark'
          : b.status === 'Em avaliação'
            ? 'bg-alcateia-tint text-alcateia-ink'
            : 'bg-surface-subtle text-[var(--ink-secondary)]';
      return h('tr', {},
        h('th', { scope: 'row', className: 'px-4 py-3 font-bold text-ink' },
          scout.name,
          h('span', { className: 'block mt-0.5' }, sectionPill(scout.section))
        ),
        h('td', { 'data-label': 'Especialidade', className: 'px-4 py-3 font-semibold text-ink' }, b.name),
        h('td', { 'data-label': 'Área CNE', className: 'px-4 py-3 text-[var(--ink-secondary)]' }, b.area),
        h('td', { 'data-label': 'Estado', className: 'px-4 py-3' },
          h('span', { className: `inline-flex px-2.5 py-1 rounded-md text-xs font-bold ${stStyle}` }, b.status)
        ),
        h('td', { 'data-label': 'Avançar', className: 'px-4 py-3 text-right' },
          canAdvance
            ? h('button', {
                type: 'button',
                dataset: { advBadge: b.id },
                className: 'adv-badge-btn btn-press px-3 py-1.5 min-h-[36px] rounded-lg border border-[var(--border-strong)] bg-white hover:bg-cne-green-soft text-xs font-bold text-cne-green-dark cursor-pointer',
                onClick: () => {
                  const next = BADGE_FLOW[BADGE_FLOW.indexOf(b.status) + 1];
                  b.status = next;
                  logAudit('ESPECIALIDADE_ESTADO', scout.section, `${scout.id} · ${b.name} → ${next}`);
                  showToast(`Especialidade «${b.name}» avançada para ${next}`);
                  renderAll();
                }
              }, `→ ${BADGE_FLOW[idx + 1]}`)
            : h('span', { className: 'text-xs font-bold text-cne-green-dark' }, '✓ Concluído')
        )
      );
    })
  );
}

function renderJournal() {
  const role = ROLES[state.role];
  const canReview = Boolean(role.canReviewJournal);
  const pendingCount = state.journalDrafts.filter(d => d.status === 'Por aprovar').length;

  document.getElementById('jornal-role-note').textContent = canReview
    ? `Perfil autorizado (${role.label}): ${pendingCount} rascunho(s) por aprovar. Confirma as 3 regras E:MS antes de publicar no Portal Público.`
    : `Modo de consulta (${role.label}): apenas os animadores da III Secção (Comunidade) e a Direção podem aprovar ou devolver artigos do Jornal dos Pioneiros.`;

  const container = document.getElementById('jornal-queue');
  container.replaceChildren(
    ...state.journalDrafts.map(draft => {
      const statusCls = draft.status === 'Publicado'
        ? 'bg-cne-green-dark text-white'
        : draft.status === 'Devolvido à Equipa'
          ? 'bg-alcateia-tint text-alcateia-ink border border-alcateia'
          : 'bg-comunidade-tint text-comunidade border border-comunidade/30';

      const allChecked = draft.emsChecks.firstNameOnly && draft.emsChecks.imageConsent && draft.emsChecks.noLiveLocation;

      const makeCheck = (key, labelText) =>
        h('label', { className: 'inline-flex items-center gap-2 min-h-[36px] px-2.5 py-1 rounded-lg bg-paper-soft border border-[var(--border-soft)] text-xs text-ink cursor-pointer' },
          h('input', {
            type: 'checkbox',
            checked: draft.emsChecks[key],
            disabled: !canReview || draft.status === 'Publicado',
            className: 'w-4 h-4 accent-cne-green-dark cursor-pointer',
            onChange: e => {
              draft.emsChecks[key] = e.target.checked;
              renderJournal();
            }
          }),
          h('span', {}, labelText)
        );

      const actions = canReview && draft.status !== 'Publicado'
        ? h('div', { className: 'flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-soft)]' },
            h('button', {
              type: 'button',
              dataset: { approveDraft: draft.id },
              className: `btn-press inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${allChecked ? 'bg-cne-green-dark hover:bg-green-deep text-white' : 'bg-surface-subtle text-[var(--ink-muted)] border border-[var(--border-strong)]'}`,
              onClick: () => {
                if (!allChecked) {
                  showToast('Confirma as 3 verificações E:MS antes de publicar no Portal.');
                  return;
                }
                draft.status = 'Publicado';
                logAudit('JORNAL_APROVADO', 'comunidade', `${draft.id} · «${draft.title}» publicado no Portal (E:MS verificado)`);
                showToast(`Artigo «${draft.title}» aprovado e publicado no Portal!`);
                renderAll();
              }
            }, '✓ Aprovar e publicar no Portal'),
            h('button', {
              type: 'button',
              dataset: { returnDraft: draft.id },
              className: 'btn-press inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-xl border border-[var(--border-strong)] bg-white hover:bg-alcateia-tint text-xs font-bold text-alcateia-ink cursor-pointer',
              onClick: () => {
                draft.status = 'Devolvido à Equipa';
                logAudit('JORNAL_DEVOLVIDO', 'comunidade', `${draft.id} · devolvido à Equipa no Google Docs para revisão`);
                showToast(`Rascunho devolvido à Equipa no Google Docs.`);
                renderAll();
              }
            }, 'Devolver à Equipa (Docs)')
          )
        : null;

      return h('article', { className: 'surface-card rounded-2xl bg-white border border-[var(--border-soft)] p-5 shadow-sm space-y-3' },
        h('div', { className: 'flex flex-wrap items-start justify-between gap-2' },
          h('div', { className: 'min-w-0' },
            h('div', { className: 'flex flex-wrap items-center gap-2 text-xs' },
              h('span', { className: `inline-flex items-center px-2.5 py-0.5 rounded-full font-bold ${statusCls}` }, draft.status),
              h('span', { className: 'font-semibold text-comunidade' }, draft.docLabel),
              h('span', { className: 'text-[var(--ink-muted)]' }, `· ${draft.submittedAt}`)
            ),
            h('h3', { className: 'font-brand font-extrabold text-lg text-ink m-0 mt-1.5' }, draft.title),
            h('p', { className: 'text-xs text-[var(--ink-muted)] m-0 mt-0.5' }, `Autoria: ${draft.authors}`)
          )
        ),
        h('p', { className: 'text-sm text-[var(--ink-secondary)] m-0' }, draft.excerpt),
        h('div', { className: 'space-y-1.5' },
          h('p', { className: 'text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] m-0' }, 'Verificação obrigatória E:MS (antes de publicar):'),
          h('div', { className: 'flex flex-wrap gap-2' },
            makeCheck('firstNameOnly', 'Apenas primeiro nome (sem apelidos)'),
            makeCheck('imageConsent', 'Fotos com consentimento de imagem'),
            makeCheck('noLiveLocation', 'Sem localização em tempo real')
          )
        ),
        actions
      );
    })
  );
}

function renderRGPD(scouts) {
  const role = ROLES[state.role];
  document.getElementById('rgpd-role-note').textContent = role.isAdmin
    ? 'Perfil Direção: acesso a exportação de titular (Art. 15.º) e registo global de auditoria.'
    : 'Perfil Secção: consulta restrita aos consentimentos da tua secção. Exportações globais reservadas à Direção.';
  document.getElementById('rgpd-admin-actions').hidden = !role.isAdmin;

  const tbody = document.getElementById('rgpd-tbody');
  tbody.replaceChildren(
    ...scouts.map(s =>
      h('tr', {},
        h('th', { scope: 'row', className: 'px-3.5 py-2.5 font-bold text-ink' }, s.name),
        h('td', { 'data-label': 'Secção', className: 'px-3.5 py-2.5' }, sectionPill(s.section)),
        h('td', { 'data-label': 'Atividades', className: 'px-3.5 py-2.5 text-xs font-bold text-cne-green-dark' }, '✓ Autorizada'),
        h('td', { 'data-label': 'Imagem', className: `px-3.5 py-2.5 text-xs font-bold ${s.consentImg ? 'text-cne-green-dark' : 'text-cla-ink'}` },
          s.consentImg ? '✓ Autorizada (pós-atividade)' : '✕ Não autorizada'
        ),
        h('td', { 'data-label': 'Saúde', className: 'px-3.5 py-2.5 text-xs text-[var(--ink-muted)]' }, 'Apenas no SIIE (Art. 9.º)')
      )
    )
  );
}

function renderAudit() {
  const role = ROLES[state.role];
  const rows = role.scope === 'todas'
    ? state.auditLog
    : state.auditLog.filter(r => r.sec === role.scope || r.sec === 'todas');
  document.getElementById('audit-log-list').replaceChildren(
    ...rows.map(r =>
      h('li', { className: 'py-2 flex flex-wrap items-center justify-between gap-2' },
        h('span', { className: 'text-[var(--ink-muted)]' },
          `${r.ts} · `,
          h('strong', { className: 'text-cne-green-dark' }, r.actor)
        ),
        h('span', { className: 'px-2 py-0.5 rounded bg-mist text-ink font-bold' }, r.action),
        h('span', { className: 'w-full sm:w-auto text-[var(--ink-secondary)]' }, r.target)
      )
    )
  );
}

// === TAB NAVIGATION (WAI-ARIA keyboard + click) ===
const appTabs = Array.from(document.querySelectorAll('[role="tab"]'));
function switchView(viewKey, moveFocus = false) {
  state.activeView = viewKey;
  appTabs.forEach(tab => {
    const active = tab.dataset.view === viewKey;
    tab.setAttribute('aria-selected', String(active));
    tab.setAttribute('tabindex', active ? '0' : '-1');
    const panel = document.getElementById(`panel-${tab.dataset.view}`);
    panel.hidden = !active;
    if (active && moveFocus) tab.focus();
  });
}

appTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
  tab.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); switchView(appTabs[(idx + 1) % appTabs.length].dataset.view, true); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); switchView(appTabs[(idx - 1 + appTabs.length) % appTabs.length].dataset.view, true); }
    if (e.key === 'Home') { e.preventDefault(); switchView(appTabs[0].dataset.view, true); }
    if (e.key === 'End') { e.preventDefault(); switchView(appTabs[appTabs.length - 1].dataset.view, true); }
  });
});

document.querySelectorAll('.goto-btn').forEach(btn => {
  btn.addEventListener('click', () => switchView(btn.dataset.goto));
});

// === CONTROLS & FORMS ===
document.getElementById('role-switcher').addEventListener('change', e => {
  state.role = e.target.value;
  const role = ROLES[state.role];
  showToast(`Perfil de acesso alterado: ${role.label}`);
  renderAll();
});

document.getElementById('section-filter').addEventListener('change', e => {
  state.sectionFilter = e.target.value;
  renderAll();
});

document.getElementById('attendance-activity').addEventListener('change', e => {
  state.selectedActivityId = e.target.value;
  renderAttendance(visibleScouts());
});

document.querySelectorAll('.badge-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    state.badgeFilter = btn.dataset.bfilter;
    document.querySelectorAll('.badge-filter').forEach(b => {
      const active = b === btn;
      b.setAttribute('aria-pressed', String(active));
      b.className = active
        ? 'badge-filter px-3 py-1.5 min-h-[36px] rounded-full text-xs font-bold bg-cne-green-dark text-white border border-transparent cursor-pointer'
        : 'badge-filter px-3 py-1.5 min-h-[36px] rounded-full text-xs font-semibold bg-white text-[var(--ink-secondary)] border border-[var(--border-strong)] cursor-pointer';
    });
    renderBadges(visibleScouts());
  });
});

// Activity Modal
const actDlg = document.getElementById('activity-dialog');
function openActivityDialog() {
  const role = ROLES[state.role];
  const secSel = document.getElementById('act-sec');
  if (role.scope === 'todas') {
    secSel.replaceChildren(
      h('option', { value: 'todas' }, 'Agrupamento (todas)'),
      h('option', { value: 'alcateia' }, 'I · Alcateia'),
      h('option', { value: 'expedicao' }, 'II · Expedição'),
      h('option', { value: 'comunidade' }, 'III · Comunidade'),
      h('option', { value: 'cla' }, 'IV · Clã')
    );
  } else {
    secSel.replaceChildren(
      h('option', { value: role.scope }, SECTIONS[role.scope].label)
    );
  }
  actDlg.showModal();
}
document.getElementById('quick-new-activity').addEventListener('click', openActivityDialog);
document.getElementById('open-activity-modal').addEventListener('click', openActivityDialog);
document.getElementById('close-act-dlg').addEventListener('click', () => actDlg.close());
document.getElementById('cancel-act-dlg').addEventListener('click', () => actDlg.close());

document.getElementById('activity-form').addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('act-title').value.trim();
  const section = document.getElementById('act-sec').value;
  const date = document.getElementById('act-date').value;
  const nights = Number(document.getElementById('act-nights').value);
  const vis = document.getElementById('act-vis').value;
  if (!title) return;
  const id = 'act-' + Date.now();
  state.activities.unshift({ id, date, title, section, nights, vis });
  logAudit('ATIVIDADE_CRIADA', section, `${title} (${vis === 'publico' ? 'sincronizada Google Calendar público' : 'interna'})`);
  document.getElementById('activity-form').reset();
  actDlg.close();
  showToast(`Atividade «${title}» guardada e sincronizada`);
  renderAll();
  switchView('calendario');
});

// Badge Modal
const badgeDlg = document.getElementById('badge-dialog');
document.getElementById('open-badge-modal').addEventListener('click', () => {
  const scouts = visibleScouts();
  document.getElementById('b-scout').replaceChildren(
    ...scouts.map(s => h('option', { value: s.id }, `${s.name} · ${SECTIONS[s.section].short}`))
  );
  badgeDlg.showModal();
});
document.getElementById('close-badge-dlg').addEventListener('click', () => badgeDlg.close());
document.getElementById('cancel-badge-dlg').addEventListener('click', () => badgeDlg.close());
document.getElementById('badge-form').addEventListener('submit', e => {
  e.preventDefault();
  const scoutId = document.getElementById('b-scout').value;
  const name = document.getElementById('b-name').value.trim();
  const area = document.getElementById('b-area').value;
  if (!name) return;
  const scout = state.scouts.find(s => s.id === scoutId);
  state.badges.unshift({ id: 'b-' + Date.now(), scoutId, name, area, status: 'Em preparação' });
  logAudit('ESPECIALIDADE_REGISTADA', scout.section, `${scout.id} · ${name} (${area})`);
  document.getElementById('badge-form').reset();
  badgeDlg.close();
  showToast(`Especialidade «${name}» registada para ${scout.name}`);
  renderAll();
});

// RGPD Dialogs
const infoDlg = document.getElementById('info-dialog');
document.getElementById('btn-export-rgpd').addEventListener('click', () => {
  document.getElementById('info-dlg-title').textContent = 'Simulação · Direito de Acesso / Portabilidade (Art. 15.º e 20.º)';
  const sample = state.scouts[0];
  const exportPayload = {
    id: sample.id,
    nome: sample.name,
    seccao: sample.section,
    noites_campo: sample.nights,
    autorizacao_atividades: sample.consentAct,
    autorizacao_imagem: sample.consentImg,
    dados_saude: 'Não recolhidos nesta plataforma (ver SIIE)'
  };
  document.getElementById('info-dlg-body').replaceChildren(
    h('p', { className: 'm-0' }, 'A Direção pode gerar em 1 clique um ficheiro JSON/CSV com todos os dados guardados sobre um elemento (sempre sem dados clínicos, que vivem no SIIE), garantindo resposta muito abaixo do prazo legal de 1 mês:'),
    h('pre', { className: 'bg-mist border border-[var(--border-soft)] rounded-xl p-3 text-xs overflow-x-auto m-0' }, JSON.stringify(exportPayload, null, 2))
  );
  logAudit('RGPD_SIMULACAO_EXPORT', 'todas', `Pré-visualização de portabilidade (${sample.id})`);
  infoDlg.showModal();
});

document.getElementById('btn-incident-rgpd').addEventListener('click', () => {
  document.getElementById('info-dlg-title').textContent = 'Protocolo de Incidente de Dados · Prazo 72 horas (Art. 33.º)';
  document.getElementById('info-dlg-body').replaceChildren(
    h('ol', { className: 'm-0 pl-5 space-y-1.5' },
      h('li', {}, h('strong', {}, 'Não ocultar nem apagar provas:'), ' preservar o Registo de Auditoria e identificar exatamente o quê, quando e quem foi afetado.'),
      h('li', {}, h('strong', {}, 'Revogar acesso afetado imediatamente'), ' na tabela de utilizadores autorizados.'),
      h('li', {}, h('strong', {}, 'Comunicar ao Encarregado de Proteção de Dados do CNE'), ' em ', h('code', {}, 'epd@escutismo.pt'), ' e à estrutura superior sem demora injustificada (prazo máximo legal: 72 horas).')
    )
  );
  infoDlg.showModal();
});

// Light dismiss fallback for browsers without closedby="any"
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dlg) => {
    const r = dlg.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  document.querySelectorAll('dialog[closedby="any"]').forEach(dlg => {
    let downOut = false;
    dlg.addEventListener('pointerdown', e => { downOut = outside(e, dlg); });
    dlg.addEventListener('pointerup', e => { if (downOut && outside(e, dlg)) dlg.close(); });
  });
}

renderAll();
