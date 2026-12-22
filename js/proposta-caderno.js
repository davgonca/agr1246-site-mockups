const SECTIONS = {
  alcateia: {
    badge: 'I Secção · 6–10 anos',
    badgeBg: AGR1246.SECTIONS.alcateia.cor.bg,
    badgeInk: AGR1246.SECTIONS.alcateia.cor.ink,
    badgeBorder: AGR1246.SECTIONS.alcateia.cor.border,
    motto: 'Divisa: «Da Melhor Vontade»',
    title: 'Alcateia — Lobitos',
    desc: 'Inspirada no Livro da Selva, a Alcateia acolhe os mais novos em Bandos. Através do jogo, da descoberta na natureza e da entreajuda, cada Lobito aprende a dar o seu melhor com alegria e autonomia.',
    org: 'Bandos · Covil',
    time: 'Sábados, 15h00–17h30',
    email: AGR1246.SECTIONS.alcateia.email,
    stages: AGR1246.SECTIONS.alcateia.etapas.map((e, i) => `${i + 1}. ${e}`)
  },
  expedicao: {
    badge: 'II Secção · 10–14 anos',
    badgeBg: AGR1246.SECTIONS.expedicao.cor.bg,
    badgeInk: AGR1246.SECTIONS.expedicao.cor.ink,
    badgeBorder: AGR1246.SECTIONS.expedicao.cor.border,
    motto: 'Divisa: «Sempre Alerta»',
    title: 'Expedição — Exploradores',
    desc: 'Organizados em Patrulhas com o imaginário das Grandes Viagens, os Exploradores assumem cargos reais na equipa, montam o seu próprio campo e desenvolvem técnica escutista, orientação e espírito de aventura.',
    org: 'Patrulhas · Base',
    time: 'Sábados, 15h00–18h00',
    email: AGR1246.SECTIONS.expedicao.email,
    stages: AGR1246.SECTIONS.expedicao.etapas.map((e, i) => `${i + 1}. ${e}`)
  },
  comunidade: {
    badge: 'III Secção · 14–18 anos',
    badgeBg: AGR1246.SECTIONS.comunidade.cor.bg,
    badgeInk: AGR1246.SECTIONS.comunidade.cor.ink,
    badgeBorder: AGR1246.SECTIONS.comunidade.cor.border,
    motto: 'Divisa: «Sempre Alerta» · Redação do Jornal',
    title: 'Comunidade — Pioneiros',
    desc: 'Em Equipas, os Pioneiros sonham e executam Empreendimentos de impacto comunitário — incluindo o Jornal «A Bússola do 1246», onde escrevem sobre a vida do Agrupamento com revisão E:MS dos animadores.',
    org: 'Equipas · Abrigo',
    time: 'Sábados, 15h00–18h00',
    email: AGR1246.SECTIONS.comunidade.email,
    stages: AGR1246.SECTIONS.comunidade.etapas.map((e, i) => `${i + 1}. ${e}`)
  },
  cla: {
    badge: 'IV Secção · 18–22 anos',
    badgeBg: AGR1246.SECTIONS.cla.cor.bg,
    badgeInk: AGR1246.SECTIONS.cla.cor.ink,
    badgeBorder: AGR1246.SECTIONS.cla.cor.border,
    motto: 'Divisa: «Servir»',
    title: 'Clã — Caminheiros',
    desc: 'Os jovens adultos do 1246 vivem em Tribos centradas no serviço à comunidade local e no projeto de vida pessoal, culminando na Partida enquanto cidadãos ativos e solidários.',
    org: 'Tribos · Clã',
    time: 'Sábados, 15h30–18h30',
    email: AGR1246.SECTIONS.cla.email,
    stages: AGR1246.SECTIONS.cla.etapas.map((e, i) => `${i + 1}. ${e}`)
  }
};

const EVENTS = [
  { id: 'acagru', sec: 'todas', secLabel: 'Todas as Secções', date: '6–9 fev 2027', start: '20270206', end: '20270210', title: 'Acagru 2027 · Acampamento de Agrupamento', note: '3 noites · Local comunicado só às famílias (E:MS) · Confirmar ficha no SIIE até 25 jan.' },
  { id: 'cacada', sec: 'alcateia', secLabel: 'I · Alcateia', date: '20 fev 2027', start: '20270220', end: '20270221', title: 'Caçada de Inverno', note: 'Atividade de dia (09h30–17h00) · Local comunicado só às famílias (E:MS).' },
  { id: 'raid', sec: 'expedicao', secLabel: 'II · Expedição', date: '6–7 mar 2027', start: '20270306', end: '20270308', title: 'Raide de Patrulhas', note: '1 noite de campo · Local comunicado só às famílias (E:MS).' },
  { id: 'jornal', sec: 'comunidade', secLabel: 'III · Comunidade', date: '13 mar 2027', start: '20270313', end: '20270314', title: 'Conselho de Redação · Jornal Edição #05', note: 'Sábado 15h00 · Local comunicado só às famílias (E:MS).' },
  { id: 'servico', sec: 'cla', secLabel: 'IV · Clã', date: '20 mar 2027', start: '20270320', end: '20270321', title: 'Caminhada e Serviço Comunitário', note: 'Apoio a instituição parceira · Local comunicado só aos elementos (E:MS).' },
  { id: 'arraial', sec: 'todas', secLabel: 'Famílias e Freguesia', date: '26–29 mai 2027', start: '20270526', end: '20270530', title: 'Arraial 1246 · Encontro Comunitário', note: '4 noites abertas às famílias · Informações divulgadas pela Direção.' }
];

const STORIES = {
  jornal_abrigo: {
    meta: 'Jornal da Comunidade · Edição #04 · Por Sofia e Miguel (Equipa Atlântico)',
    title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
    paragraphs: [
      'Durante duas tardes de trabalho em equipa, desenhámos a planta do Abrigo, lixámos pranchas de madeira recuperada e criámos zonas separadas para o material de campo e para a mesa de redação do Jornal.',
      'Artigo redigido pelos Pioneiros em Google Docs partilhado e validado pela Equipa de Animação conforme as regras E:MS (apenas primeiro nome, zero dados pessoais sensíveis).'
    ]
  },
  jornal_praia: {
    meta: 'Jornal da Comunidade · Edição #04 · Por Mariana e Duarte (Equipa Farol)',
    title: 'Limpeza da Praia de São Pedro: 14 sacos recolhidos',
    paragraphs: [
      'Recolhemos microplásticos, beatas e cabos de pesca ao longo da costa de São Pedro do Estoril, separando os resíduos para pesagem e registo ambiental da Comunidade.',
      'Três gestos que desafiamos cada família a adotar: levar cantil reutilizável, recolher três resíduos por passeio à praia e reduzir embalagens descartáveis nos lanches de sábado.'
    ]
  },
  kandersteg: {
    meta: 'Vida em Campo · Setembro 2026',
    title: '58 do 1246 em Kandersteg (Suíça)',
    paragraphs: [
      'Depois de vários anos de preparação e angariação comunitária, 58 elementos do Agrupamento 1246 rumaram ao Centro Escutista Internacional de Kandersteg, nos Alpes Suíços.',
      'As fotografias publicadas neste portal seguem estritamente as normas E:MS (publicação pós-atividade, autorização de imagem e preservação da identidade de menores).'
    ]
  },
  arraial: {
    meta: 'Famílias e Freguesia · 26 a 29 de maio de 2027',
    title: 'Arraial 1246 em São Pedro e São João do Estoril',
    paragraphs: [
      'Quatro noites de encontro abertas à freguesia, com jantares comunitários, música e bancas preparadas por famílias, antigos escuteiros e animadores.',
      'Toda a receita reverte integralmente para bolsas de acampamento e renovação do material de campo das 4 secções.'
    ]
  },
  sede: {
    meta: 'Orçamento Participativo de Cascais · OP19',
    title: 'Nova Sede no Parque Urbano da Quinta da Carreira',
    paragraphs: [
      'O projeto vencedor do OP19 Cascais prevê um espaço seguro, acessível e sustentável para acolher quase 100 elementos e as respetivas famílias nas próximas décadas.',
      'Todas as atualizações oficiais de obra e calendário de transição são partilhadas diretamente com os encarregados de educação nesta página.'
    ]
  },
  acagru: {
    meta: 'Guia Prático · 6 a 9 de fevereiro de 2027',
    title: 'Acagru 2027: lista essencial da mochila',
    paragraphs: [
      'Essenciais: uniforme completo e lenço do 1246, saco-cama adequado a noites frias, colchonete, impermeável, lanterna frontal com pilhas extra, cantil reutilizável, prato/caneca/talheres em saco de pano e muda de roupa quente identificada.',
      'Obrigatório até 25 de janeiro: confirmar que a ficha de saúde, alergias e autorizações estão atualizadas no mySIIE/SIIE (nunca enviar dados clínicos por email).'
    ]
  }
};

// Construção segura do diálogo com nós DOM nativos
const dialog = document.getElementById('info-dialog');
const dlgMeta = document.getElementById('dlg-meta');
const dlgTitle = document.getElementById('dlg-title');
const dlgBody = document.getElementById('dlg-body');
const dlgFooter = document.getElementById('dlg-footer');

function openModal({ meta, title, paragraphs, actionHref, actionLabel }) {
  dlgMeta.textContent = meta;
  dlgTitle.textContent = title;
  dlgBody.replaceChildren();
  paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'm-0';
    p.textContent = text;
    dlgBody.appendChild(p);
  });
  dlgFooter.replaceChildren();
  const closeForm = document.createElement('form');
  closeForm.method = 'dialog';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'submit';
  closeBtn.className = 'btn-press px-4 py-2 min-h-[42px] rounded-xl border border-[var(--border-strong)] bg-white text-ink font-semibold text-sm cursor-pointer';
  closeBtn.textContent = 'Fechar';
  closeForm.appendChild(closeBtn);
  dlgFooter.appendChild(closeForm);

  if (actionHref && actionLabel) {
    const link = document.createElement('a');
    link.href = actionHref;
    link.className = 'btn-press inline-flex items-center px-4 py-2 min-h-[42px] rounded-xl bg-cne-green-dark hover:bg-green-deeper text-white font-bold text-sm no-underline';
    link.textContent = actionLabel;
    dlgFooter.appendChild(link);
  }
  dialog.showModal();
}

// Renderizar secção selecionada
const secBadge = document.getElementById('sec-badge');
const secMotto = document.getElementById('sec-motto');
const secTitle = document.getElementById('sec-title');
const secDesc = document.getElementById('sec-desc');
const secOrg = document.getElementById('sec-org');
const secTime = document.getElementById('sec-time');
const secEmail = document.getElementById('sec-email');
const secStages = document.getElementById('sec-stages');
const panelSec = document.getElementById('panel-seccao');
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function renderSection(key) {
  const s = SECTIONS[key];
  if (!s) return;
  tabs.forEach((t) => {
    const active = t.dataset.sec === key;
    t.setAttribute('aria-selected', String(active));
    t.setAttribute('tabindex', active ? '0' : '-1');
    if (active) panelSec.setAttribute('aria-labelledby', t.id);
  });
  secBadge.textContent = s.badge;
  secBadge.style.backgroundColor = s.badgeBg;
  secBadge.style.color = s.badgeInk;
  secBadge.style.borderColor = s.badgeBorder;
  secMotto.textContent = s.motto;
  secTitle.textContent = s.title;
  secDesc.textContent = s.desc;
  secOrg.textContent = s.org;
  secTime.textContent = s.time;
  secEmail.textContent = s.email;

  secStages.replaceChildren();
  s.stages.forEach((stage) => {
    const li = document.createElement('li');
    li.className = 'rounded-xl px-3 py-2.5 font-brand font-bold text-xs sm:text-sm border';
    li.style.backgroundColor = s.badgeBg;
    li.style.color = s.badgeInk;
    li.style.borderColor = s.badgeBorder;
    li.textContent = stage;
    secStages.appendChild(li);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => renderSection(tab.dataset.sec));
  tab.addEventListener('keydown', (e) => {
    const idx = tabs.indexOf(tab);
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = tabs.length - 1;
    if (next >= 0) {
      e.preventDefault();
      tabs[next].focus();
      renderSection(tabs[next].dataset.sec);
    }
  });
});
renderSection('alcateia');

// Agenda pública filtrável + exportação .ics
const calList = document.getElementById('cal-list');
const calLive = document.getElementById('cal-live');
const calFilters = Array.from(document.querySelectorAll('.cal-filter'));

function renderCalendar(filter) {
  const items = filter === 'todas' ? EVENTS : EVENTS.filter((ev) => ev.sec === 'todas' || ev.sec === filter);
  calList.replaceChildren();
  items.forEach((ev) => {
    const li = document.createElement('li');
    li.className = 'rounded-2xl bg-paper border border-[var(--border-paper)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3';

    const left = document.createElement('div');
    left.className = 'space-y-1';

    const meta = document.createElement('div');
    meta.className = 'flex flex-wrap items-center gap-2 text-xs';
    const dt = document.createElement('span');
    dt.className = 'font-brand font-extrabold uppercase tracking-wider text-cne-green-dark';
    dt.textContent = ev.date;
    const tag = document.createElement('span');
    tag.className = 'px-2 py-0.5 rounded-full bg-white border border-[var(--border-paper)] font-semibold text-[var(--ink-secondary)]';
    tag.textContent = ev.secLabel;
    meta.append(dt, tag);

    const h3 = document.createElement('h3');
    h3.className = 'font-brand font-bold text-base text-ink m-0';
    h3.textContent = ev.title;

    const note = document.createElement('p');
    note.className = 'text-sm text-[var(--ink-secondary)] m-0';
    note.textContent = ev.note;

    left.append(meta, h3, note);
    li.appendChild(left);
    calList.appendChild(li);
  });
  calLive.textContent = items.length + ' atividades apresentadas na agenda.';
}

calFilters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.cal;
    calFilters.forEach((b) => {
      const active = b === btn;
      b.setAttribute('aria-pressed', String(active));
      b.classList.toggle('bg-cne-green-dark', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('border-cne-green-dark', active);
      b.classList.toggle('bg-paper', !active);
      b.classList.toggle('text-ink', !active);
    });
    renderCalendar(f);
  });
});
renderCalendar('todas');

document.getElementById('download-ics').addEventListener('click', () => {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Agr 1246 CNE//Agenda Publica//PT',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Agrupamento 1246 CNE — Agenda Pública'
  ];
  EVENTS.forEach((ev) => {
    lines.push('BEGIN:VEVENT');
    lines.push('UID:' + ev.id + '@agr1246.escutismo.pt');
    lines.push('DTSTART;VALUE=DATE:' + ev.start);
    lines.push('DTEND;VALUE=DATE:' + ev.end);
    lines.push('SUMMARY:' + ev.title);
    lines.push('DESCRIPTION:' + ev.note);
    lines.push('END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'agenda-agr1246-cne.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// Histórias, Admin, RGPD, Acessibilidade, Redes Sociais
document.querySelectorAll('.open-story').forEach((btn) => {
  btn.addEventListener('click', () => {
    const st = STORIES[btn.dataset.story];
    if (st) openModal(st);
  });
});

function openAdminModal() {
  openModal({
    meta: 'Acesso Reservado · Google Workspace escutismo.pt',
    title: 'Área de Gestão de Animadores',
    paragraphs: [
      'Por segurança OWASP (proteção anti-clickjacking), a Área Reservada abre num separador dedicado em Google Apps Script, nunca dentro de um iframe público.',
      'Conselheiros (dirigentes, candidatos a dirigentes e caminheiros) entram com código de uso único enviado para o email registado no SIIE; a Direção gere a plataforma em escutismo.pt.'
    ],
    actionHref: './area-gestao.html',
    actionLabel: 'Abrir Protótipo da Área de Gestão →'
  });
}
document.getElementById('open-admin-info').addEventListener('click', openAdminModal);
document.getElementById('open-admin-mobile').addEventListener('click', openAdminModal);

document.getElementById('open-rgpd-footer').addEventListener('click', () => openModal({
  meta: 'Regulamento (UE) 2016/679 · Lei n.º 58/2019',
  title: 'Política de Privacidade e RGPD',
  paragraphs: [
    'Zero cookies de marketing ou rastreamento no Portal Público. Todos os dados clínicos (alergias, medicação) vivem exclusivamente no SIIE do CNE (Art. 9.º).',
    'Fotografias são publicadas apenas após as atividades, com autorização autónoma de imagem e sem identificação completa de menores. Encarregado de Proteção de Dados do CNE: epd@escutismo.pt.'
  ]
}));

document.getElementById('open-a11y-footer').addEventListener('click', () => openModal({
  meta: 'WCAG 2.1 AA / AAA · Leitura Confortável',
  title: 'Declaração de Acessibilidade',
  paragraphs: [
    'Proposta desenhada com foco máximo em legibilidade: corpo 16px–18px com entrelinha 1.65, medida confortável até 62 caracteres por linha, contraste AAA nos textos principais e separadores identificáveis por forma, texto e cor.',
    'Navegação integral por teclado (incluindo setas nos separadores de idade), diálogos nativos fecháveis com Esc e respeito por prefers-reduced-motion e forced-colors.'
  ]
}));

document.querySelectorAll('.social-link').forEach((btn) => {
  btn.addEventListener('click', () => {
    const net = btn.dataset.social;
    openModal({
      meta: 'Redes Sociais Oficiais · Agrupamento 1246',
      title: net + ' do Agrupamento 1246',
      paragraphs: [
        'Na publicação em escutismo.pt, esta ligação apontará diretamente para o perfil oficial de ' + net + ' do Agrupamento 1246 (com rel="noopener noreferrer").',
        'Neste protótipo de votação mantemos zero pedidos para domínios de redes sociais, preservando zero cookies de terceiros.'
      ]
    });
  });
});

// Menu móvel
const menuBtn = document.getElementById('cad-menu-btn');
const mobileNav = document.getElementById('cad-mobile-nav');
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a, button').forEach((el) => {
  el.addEventListener('click', () => {
    menuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  });
});
