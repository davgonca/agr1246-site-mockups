const SEC_DETAILS = {
  alcateia: {
    meta: 'I Secção · 6 aos 10 anos · Covil · Bandos',
    title: 'Alcateia — Lobitos («Da Melhor Vontade»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: ' + AGR1246.etapasEmTexto('alcateia') + '.',
      'A descoberta pelo imaginário do Livro da Selva, jogos ao ar livre e primeiros acampamentos em Bando. Contacto: ' + AGR1246.SECTIONS.alcateia.email + '.'
    ]
  },
  expedicao: {
    meta: 'II Secção · 10 aos 14 anos · Base · Patrulhas',
    title: 'Expedição — Exploradores («Sempre Alerta»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: ' + AGR1246.etapasEmTexto('expedicao') + '.',
      'Aventura em Patrulha: pioneirismo, orientação com bússola, cozinha de campo e autonomia. Contacto: ' + AGR1246.SECTIONS.expedicao.email + '.'
    ]
  },
  comunidade: {
    meta: 'III Secção · 14 aos 18 anos · Abrigo · Equipas',
    title: 'Comunidade — Pioneiros («Sempre Alerta»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: ' + AGR1246.etapasEmTexto('comunidade') + '.',
      'Empreendimentos reais em Equipa, incluindo a redação do Jornal da Comunidade (Google Docs → revisão E:MS). Contacto: ' + AGR1246.SECTIONS.comunidade.email + '.'
    ]
  },
  cla: {
    meta: 'IV Secção · 18 aos 22 anos · Clã · Tribos',
    title: 'Clã — Caminheiros («Servir»)',
    paragraphs: [
      '4 Etapas Oficiais CNE: ' + AGR1246.etapasEmTexto('cla') + '.',
      'Serviço exigente à comunidade do Estoril e projeto de vida em Tribo e Clã. Contacto: ' + AGR1246.SECTIONS.cla.email + '.'
    ]
  }
};

const STORIES = {
  jornal_abrigo: {
    meta: 'Jornal dos Pioneiros · III Secção · Por Sofia e Miguel (Equipa Atlântico)',
    title: 'Bastidores do novo Abrigo: o que construímos no fim de semana',
    paragraphs: [
      'Depois de três sábados a desenhar plantas, as Equipas da Comunidade reorganizaram o Abrigo com madeira reutilizada e caixas identificadas por Equipa.',
      'Nota editorial (E:MS): redigido em Google Docs, apenas primeiro nome e revisto pela Equipa de Animação da Comunidade.'
    ]
  },
  jornal_praia: {
    meta: 'Jornal dos Pioneiros · III Secção · Por Mariana e Duarte (Equipa Farol)',
    title: 'Limpeza da Praia de São Pedro: 14 sacos recolhidos',
    paragraphs: [
      'Em duas horas de serviço costeiro recolhemos 14 sacos de resíduos na Praia de São Pedro do Estoril e deixámos três desafios simples às famílias.',
      'Nota editorial (E:MS): artigo redigido em Google Docs e validado pela Equipa de Animação da Comunidade.'
    ]
  },
  acagru: {
    meta: '6 a 9 de fevereiro 2027 · Todas as Secções',
    title: 'Acagru 2027 — Acampamento de Agrupamento',
    paragraphs: [
      'Três noites de campo para reunir Alcateia, Expedição, Comunidade e Clã. Confirmar a ficha de saúde atualizada no SIIE até 25 de janeiro.',
      'Essencial de inverno: saco-cama adequado, colchonete isolante, impermeável, botas usadas e lanterna frontal.'
    ]
  },
  arraial: {
    meta: '26 a 29 de maio 2027 · Comunidade e Famílias',
    title: 'Arraial 1246 — Quatro noites de convívio no Estoril',
    paragraphs: [
      'Com o feriado à quinta-feira, voltamos a reunir famílias, antigos escuteiros e toda a freguesia para apoiar as atividades e material de campo do Agrupamento.'
    ]
  },
  kandersteg: {
    meta: 'Setembro 2026 · Internacional',
    title: '58 do 1246 em Kandersteg (Suíça)',
    paragraphs: [
      'O sonho adiado desde antes da pandemia cumpriu-se em agosto de 2026 com 58 elementos do 1246 no Centro Escutista Internacional de Kandersteg.'
    ]
  }
};

// Accessible Scroll-Snap Carousel (Modern Web Guidance)
const track = document.getElementById('sec-track');
const slides = Array.from(track.children);
const markersNav = document.getElementById('carousel-markers');
const statusRegion = document.getElementById('carousel-status');
let lastSettled = 0;

const markers = slides.map((slide, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'carousel-marker';
  btn.setAttribute('aria-label', slide.dataset.markerName || `Ir para secção ${idx + 1}`);
  if (idx === 0) btn.setAttribute('aria-current', 'true');
  btn.addEventListener('click', () => scrollToSlide(idx));
  markersNav.append(btn);
  return btn;
});

function nearestSlideIndex() {
  const center = track.scrollLeft + track.clientWidth / 2;
  let best = 0, bestDist = Infinity;
  slides.forEach((s, i) => {
    const sCenter = s.offsetLeft + s.offsetWidth / 2;
    const d = Math.abs(sCenter - center);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  return best;
}

function updateMarkers(idx) {
  markers.forEach((m, i) => {
    if (i === idx) m.setAttribute('aria-current', 'true');
    else m.removeAttribute('aria-current');
  });
}

function scrollToSlide(idx) {
  const target = slides[idx];
  if (!target) return;
  updateMarkers(idx);
  const offset = (target.offsetLeft + target.offsetWidth / 2) - (track.scrollLeft + track.clientWidth / 2);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollBy({ left: offset, behavior: reduced ? 'instant' : 'smooth' });
}

document.querySelectorAll('.carousel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cur = nearestSlideIndex();
    const next = btn.dataset.dir === 'next' ? (cur + 1) % slides.length : (cur - 1 + slides.length) % slides.length;
    scrollToSlide(next);
  });
});

let rafId = 0, settleTimer = 0;
function onSettled() {
  const idx = nearestSlideIndex();
  updateMarkers(idx);
  if (idx !== lastSettled) {
    lastSettled = idx;
    statusRegion.textContent = slides[idx].getAttribute('aria-label') || `Secção ${idx + 1} de ${slides.length}`;
  }
}
track.addEventListener('scroll', () => {
  if (!rafId) {
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      updateMarkers(nearestSlideIndex());
    });
  }
  if (!('onscrollend' in window)) {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(onSettled, 150);
  }
}, { passive: true });
if ('onscrollend' in window) track.addEventListener('scrollend', onSettled);

// Mobile menu
const menuBtn = document.getElementById('trav-menu-btn');
const mobileNav = document.getElementById('trav-mobile-nav');
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileNav.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}));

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
    a.className = 'btn-press inline-flex items-center min-h-[40px] px-4 py-2 bg-cne-green-dark text-white font-bold text-sm no-underline';
    a.textContent = extraAction.label;
    footer.append(a);
  }
  const form = document.createElement('form');
  form.method = 'dialog';
  const btn = document.createElement('button');
  btn.type = 'submit';
  btn.className = 'btn-press min-h-[40px] px-4 py-2 border border-[var(--border-strong)] bg-white text-ink font-semibold text-sm cursor-pointer';
  btn.textContent = 'Fechar';
  form.append(btn);
  footer.append(form);
  dlg.showModal();
}

document.querySelectorAll('.open-sec').forEach(btn => {
  btn.addEventListener('click', () => {
    const s = SEC_DETAILS[btn.dataset.secModal];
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
    '1. Redação em equipa no Google Docs (sem contas na Área de Gestão nem acesso a dados internos).',
    '2. Revisão pelo animador da Comunidade na Área de Gestão, validando as 3 regras E:MS (apenas primeiro nome, consentimento de imagem, sem localização em tempo real).',
    '3. Publicação no Portal Público com autoria da Equipa e registo em auditoria.'
  ], { href: './area-gestao.html', label: 'Ver fila na Área de Gestão →' });
});

document.getElementById('open-families-info').addEventListener('click', () => {
  openModal('Guia para Famílias · Agr. 1246', 'Pré-Inscrições e Saúde (SIIE)', [
    'As pré-inscrições abrem em setembro para cada ano escutista através de ' + AGR1246.SECTIONS.cla.email + ' (indicar apenas o ano de nascimento — nunca enviar dados clínicos nem CC por email).',
    'A ficha de saúde é gerida exclusivamente no SIIE e o consentimento de imagem é sempre separado da autorização de atividades.'
  ]);
});

document.getElementById('open-cal-sync').addEventListener('click', () => {
  openModal('Google Calendar · escutismo.pt', 'Subscrever o Calendário Público do 1246', [
    'No Google Sites final, este botão liga ao calendário público do Agrupamento (apenas leitura, formato .ics para Google, Apple e Outlook), atualizado automaticamente pela Área de Gestão.'
  ]);
});

function openAdminInfo() {
  openModal('OWASP · Acesso Restrito escutismo.pt', 'Área de Gestão de Animadores', [
    'Abre em separador dedicado em Google Apps Script com HtmlService.XFrameOptionsMode.DEFAULT (proteção anti-clickjacking), nunca num iframe público.',
    'Conselheiros (dirigentes, candidatos a dirigentes e caminheiros) entram com código de uso único enviado para o email do SIIE; a Direção gere a plataforma em escutismo.pt.'
  ], { href: './area-gestao.html', label: 'Abrir Área de Gestão →' });
}
document.getElementById('open-admin-info').addEventListener('click', openAdminInfo);
document.getElementById('open-admin-mobile').addEventListener('click', () => {
  mobileNav.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
  openAdminInfo();
});

document.getElementById('open-rgpd-footer').addEventListener('click', () => {
  openModal('RGPD · Regulamento (UE) 2016/679', 'Política de Privacidade', [
    'Sem cookies de publicidade ou rastreamento de terceiros. Dados clínicos (Art. 9.º) vivem exclusivamente no SIIE do CNE.',
    'Encarregado de Proteção de Dados do CNE: epd@escutismo.pt (resposta até 1 mês; notificação de incidentes até 72h).'
  ]);
});

document.getElementById('open-a11y-footer').addEventListener('click', () => {
  openModal('WCAG 2.1 AA', 'Declaração de Acessibilidade', [
    'Contraste >= 4.5:1, carrossel scroll-snap navegável por teclado e leitores de ecrã, foco visível e respeito por prefers-reduced-motion.'
  ]);
});

document.querySelectorAll('.social-link').forEach(btn => {
  btn.addEventListener('click', () => {
    openModal('Redes Sociais · Agr. 1246', `${btn.dataset.social} do Agrupamento 1246`, [
      `No lançamento em escutismo.pt, este botão ligará diretamente à página oficial de ${btn.dataset.social} do Agr. 1246.`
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
