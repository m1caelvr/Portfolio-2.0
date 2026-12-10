'use strict';

const lista = document.querySelector('#project-list');
const filtros = document.querySelector('#filters');
const alternarAcervo = document.querySelector('#all-projects');
const ficha = document.querySelector('#project-dialog');
const corpo = document.querySelector('#detail-body');
const limiteInicial = 4;
let filtro = 'Todos';
let expandido = false;
let projetoAtual = null;
let indiceImagem = 0;
let origemFicha = null;
let ampliado = false;

function icone(nome) {
  return `<svg class="glyph" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><use href="#i-${nome}"></use></svg>`;
}
const setas = { ext: icone('ne'), baixo: icone('down') };
const escapar = (valor) =>
  String(valor).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const etiquetas = (itens) =>
  itens.map((item) => '<span class="tag">' + escapar(item) + '</span>').join('');
const eArte = (midia) => midia.src.endsWith('.svg');
const previa = (midia) => midia.src.replace(/\.(png|jpg)$/i, '.webp');

function cartao(p) {
  const primeiro = p.midia[0];
  const conceito = eArte(primeiro);
  const imagem = conceito ? primeiro.src : primeiro.src.replace(/[^/]+$/, 'capa.webp');
  return `<article class="project-card">
    <a class="card-link" href="#projeto/${p.id}" aria-label="Ver projeto ${escapar(p.nome)}" aria-describedby="resumo-${p.id}">
      <div class="cover ${p.tom} ${conceito ? 'concept' : 'capture'}">
        <img src="${imagem}" alt="" width="800" height="430" loading="lazy" decoding="async">
        <span class="cover-label">${escapar(p.selo)}</span>
      </div>
      <div class="card-info"><div class="card-meta"><i></i>${escapar(p.area)}<span> / </span>${escapar(p.tipo)}</div>
        <div class="card-title"><h3>${escapar(p.nome)}</h3><span class="open-arrow" aria-hidden="true">${setas.ext}</span></div>
        <p id="resumo-${p.id}">${escapar(p.resumo)}</p></div>
    </a></article>`;
}

function renderizarProjetos() {
  const resultado = projetos.filter((p) => filtro === 'Todos' || p.grupos.includes(filtro));
  const recorte = filtro === 'Todos' && !expandido ? resultado.slice(0, limiteInicial) : resultado;
  lista.innerHTML = recorte.map(cartao).join('');
  alternarAcervo.hidden = filtro !== 'Todos';
  alternarAcervo.setAttribute('aria-expanded', String(expandido));
  alternarAcervo.innerHTML = expandido
    ? 'Recolher acervo ' + icone('up')
    : 'Ver os ' + projetos.length + ' projetos ' + setas.baixo;
  document.querySelector('#project-status').textContent =
    `Exibindo ${recorte.length} de ${resultado.length} projetos. Filtro: ${filtro}.`;
  filtros
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filtro)));
}

function iniciarAcervo() {
  filtros.innerHTML = ['Todos', 'Automação', 'Dados', 'Desktop', 'Web']
    .map((grupo) => {
      const quantidade = projetos.filter((p) => grupo === 'Todos' || p.grupos.includes(grupo)).length;
      return `<button type="button" data-filter="${grupo}" aria-pressed="false">${grupo} <small>${String(quantidade).padStart(2, '0')}</small></button>`;
    })
    .join('');
  filtros.addEventListener('click', (event) => {
    const botao = event.target.closest('button');
    if (!botao) return;
    filtro = botao.dataset.filter;
    expandido = false;
    renderizarProjetos();
  });
  alternarAcervo.setAttribute('aria-controls', lista.id);
  alternarAcervo.addEventListener('click', () => {
    expandido = !expandido;
    renderizarProjetos();
    if (expandido) lista.children[limiteInicial].querySelector('a').focus();
    else document.querySelector('#project-toolbar').scrollIntoView({ block: 'start' });
  });
  document.querySelector('#views').addEventListener('click', (event) => {
    const botao = event.target.closest('[data-view]');
    if (!botao) return;
    lista.classList.toggle('list-mode', botao.dataset.view === 'list');
    lista.classList.toggle('compact-mode', botao.dataset.view === 'compact');
    botao.parentNode
      .querySelectorAll('button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b === botao)));
  });
  matchMedia('(max-width: 900px)').addEventListener('change', (event) => {
    if (event.matches && lista.classList.contains('compact-mode'))
      document.querySelector('[data-view=grid]').click();
  });
  document.querySelector('#project-toolbar').hidden = false;
  renderizarProjetos();
}

function mostrarImagem(indice) {
  const imagens = projetoAtual.midia;
  indiceImagem = (indice + imagens.length) % imagens.length;
  const item = imagens[indiceImagem];
  const img = corpo.querySelector('.detail-image');
  img.src = ampliado ? item.src : previa(item);
  img.alt = item.legenda;
  corpo.querySelector('.image-caption').textContent = item.legenda;
  corpo.querySelector('.image-count').textContent = indiceImagem + 1 + ' / ' + imagens.length;
  corpo.querySelector('.original-file').href = item.src;
  corpo
    .querySelectorAll('.thumb')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(i === indiceImagem)));
}
function ampliarImagem(estado) {
  ampliado = estado;
  ficha.classList.toggle('expanded-image', estado);
  const botao = corpo.querySelector('.zoom');
  botao.setAttribute('aria-pressed', String(estado));
  botao.setAttribute('aria-label', estado ? 'Reduzir imagem' : 'Ampliar imagem');
  botao.title = botao.getAttribute('aria-label');
  botao.innerHTML = icone(estado ? 'shrink' : 'zoom');
  mostrarImagem(indiceImagem);
  if (estado) ficha.scrollTop = 0;
}

function montarFicha(p) {
  projetoAtual = p;
  indiceImagem = 0;
  ampliado = false;
  ficha.classList.remove('expanded-image');
  const varias = p.midia.length > 1;
  corpo.innerHTML = `<div class="detail-heading"><p class="card-meta">${escapar(p.tipo)} / ${escapar(p.area)}</p><h2 id="detail-title">${escapar(p.nome)}</h2><p>${escapar(p.resumo)}</p></div>
    <div class="detail-grid"><div class="gallery">
      <div class="image-stage ${p.tom}"><img class="detail-image" alt=""><button type="button" class="icon-btn zoom" title="Ampliar imagem" aria-label="Ampliar imagem" aria-pressed="false">${icone('zoom')}</button></div>
      <div class="gallery-controls"><button class="icon-btn previous" type="button" aria-label="Imagem anterior" ${varias ? '' : 'hidden'}>${icone('left')}</button>
        <span class="image-count" aria-live="polite"></span><button class="icon-btn next" type="button" aria-label="Próxima imagem" ${varias ? '' : 'hidden'}>${icone('right')}</button>
        <a class="original-file" target="_blank" rel="noopener noreferrer">Abrir imagem ${setas.ext}</a></div>
      <p class="image-caption"></p>
      ${varias ? '<div class="thumbs" role="group" aria-label="Selecionar imagem">' + p.midia.map((m, i) => `<button type="button" class="thumb" data-index="${i}" aria-label="Imagem ${i + 1}. ${escapar(m.legenda)}"><img src="${previa(m)}" loading="lazy" alt=""></button>`).join('') + '</div>' : ''}
    </div><div class="detail-copy">
      <h3>Contexto</h3><p>${escapar(p.contexto)}</p>
      <h3>Desenvolvimento</h3><p>${escapar(p.abordagem)}</p>
      ${p.tecnologias.length ? '<h3>Tecnologias</h3><div class="tags">' + etiquetas(p.tecnologias) + '</div>' : ''}
      <div class="detail-links">${p.links.map(([nome, url]) => `<a class="btn secondary" href="${escapar(url)}" target="_blank" rel="noopener noreferrer">${escapar(nome)} ${setas.ext}</a>`).join('')}</div>
    </div></div>`;
  mostrarImagem(0);
  if (!ficha.open) ficha.showModal();
  document.body.classList.add('dialog-open');
  ficha.scrollTop = 0;
  ficha.querySelector('.close-dialog').focus({ preventScroll: true });
}

function seguirEndereco() {
  const id = location.hash.startsWith('#projeto/') ? location.hash.slice(9) : '';
  const alvo = projetos.find((p) => p.id === id);
  if (alvo) {
    if (alvo !== projetoAtual) montarFicha(alvo);
  } else if (ficha.open) {
    ficha.close();
    document.body.classList.remove('dialog-open');
    projetoAtual = null;
    const retorno = origemFicha;
    origemFicha = null;
    // A navegação pelo histórico também move o foco para a âncora anterior.
    // Aguarde essa etapa do navegador antes de restaurar o ponto de leitura.
    if (retorno)
      requestAnimationFrame(() => {
        if (ficha.open || !retorno.link.isConnected) return;
        window.scrollTo({ top: retorno.y, behavior: 'instant' });
        retorno.link.focus({ preventScroll: true });
      });
  }
}
function fecharFicha() {
  if (history.state?.ficha) history.back();
  else {
    history.replaceState(null, '', '#section-projects');
    seguirEndereco();
    document.querySelector('#section-projects').scrollIntoView();
    filtros.querySelector('button').focus({ preventScroll: true });
  }
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#projeto/"]');
  if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
    return;
  event.preventDefault();
  origemFicha = { link, y: window.scrollY };
  history.pushState({ ficha: true }, '', link.hash);
  seguirEndereco();
});
ficha.addEventListener('click', (event) => {
  if (event.target.closest('.close-dialog')) return fecharFicha();
  if (event.target === ficha) {
    const r = ficha.getBoundingClientRect();
    if (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    )
      fecharFicha();
    return;
  }
  const botao = event.target.closest('button');
  if (!botao) return;
  if (botao.matches('.previous')) mostrarImagem(indiceImagem - 1);
  if (botao.matches('.next')) mostrarImagem(indiceImagem + 1);
  if (botao.matches('.thumb')) mostrarImagem(Number(botao.dataset.index));
  if (botao.matches('.zoom')) ampliarImagem(!ampliado);
});
ficha.addEventListener('cancel', (event) => {
  event.preventDefault();
  if (ampliado) ampliarImagem(false);
  else fecharFicha();
});
ficha.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    mostrarImagem(indiceImagem + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
// O gesto horizontal troca a imagem. A rolagem vertical continua nativa.
let gesto = null;
ficha.addEventListener('pointerdown', (event) => {
  if (
    event.pointerType === 'mouse' ||
    !event.isPrimary ||
    !event.target.closest('.image-stage') ||
    event.target.closest('button')
  )
    return;
  gesto = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
ficha.addEventListener('pointercancel', () => {
  gesto = null;
});
ficha.addEventListener('pointerup', (event) => {
  if (!gesto || gesto.id !== event.pointerId) return;
  const dx = event.clientX - gesto.x;
  const dy = event.clientY - gesto.y;
  gesto = null;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4)
    mostrarImagem(indiceImagem + (dx < 0 ? 1 : -1));
});
window.addEventListener('popstate', seguirEndereco);
window.addEventListener('hashchange', seguirEndereco);
iniciarAcervo();
seguirEndereco();
