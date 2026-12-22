const SECTIONS = {
  alcateia: {
    pill: 'I Secção · 6 aos 10 anos', pillBg: AGR1246.SECTIONS.alcateia.cor.bg, pillInk: AGR1246.SECTIONS.alcateia.cor.ink,
    lema: '«Da Melhor Vontade»', title: 'Alcateia — Lobitos',
    desc: 'Na Alcateia, o Livro da Selva guia a descoberta em Bandos: brincar ao ar livre, ganhar autonomia no Covil e dar os primeiros passos no serviço aos outros.',
    stages: AGR1246.SECTIONS.alcateia.etapas,
    org: 'Covil · Bandos de 5 a 7 Lobitos', horario: 'Sábados · 15h00 às 17h30', contacto: AGR1246.SECTIONS.alcateia.email
  },
  expedicao: {
    pill: 'II Secção · 10 aos 14 anos', pillBg: AGR1246.SECTIONS.expedicao.cor.bg, pillInk: AGR1246.SECTIONS.expedicao.cor.ink,
    lema: '«Sempre Alerta»', title: 'Expedição — Exploradores',
    desc: 'Na Expedição, cada Patrulha planeia e constrói as suas aventuras na Base e em campo: pioneirismo, orientação, cozinha de campo e espírito de equipa.',
    stages: AGR1246.SECTIONS.expedicao.etapas,
    org: 'Base · Patrulhas de 5 a 7 Exploradores', horario: 'Sábados · 15h00 às 18h00', contacto: AGR1246.SECTIONS.expedicao.email
  },
  comunidade: {
    pill: 'III Secção · 14 aos 18 anos', pillBg: AGR1246.SECTIONS.comunidade.cor.bg, pillInk: AGR1246.SECTIONS.comunidade.cor.ink,
    lema: '«Sempre Alerta»', title: 'Comunidade — Pioneiros',
    desc: 'Na Comunidade, as Equipas transformam ideias em empreendimentos reais a partir do Abrigo — incluindo a redação do Jornal da Comunidade para todo o Estoril.',
    stages: AGR1246.SECTIONS.comunidade.etapas,
    org: 'Abrigo · Equipas de Pioneiros', horario: 'Sábados · 15h00 às 18h00', contacto: AGR1246.SECTIONS.comunidade.email
  },
  cla: {
    pill: 'IV Secção · 18 aos 22 anos', pillBg: AGR1246.SECTIONS.cla.cor.bg, pillInk: AGR1246.SECTIONS.cla.cor.ink,
    lema: '«Servir»', title: 'Clã — Caminheiros',
    desc: 'No Clã, jovens adultos organizam-se em Tribos para viver a cidadania ativa, o serviço exigente à comunidade local e o caminho rumo à Partida.',
    stages: AGR1246.SECTIONS.cla.etapas,
    org: 'Clã · Tribos de Caminheiros', horario: 'Reuniões de Tribo e Clã', contacto: AGR1246.SECTIONS.cla.email
  }
};

const STORIES = {
  jornal_abrigo: {
    meta: 'Jornal dos Pioneiros · III Secção (Comunidade) · Por Sofia e Miguel (Equipa Atlântico)',
    title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
    paragraphs: [
      'Depois de três sábados a desenhar plantas e a medir prateleiras, as Equipas da Comunidade reorganizaram o Abrigo com madeira reutilizada e caixas identificadas por Equipa.',
      'O espaço ficou pronto para preparar empreendimentos e as próximas edições deste jornal online.',
      'Nota editorial (E:MS): redigido em Google Docs, identificado apenas pelo primeiro nome e revisto por um animador da Comunidade.'
    ]
  },
  jornal_praia: {
    meta: 'Jornal dos Pioneiros · III Secção (Comunidade) · Por Mariana e Duarte (Equipa Farol)',
    title: 'Limpeza da Praia de São Pedro: 14 sacos recolhidos',
    paragraphs: [
      'Em duas horas de serviço na Praia de São Pedro do Estoril recolhemos 14 sacos de microplásticos, pontas de cigarro e tampas.',
      'Desafiamos todas as famílias do 1246 a levar cantil reutilizável e saco próprio na próxima ida à praia.',
      'Nota editorial (E:MS): redigido em Google Docs e validado pela Equipa de Animação da Comunidade.'
    ]
  },
  kandersteg: {
    meta: 'Vida em Campo · Setembro 2026',
    title: '58 do 1246 em Kandersteg: o sonho adiado que nos voltou a juntar',
    paragraphs: [
      'Em agosto de 2026, 58 elementos do Agrupamento 1246 chegaram ao Centro Escutista Internacional de Kandersteg, na Suíça.',
      'O Arraial, a Festa das Sopas e o apoio das famílias tornaram possível uma semana inesquecível de montanha e fraternidade mundial.'
    ]
  },
  arraial: {
    meta: 'Famílias e Comunidade · Maio 2027',
    title: 'Arraial 1246 regressa de 26 a 29 de maio de 2027',
    paragraphs: [
      'Aproveitando o feriado de quinta-feira, o Arraial 1246 volta a reunir famílias, antigos escuteiros e toda a freguesia em São Pedro e São João do Estoril.',
      'Todas as receitas revertem para o fundo de atividades e material de campo das quatro secções.'
    ]
  },
  acagru: {
    meta: 'Guia Prático · 6 a 9 de fevereiro 2027',
    title: 'Acagru 2027 — o essencial para preparar a mochila',
    paragraphs: [
      'Pedimos às famílias que confirmem a ficha de saúde atualizada no SIIE antes de 25 de janeiro.',
      'Essencial de inverno: saco-cama quente, colchonete isolante, impermeável, botas usadas, duas mudas quentes em sacos estanques e lanterna frontal.'
    ]
  }
};

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
function selectSection(key, moveFocus = false) {
  const s = SECTIONS[key];
  if (!s) return;
  tabs.forEach(t => {
    const active = t.dataset.sec === key;
    t.setAttribute('aria-selected', String(active));
    t.setAttribute('tabindex', active ? '0' : '-1');
    if (active && moveFocus) t.focus();
  });
  document.getElementById('panel-seccao').setAttribute('aria-labelledby', `tab-${key}`);
  const pill = document.getElementById('sec-pill');
  pill.textContent = s.pill;
  pill.style.background = s.pillBg;
  pill.style.color = s.pillInk;
  document.getElementById('sec-lema').textContent = s.lema;
  document.getElementById('sec-title').textContent = s.title;
  document.getElementById('sec-desc').textContent = s.desc;
  document.getElementById('sec-org').textContent = s.org;
  document.getElementById('sec-horario').textContent = s.horario;
  document.getElementById('sec-contacto').textContent = s.contacto;

  const ol = document.getElementById('sec-stages');
  ol.replaceChildren(...s.stages.map((st, idx) => {
    const li = document.createElement('li');
    li.className = 'px-3 py-1.5 rounded-lg border';
    li.style.background = s.pillBg;
    li.style.color = s.pillInk;
    li.style.borderColor = `color-mix(in srgb, ${s.pillInk} 20%, transparent)`;
    li.textContent = `${idx + 1}. ${st}`;
    return li;
  }));
}

tabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => selectSection(tab.dataset.sec));
  tab.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); selectSection(tabs[(idx + 1) % tabs.length].dataset.sec, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); selectSection(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.sec, true); }
    if (e.key === 'Home') { e.preventDefault(); selectSection(tabs[0].dataset.sec, true); }
    if (e.key === 'End') { e.preventDefault(); selectSection(tabs[tabs.length - 1].dataset.sec, true); }
  });
});
selectSection('alcateia');

// Mobile menu
const menuBtn = document.getElementById('camp-menu-btn');
const mobileNav = document.getElementById('camp-mobile-nav');
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Calendar filters
const calBtns = document.querySelectorAll('.cal-filter');
const calItems = document.querySelectorAll('.cal-item');
calBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.cal;
    calBtns.forEach(b => {
      const active = b === btn;
      b.setAttribute('aria-pressed', String(active));
      b.style.background = active ? 'var(--cne-green-dark)' : 'var(--white)';
      b.style.color = active ? 'var(--white)' : '';
    });
    calItems.forEach(item => {
      item.hidden = target !== 'todas' && item.dataset.calSec !== target && item.dataset.calSec !== 'todas';
    });
  });
});

// Construção segura do diálogo com nós DOM nativos
const dlg = document.getElementById('info-dialog');
function openModal(meta, title, paragraphs, extraAction = null) {
  document.getElementById('dlg-meta').textContent = meta;
  document.getElementById('dlg-title').textContent = title;
  const body = document.getElementById('dlg-body');
  body.replaceChildren(...paragraphs.map(text => {
    const p = document.createElement('p');
    p.className = 'm-0';
    p.textContent = text;
    return p;
  }));
  const footer = document.getElementById('dlg-footer');
  footer.replaceChildren();
  if (extraAction) {
    const a = document.createElement('a');
    a.href = extraAction.href;
    a.className = 'btn-press inline-flex items-center min-h-[40px] px-4 py-2 rounded-lg bg-cne-green-dark text-white font-bold text-sm no-underline';
    a.textContent = extraAction.label;
    footer.append(a);
  }
  const form = document.createElement('form');
  form.method = 'dialog';
  const btn = document.createElement('button');
  btn.type = 'submit';
  btn.className = 'btn-press min-h-[40px] px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-white text-ink font-semibold text-sm cursor-pointer';
  btn.textContent = 'Fechar';
  form.append(btn);
  footer.append(form);
  dlg.showModal();
}

document.querySelectorAll('.open-story').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = STORIES[btn.dataset.story];
    if (s) openModal(s.meta, s.title, s.paragraphs);
  });
});

document.getElementById('open-jornal-info').addEventListener('click', () => {
  openModal(
    'III Secção · Comunidade (Pioneiros)',
    'Como funciona o Jornal da Comunidade',
    [
      '1. Os Pioneiros escrevem em equipa em Google Docs partilhados (sem conta de gestão nem acesso a dados internos).',
      '2. O animador da Comunidade valida na Área de Gestão as 3 regras E:MS: apenas primeiro nome, consentimento de imagem e publicação pós-atividade.',
      '3. Após aprovação, o artigo é publicado no Portal Público com autoria da Equipa e registo de auditoria.'
    ],
    { href: './area-gestao.html', label: 'Ver fila na Área de Gestão →' }
  );
});

function openAdminInfo() {
  openModal(
    'OWASP · Acesso Restrito escutismo.pt',
    'Área de Gestão de Animadores',
    [
      'A Área de Gestão abre num separador dedicado em Google Apps Script com HtmlService.XFrameOptionsMode.DEFAULT (proteção anti-clickjacking), nunca num iframe público.',
      'Conselheiros (dirigentes, candidatos a dirigentes e caminheiros) entram com código de uso único enviado para o email registado no SIIE; a Direção gere a plataforma em escutismo.pt.'
    ],
    { href: './area-gestao.html', label: 'Abrir Área de Gestão →' }
  );
}
document.getElementById('open-admin-info').addEventListener('click', openAdminInfo);
document.getElementById('open-admin-mobile').addEventListener('click', () => {
  mobileNav.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  openAdminInfo();
});

document.getElementById('open-rgpd-footer').addEventListener('click', () => {
  openModal('RGPD · Regulamento (UE) 2016/679', 'Política de Privacidade do Agr. 1246', [
    'Sem cookies de publicidade ou rastreamento de terceiros no Portal Público.',
    'Minimização de dados (Arts. 5.º e 9.º): dados clínicos e alergias vivem exclusivamente no SIIE do CNE.',
    'Encarregado de Proteção de Dados do CNE: epd@escutismo.pt (prazo legal de resposta até 1 mês e notificação de incidentes até 72h).'
  ]);
});

document.getElementById('open-a11y-footer').addEventListener('click', () => {
  openModal('Acessibilidade · WCAG 2.1 Nível AA', 'Declaração de Acessibilidade', [
    'Contraste verificado >= 4.5:1 em texto, navegação integral por teclado com foco visível, estrutura de títulos semântica, suporte a prefers-reduced-motion e forced-colors.'
  ]);
});

document.querySelectorAll('.social-link').forEach(btn => {
  btn.addEventListener('click', () => {
    openModal('Redes Sociais · Agr. 1246', `${btn.dataset.social} do Agrupamento 1246`, [
      `No lançamento em escutismo.pt, esta ligação abrirá diretamente a conta oficial de ${btn.dataset.social} do Agrupamento 1246, cumprindo as regras E:MS de consentimento de imagem.`
    ]);
  });
});

// Fallback light-dismiss para browsers sem closedby="any" (Modern Web Guidance)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  dlg.addEventListener('click', event => {
    if (event.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right;
    if (!inside) dlg.close();
  });
}
