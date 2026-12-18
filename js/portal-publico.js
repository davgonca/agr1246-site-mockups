// Preview controls
const toggleGsites = document.getElementById('toggle-gsites');
const toggleArch = document.getElementById('toggle-arch');
const viewDesktop = document.getElementById('view-desktop');
const viewMobile = document.getElementById('view-mobile');
const shell = document.getElementById('viewport-shell');

toggleGsites.addEventListener('click', () => {
  const next = !document.body.classList.contains('show-gsites');
  document.body.classList.toggle('show-gsites', next);
  toggleGsites.setAttribute('aria-pressed', String(next));
});

toggleArch.addEventListener('click', () => {
  const next = !document.body.classList.contains('show-arch');
  document.body.classList.toggle('show-arch', next);
  toggleArch.setAttribute('aria-pressed', String(next));
});

viewDesktop.addEventListener('click', () => {
  shell.classList.remove('is-mobile');
  viewDesktop.setAttribute('aria-pressed', 'true');
  viewMobile.setAttribute('aria-pressed', 'false');
  viewDesktop.className = 'min-h-[36px] px-3 py-1.5 bg-cne-green-dark text-white font-semibold cursor-pointer';
  viewMobile.className = 'min-h-[36px] px-3 py-1.5 bg-transparent text-white/90 hover:bg-white/10 font-medium cursor-pointer';
});

viewMobile.addEventListener('click', () => {
  shell.classList.add('is-mobile');
  viewMobile.setAttribute('aria-pressed', 'true');
  viewDesktop.setAttribute('aria-pressed', 'false');
  viewMobile.className = 'min-h-[36px] px-3 py-1.5 bg-cne-green-dark text-white font-semibold cursor-pointer';
  viewDesktop.className = 'min-h-[36px] px-3 py-1.5 bg-transparent text-white/90 hover:bg-white/10 font-medium cursor-pointer';
});

// Mobile drawer toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-nav-drawer');
mobileBtn.addEventListener('click', () => {
  const open = mobileBtn.getAttribute('aria-expanded') === 'true';
  mobileBtn.setAttribute('aria-expanded', String(!open));
  mobileDrawer.hidden = open;
});

// Sections interactive tabs (WAI-ARIA keyboard + click)
const sectionData = {
  alcateia: {
    badge: 'I Secção · Alcateia',
    badgeBg: 'var(--alcateia-tint)',
    badgeInk: 'var(--alcateia-ink)',
    borderColor: AGR1246.SECTIONS.alcateia.cor.border,
    lema: 'Lema: «Da Melhor Vontade»',
    titulo: 'Alcateia (Lobitos · 6 aos 10 anos)',
    desc: 'Inspirados no Livro da Selva e em São Francisco de Assis, os Lobitos descobrem o mundo em bandos, através do jogo, da alegria e da descoberta da natureza. É no Covil da Alcateia que nascem as primeiras amizades e a vontade de fazer «da melhor vontade».',
    horario: 'Sábados · 15h00 – 17h30 (Covil · Sede)',
    patrono: 'São Francisco de Assis · A Selva',
    contacto: AGR1246.SECTIONS.alcateia.email
  },
  expedicao: {
    badge: 'II Secção · Expedição',
    badgeBg: 'var(--expedicao-tint)',
    badgeInk: 'var(--expedicao-ink)',
    borderColor: AGR1246.SECTIONS.expedicao.cor.border,
    lema: 'Lema: «Sempre Alerta»',
    titulo: 'Expedição (Exploradores · 10 aos 14 anos)',
    desc: 'Organizados em patrulhas com Guia e Subguia, os Exploradores lançam-se na aventura em campo, no pioneirismo e na descoberta da autonomia. Aprende-se fazendo, em equipa e ao ar livre.',
    horario: 'Sábados · 15h00 – 18h00 (Base · Sede)',
    patrono: 'São Tiago Maior · A Aventura e a Terra Prometida',
    contacto: AGR1246.SECTIONS.expedicao.email
  },
  comunidade: {
    badge: 'III Secção · Comunidade',
    badgeBg: 'var(--comunidade-tint)',
    badgeInk: 'var(--comunidade)',
    borderColor: AGR1246.SECTIONS.comunidade.cor.border,
    lema: 'Lema: «Sempre Alerta»',
    titulo: 'Comunidade (Pioneiros · 14 aos 18 anos)',
    desc: 'Os Pioneiros constroem empreendimentos concretos em equipas — da conceção à execução — colocando o seu talento ao serviço da comunidade local e preparando a passagem para o Clã.',
    horario: 'Sábados · 15h00 – 18h30 (Abrigo · Sede)',
    patrono: 'São Pedro · A Construção e o Empreendimento',
    contacto: AGR1246.SECTIONS.comunidade.email
  },
  cla: {
    badge: 'IV Secção · Clã',
    badgeBg: 'var(--cla-tint)',
    badgeInk: 'var(--cla-ink)',
    borderColor: AGR1246.SECTIONS.cla.cor.border,
    lema: 'Lema: «Servir» · Nova geração em 2027',
    titulo: 'Clã (Caminheiros · 18 aos 22 anos)',
    desc: 'O Clã é o tempo do serviço, da estrada e da escolha de vida, vividos em tribos com o seu Projeto Pessoal de Vida. Depois da Partida da última geração em 2025/26, o Agrupamento prepara em 2027 a entrada de 7 novos Caminheiros vindos da Comunidade.',
    horario: 'Encontros quinzenais e caminhadas (Clã · em preparação 2027)',
    patrono: 'São Paulo · A Caminhada e o Serviço',
    contacto: AGR1246.SECTIONS.cla.email
  }
};

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panel = document.getElementById('panel-seccao');
function selectSection(key, moveFocus) {
  const data = sectionData[key];
  tabs.forEach(t => {
    const active = t.dataset.sec === key;
    t.setAttribute('aria-selected', String(active));
    t.setAttribute('tabindex', active ? '0' : '-1');
    t.style.borderWidth = active ? '2px' : '1px';
    t.style.borderColor = active ? sectionData[t.dataset.sec].borderColor : 'rgba(30, 96, 66, 0.14)';
    if (active) {
      panel.setAttribute('aria-labelledby', t.id);
      if (moveFocus) t.focus();
    }
  });
  const badge = document.getElementById('sec-badge');
  badge.textContent = data.badge;
  badge.style.background = data.badgeBg;
  badge.style.color = data.badgeInk;
  document.getElementById('sec-lema').textContent = data.lema;
  document.getElementById('sec-titulo').textContent = data.titulo;
  document.getElementById('sec-desc').textContent = data.desc;
  document.getElementById('sec-horario').textContent = data.horario;
  document.getElementById('sec-patrono').textContent = data.patrono;
  document.getElementById('sec-contacto').textContent = data.contacto;
}

tabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => selectSection(tab.dataset.sec, false));
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); selectSection(tabs[(idx + 1) % tabs.length].dataset.sec, true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); selectSection(tabs[(idx - 1 + tabs.length) % tabs.length].dataset.sec, true); }
    if (e.key === 'Home') { e.preventDefault(); selectSection(tabs[0].dataset.sec, true); }
    if (e.key === 'End') { e.preventDefault(); selectSection(tabs[tabs.length - 1].dataset.sec, true); }
  });
});

// Story filters
const storyFilters = document.querySelectorAll('.story-filter');
const storyCards = document.querySelectorAll('.story-card');
storyFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    storyFilters.forEach(b => {
      const active = b === btn;
      b.setAttribute('aria-pressed', String(active));
      b.className = active
        ? 'story-filter btn-press px-3.5 py-2 min-h-[38px] rounded-full text-xs font-bold bg-cne-green-dark text-white cursor-pointer border border-transparent'
        : 'story-filter btn-press px-3.5 py-2 min-h-[38px] rounded-full text-xs font-semibold bg-white text-[var(--ink-secondary)] hover:border-cne-green-dark cursor-pointer border border-[var(--border-strong)]';
    });
    storyCards.forEach(card => {
      const cats = (card.dataset.cat || '').split(' ');
      card.hidden = filter !== 'todas' && !cats.includes(filter);
    });
  });
});

// Calendar filters
const calFilters = document.querySelectorAll('.cal-filter');
const calItems = document.querySelectorAll('.cal-item');
calFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.cal;
    calFilters.forEach(b => {
      const active = b === btn;
      b.setAttribute('aria-pressed', String(active));
      if (active) {
        b.style.background = 'var(--cne-green-dark)';
        b.style.color = 'var(--white)';
      } else {
        b.style.background = 'var(--white)';
        b.style.color = '';
      }
    });
    calItems.forEach(item => {
      item.hidden = target !== 'todas' && item.dataset.calSec !== target;
    });
  });
});

// Accessible FAQ Accordion
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    const content = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', String(!expanded));
    content.hidden = expanded;
    btn.querySelector('.faq-icon').textContent = expanded ? '+' : '−';
  });
});

// Story modal reader
const stories = {
  jornal_abrigo: {
    meta: 'Jornal dos Pioneiros · III Secção (Comunidade) · Por Sofia e Miguel (Equipa Atlântico) · Revisto por Animador',
    title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
    paragraphs: [
      'Depois de três sábados a desenhar plantas e a medir prateleiras, as Equipas da Comunidade passaram à ação para reorganizar o nosso Abrigo com madeira reutilizada e caixas identificadas por Equipa.',
      'O objetivo foi simples: deixar o material de campo pronto a sair em 15 minutos e criar um canto calmo para preparar os empreendimentos e as próximas edições deste jornal.',
      'Nota editorial (E:MS): artigo redigido em Google Docs pela Equipa Atlântico, identificado apenas pelo primeiro nome e revisto pela Equipa de Animação da Comunidade antes de publicação.'
    ]
  },
  jornal_praia: {
    meta: 'Jornal dos Pioneiros · III Secção (Comunidade) · Por Mariana e Duarte (Equipa Farol) · Revisto por Animador',
    title: 'Limpeza da Praia de São Pedro: 14 sacos recolhidos e desafio às famílias',
    paragraphs: [
      'No último sábado de manhã, a Comunidade juntou-se na Praia de São Pedro do Estoril para uma ação de serviço costeiro. Em duas horas recolhemos 14 sacos — sobretudo microplásticos, pontas de cigarro e tampas.',
      'O nosso desafio às famílias do 1246 é simples: levar um saco reutilizável na próxima ida à praia, escolher cantil em vez de garrafa descartável e partilhar connosco ideias para a próxima ação comunitária.',
      'Nota editorial (E:MS): artigo redigido em Google Docs pela Equipa Farol, revisto pela Equipa de Animação da Comunidade (sem fotografias de menores sem consentimento e sempre pós-atividade).'
    ]
  },
  kandersteg: {
    meta: 'Vida em Campo · Setembro 2026',
    title: '58 do 1246 em Kandersteg: o sonho adiado que nos voltou a juntar',
    paragraphs: [
      'Em agosto de 2026, 58 elementos do Agrupamento 1246 — entre Lobitos, Exploradores, Pioneiros, Caminheiros, dirigentes, candidatos a dirigente e auxiliares — chegaram finalmente ao Centro Escutista Internacional de Kandersteg, na Suíça.',
      'Era um sonho guardado desde antes da pandemia. Muitos dos dirigentes que acompanharam esta aventura já tinham sonhado com os Alpes quando ainda eram Pioneiros ou Caminheiros no Estoril.',
      'Mais do que as caminhadas de montanha e o encontro com escuteiros de todo o mundo, ficou a certeza do que nos uniu ao longo do ano: o Arraial, a Festa das Sopas, a Gala de Natal e o apoio constante das famílias que tornaram esta partida possível.'
    ]
  },
  arraial: {
    meta: 'Famílias e Comunidade · Maio 2027',
    title: 'Arraial 1246 regressa de 26 a 29 de maio de 2027',
    paragraphs: [
      'O Arraial 1246 volta este ano de 26 a 29 de maio, aproveitando o feriado de quinta-feira para reunir famílias, antigos escuteiros e toda a freguesia de São Pedro e São João do Estoril.',
      'Nos próximos meses vamos partilhar aqui a escala de voluntariado de pais, a programação musical e o destino das receitas, que revertem integralmente para o fundo de atividades e material de campo das secções.'
    ]
  },
  acagru: {
    meta: 'Guia Prático · 6 a 9 de fevereiro 2027',
    title: 'Acagru 2027 — o essencial para preparar a mochila',
    paragraphs: [
      'O Acampamento de Agrupamento reúne todas as secções durante três noites de campo. Para garantir uma atividade tranquila, pedimos às famílias que confirmem a ficha de saúde atualizada no SIIE até 25 de janeiro.',
      'Essencial de inverno: saco-cama adequado a baixas temperaturas, colchonete isolante, impermeável, botas já usadas, duas mudas quentes em sacos estanques, cantil, prato/caneca/talheres e lanterna frontal. Tudo identificado com o primeiro nome e a secção.'
    ]
  },
  sede: {
    meta: 'Agrupamento · OP19 Cascais',
    title: 'Nova Sede na Quinta da Carreira: uma casa para os próximos 25 anos',
    paragraphs: [
      'A memória descritiva da nova sede do Agrupamento 1246 no Parque Urbano da Quinta da Carreira concretiza o projeto vencedor do Orçamento Participativo de Cascais de 2019.',
      'O espaço foi pensado para acolher as quatro secções com salas pedagógicas, arrumos de material de campo e uma zona exterior comunitária, preparando o Agrupamento para o seu 25.º aniversário em outubro de 2028.'
    ]
  }
};

const storyDialog = document.getElementById('story-dialog');
function openInfoStory(meta, title, paragraphs) {
  document.getElementById('story-dialog-meta').textContent = meta;
  document.getElementById('story-dialog-title').textContent = title;
  const body = document.getElementById('story-dialog-body');
  body.replaceChildren(...paragraphs.map(text => {
    const p = document.createElement('p');
    p.className = 'm-0';
    p.textContent = text;
    return p;
  }));
  storyDialog.showModal();
}

document.querySelectorAll('.open-story').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = stories[btn.dataset.story];
    if (!s) return;
    openInfoStory(s.meta, s.title, s.paragraphs);
  });
});

document.getElementById('open-jornal-info').addEventListener('click', () => {
  openInfoStory(
    'III Secção · Comunidade (Pioneiros) · Fluxo Editorial',
    'Como funciona o Jornal da Comunidade',
    [
      '1. Redação em equipa (Google Docs): os Pioneiros escrevem os artigos em documentos Google Docs partilhados por Equipa, sem precisar de contas de gestão nem acesso a dados internos do Agrupamento.',
      '2. Revisão na Área de Gestão (E:MS): o animador da Comunidade recebe o rascunho na fila «Jornal dos Pioneiros» da Área de Gestão e confirma três regras obrigatórias — apenas primeiro nome, fotografias com consentimento de imagem verificado e nenhuma localização em tempo real.',
      '3. Publicação no Portal Público: após aprovação, o artigo é publicado nesta secção com a autoria da Equipa de Pioneiros e registo de auditoria.'
    ]
  );
});

document.querySelectorAll('.social-link').forEach(btn => {
  btn.addEventListener('click', () => {
    const network = btn.dataset.social;
    openInfoStory(
      'Redes Sociais · Agr. 1246',
      `${network} do Agrupamento 1246`,
      [
        `No Google Sites final, este botão abre diretamente a página oficial de ${network} do Agrupamento 1246 — São Pedro e São João do Estoril.`,
        'As ligações das redes sociais do Agrupamento são configuradas pela Direção antes da publicação final (e seguem sempre a política de consentimento de imagem pós-atividade do CNE / E:MS).'
      ]
    );
  });
});

// Dialog triggers
const adminDialog = document.getElementById('admin-dialog');
const rgpdDialog = document.getElementById('rgpd-dialog');
const a11yDialog = document.getElementById('a11y-dialog');

document.getElementById('open-admin-info').addEventListener('click', () => adminDialog.showModal());
document.getElementById('open-rgpd-inline').addEventListener('click', () => rgpdDialog.showModal());
document.getElementById('open-rgpd-footer').addEventListener('click', () => rgpdDialog.showModal());
document.getElementById('open-a11y-footer').addEventListener('click', () => a11yDialog.showModal());
document.getElementById('open-cal-sync').addEventListener('click', () => {
  openInfoStory(
    'Google Calendar · escutismo.pt',
    'Subscrever o Calendário Público do 1246',
    [
      'No Google Sites final, este botão liga diretamente ao calendário público do Agrupamento (apenas leitura), compatível com Google Calendar, Apple Calendar e Outlook (.ics).',
      'Sempre que um animador cria uma atividade marcada como «Público» na Área de Gestão, a data surge automaticamente aqui e no telemóvel dos encarregados de educação.'
    ]
  );
});

// Light-dismiss fallback for browsers without closedby="any" (Modern Web Guidance)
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
