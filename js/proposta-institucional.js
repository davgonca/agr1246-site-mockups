const SEC_DETAILS = {
  alcateia: {
    meta: 'I Secção · 6 aos 10 anos · Covil · Bandos',
    title: 'Alcateia — Lobitos («Da Melhor Vontade»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: 1. Pata-Tenra → 2. Lobo Valente → 3. Lobo Cortês → 4. Lobo Amigo.',
      'Reuniões aos sábados (15h00–17h30). Contacto: alcateia.1246@escutismo.pt.'
    ]
  },
  expedicao: {
    meta: 'II Secção · 10 aos 14 anos · Base · Patrulhas',
    title: 'Expedição — Exploradores («Sempre Alerta»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: 1. Apelo → 2. Aliança → 3. Rumo → 4. Descoberta.',
      'Reuniões aos sábados (15h00–18h00). Contacto: expedicao.1246@escutismo.pt.'
    ]
  },
  comunidade: {
    meta: 'III Secção · 14 aos 18 anos · Abrigo · Equipas',
    title: 'Comunidade — Pioneiros («Sempre Alerta»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: 1. Desprendimento → 2. Conhecimento → 3. Vontade → 4. Construção.',
      'Inclui a redação do Jornal da Comunidade (Google Docs → validação E:MS). Contacto: comunidade.1246@escutismo.pt.'
    ]
  },
  cla: {
    meta: 'IV Secção · 18 aos 22 anos · Clã · Tribos',
    title: 'Clã — Caminheiros («Servir»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: 1. Caminho → 2. Comunidade → 3. Serviço → 4. Partida.',
      'Serviço comunitário e projeto pessoal de vida em Tribo e Clã. Contacto: cla.1246@escutismo.pt.'
    ]
  }
};

const STORIES = {
  jornal_abrigo: {
    meta: 'Jornal dos Pioneiros · III Secção · Por Sofia e Miguel (Equipa Atlântico)',
    title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
    paragraphs: [
      'Depois de três sábados de desenho e carpintaria com madeira reutilizada, as Equipas da Comunidade reorganizaram o Abrigo e prepararam a zona de redação do jornal.',
      'Nota editorial (E:MS): artigo redigido em Google Docs, apenas primeiro nome e validado por um animador da Comunidade.'
    ]
  },
  jornal_praia: {
    meta: 'Jornal dos Pioneiros · III Secção · Por Mariana e Duarte (Equipa Farol)',
    title: 'Limpeza da Praia de São Pedro: 14 sacos recolhidos',
    paragraphs: [
      'Numa manhã de serviço costeiro em São Pedro do Estoril recolhemos 14 sacos de resíduos e lançámos três gestos simples às famílias.',
      'Nota editorial (E:MS): artigo redigido em Google Docs e validado pela Equipa de Animação.'
    ]
  },
  acagru: {
    meta: '6 a 9 de fevereiro 2027 · Todas as Secções',
    title: 'Acagru 2027 — Guia da Mochila',
    paragraphs: [
      'Três noites de campo de Agrupamento. Confirmar ficha de saúde no SIIE até 25 de janeiro.',
      'Levar saco-cama de inverno, colchonete isolante, impermeável, botas usadas e lanterna frontal.'
    ]
  },
  arraial: {
    meta: '26 a 29 de maio 2027 · Famílias e Freguesia',
    title: 'Arraial 1246 — São Pedro e São João do Estoril',
    paragraphs: [
      'Quatro noites de convívio abertas à freguesia cujas receitas revertem integralmente para o fundo de atividades e material de campo das 4 secções.'
    ]
  },
  sede: {
    meta: 'OP19 · Câmara Municipal de Cascais',
    title: 'Nova Sede no Parque Urbano da Quinta da Carreira',
    paragraphs: [
      'Concretização do projeto vencedor do Orçamento Participativo de Cascais de 2019, com salas pedagógicas para as quatro secções e arrumos de material de campo.'
    ]
  }
};

const menuBtn = document.getElementById('inst-menu-btn');
const mobileNav = document.getElementById('inst-mobile-nav');
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}));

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
    a.className = 'btn-press inline-flex items-center min-h-[40px] px-5 py-2 rounded-full bg-cne-green-dark text-white font-bold text-sm no-underline';
    a.textContent = extraAction.label;
    footer.append(a);
  }
  const form = document.createElement('form');
  form.method = 'dialog';
  const btn = document.createElement('button');
  btn.type = 'submit';
  btn.className = 'btn-press min-h-[40px] px-5 py-2 rounded-full border border-[var(--border-strong)] bg-white text-ink font-semibold text-sm cursor-pointer';
  btn.textContent = 'Fechar';
  form.append(btn);
  footer.append(form);
  dlg.showModal();
}

document.querySelectorAll('.open-sec').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = SEC_DETAILS[btn.dataset.sec];
    if (s) openModal(s.meta, s.title, s.paragraphs);
  });
});

document.querySelectorAll('.open-story').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = STORIES[btn.dataset.story];
    if (s) openModal(s.meta, s.title, s.paragraphs);
  });
});

document.getElementById('open-jornal-info').addEventListener('click', () => {
  openModal('III Secção · Comunidade (Pioneiros)', 'Como funciona o Jornal da Comunidade', [
    '1. Redação em equipa no Google Docs (sem contas de gestão nem acesso a dados internos).',
    '2. Revisão na Área de Gestão pelo animador da Comunidade com checklist E:MS obrigatória (primeiro nome, consentimento de imagem, sem localização em tempo real).',
    '3. Publicação no Portal Público com autoria da Equipa e registo de auditoria.'
  ], { href: './area-gestao.html', label: 'Ver fila na Área de Gestão →' });
});

function openRgpd() {
  openModal('RGPD · Regulamento (UE) 2016/679', 'Privacidade, RGPD e E:MS', [
    'Sem cookies de publicidade, sem mapas incorporados de terceiros e zero dados clínicos neste site (ficam exclusivamente no SIIE, Art. 9.º).',
    'Encarregado de Proteção de Dados do CNE: epd@escutismo.pt (resposta até 1 mês; notificação de incidentes até 72h).'
  ]);
}
document.getElementById('open-rgpd-inline').addEventListener('click', openRgpd);
document.getElementById('open-rgpd-footer').addEventListener('click', openRgpd);

document.getElementById('open-a11y-footer').addEventListener('click', () => {
  openModal('WCAG 2.1 AA', 'Declaração de Acessibilidade', [
    'Contraste >= 4.5:1 em texto, estrutura de títulos semântica (um único h1), acordeão nativo pesquisável com Find-in-Page, foco visível e suporte para prefers-reduced-motion.'
  ]);
});

document.querySelectorAll('.social-link').forEach(btn => {
  btn.addEventListener('click', () => {
    openModal('Redes Sociais · Agr. 1246', `${btn.dataset.social} do Agrupamento 1246`, [
      `No lançamento em escutismo.pt, esta ligação abrirá a conta oficial de ${btn.dataset.social} do Agrupamento 1246.`
    ]);
  });
});

if (!('closedBy' in HTMLDialogElement.prototype)) {
  dlg.addEventListener('click', event => {
    if (event.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right;
    if (!inside) dlg.close();
  });
}
