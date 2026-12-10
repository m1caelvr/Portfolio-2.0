'use strict';

const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
const menu = document.querySelector('#mobile-nav');
const botaoMenu = document.querySelector('#menu-toggle');
const secoes = [...document.querySelectorAll('main > section[id]')];
const linksMenu = [...document.querySelectorAll('.header nav a, .header .contact-link')];
const hero = document.querySelector('.hero');
const mediaMobile = matchMedia('(max-width: 700px)');

function abrirMenu(aberto) {
  menu.hidden = !aberto;
  botaoMenu.setAttribute('aria-expanded', String(aberto));
  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
}
botaoMenu.addEventListener('click', () => abrirMenu(menu.hidden));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) abrirMenu(false);
});
document.addEventListener('click', (event) => {
  if (!menu.hidden && !event.target.closest('.header')) abrirMenu(false);
});
document.addEventListener('focusin', (event) => {
  if (!menu.hidden && !event.target.closest('.header')) abrirMenu(false);
});
mediaMobile.addEventListener('change', () => abrirMenu(false));

const atalhos = {
  h: 'section-landing',
  1: 'section-about',
  2: 'section-skills',
  3: 'section-projects',
  4: 'section-contact',
};
document.addEventListener('keydown', (event) => {
  if (ficha.open) return;
  if (event.key === 'Escape' && !menu.hidden) {
    abrirMenu(false);
    botaoMenu.focus();
    return;
  }
  if (
    !event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.target.matches?.('input,textarea,select,[contenteditable]')
  )
    return;
  const secao = document.getElementById(atalhos[event.key.toLowerCase()]);
  if (!secao) return;
  event.preventDefault();
  abrirMenu(false);
  location.hash = secao.id;
  secao.setAttribute('tabindex', '-1');
  secao.focus({ preventScroll: true });
  secao.scrollIntoView();
});

function iniciarHabilidades() {
  const lab = document.querySelector('#skill-lab');
  lab.innerHTML = `<div class="skill-select"><label for="choose-skill">Área de atuação</label><select id="choose-skill">${habilidades.map((s, i) => `<option value="${i}">${escapar(s.nome)}</option>`).join('')}</select></div>
    <div class="skill-tabs" role="tablist" aria-label="Áreas de habilidade" aria-orientation="vertical">${habilidades.map((s, i) => `<button type="button" role="tab" id="skill-${i}" aria-controls="tools-${i}" data-index="${i}">${escapar(s.nome)} ${setas.ext}</button>`).join('')}</div>
    <div class="skill-panels">${habilidades
      .map((s, i) => {
        const projeto = projetos.find((p) => p.id === s.projeto);
        const itens = s.ferramentas
          .map((nome) => {
            const icone = logos[nome]
              ? `<img src="assets/icons/tech/${logos[nome]}.svg" width="21" height="21" alt="">`
              : '<i class="tool-dot" aria-hidden="true"></i>';
            return '<li>' + icone + escapar(nome) + '</li>';
          })
          .join('');
        return `<section class="skill-panel" role="tabpanel" id="tools-${i}" aria-label="${escapar(s.nome)}" tabindex="0" hidden>
        <span class="lab-symbol" aria-hidden="true">${s.icone ? icone(s.icone) : escapar(s.simbolo)}</span><h3>${escapar(s.nome)}</h3><p>${escapar(s.intro)}</p><ul class="tool-list">${itens}</ul>
        ${projeto ? `<a class="text-link" href="#projeto/${projeto.id}">Ver em ${escapar(projeto.nome)} ${setas.ext}</a>` : ''}
      </section>`;
      })
      .join('')}</div>`;
  const tabs = [...lab.querySelectorAll('[role=tab]')];
  const paineis = [...lab.querySelectorAll('[role=tabpanel]')];
  const seletor = lab.querySelector('select');
  function ativar(indice) {
    tabs.forEach((t, i) => {
      t.setAttribute('aria-selected', String(i === indice));
      t.tabIndex = i === indice ? 0 : -1;
      paineis[i].hidden = i !== indice;
    });
    seletor.value = String(indice);
  }
  lab.querySelector('.skill-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[role=tab]');
    if (tab) ativar(Number(tab.dataset.index));
  });
  lab.querySelector('.skill-tabs').addEventListener('keydown', (e) => {
    const atual = tabs.indexOf(e.target);
    const destino = {
      ArrowDown: (atual + 1) % tabs.length,
      ArrowUp: (atual + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    ativar(destino);
    tabs[destino].focus();
  });
  seletor.addEventListener('change', () => ativar(Number(seletor.value)));
  ativar(0);
}

let frameScroll = 0;
let atual = '';
function atualizarScroll() {
  frameScroll = 0;
  const y = window.scrollY;
  const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  document.documentElement.style.setProperty('--read', Math.min(1, Math.max(0, y / total)).toFixed(4));
  const referencia = Math.min(innerHeight * 0.36, 230);
  const alvo =
    y >= total - 2
      ? secoes.at(-1)
      : secoes.filter((s) => s.getBoundingClientRect().top <= referencia).at(-1) || secoes[0];
  if (alvo.id !== atual) {
    atual = alvo.id;
    linksMenu.forEach((a) => {
      if (a.hash === '#' + atual) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  if (!movimentoReduzido.matches && y <= hero.offsetHeight && !mediaMobile.matches) {
    hero.style.setProperty('--parallax', Math.min(y * 0.055, 22).toFixed(1) + 'px');
    hero.style.setProperty('--turn', Math.min(y * 0.014, 7).toFixed(1) + 'deg');
  }
}
function agendarScroll() {
  if (!frameScroll) frameScroll = requestAnimationFrame(atualizarScroll);
}
window.addEventListener('scroll', agendarScroll, { passive: true });
window.addEventListener('resize', agendarScroll);
new ResizeObserver(agendarScroll).observe(document.body);
if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas
        .filter((e) => e.isIntersecting)
        .forEach((e) => {
          e.target.classList.add('arrived');
          observador.unobserve(e.target);
        });
    },
    { threshold: 0.13 },
  );
  document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));
}

function configurarCursor() {
  const permitido = matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  );
  const cursor = document.querySelector('#cursor-follower');
  const retrato = document.querySelector('.hero-portrait');
  let x = 0,
    y = 0,
    cx = 0,
    cy = 0,
    frame = 0,
    inativo = 0;
  function esconder() {
    cursor.classList.remove('visible', 'over');
    cancelAnimationFrame(frame);
    clearTimeout(inativo);
    frame = 0;
    hero.style.removeProperty('--px');
    hero.style.removeProperty('--py');
  }
  function aproximar() {
    cx += (x - cx) * 0.34;
    cy += (y - cy) * 0.34;
    cursor.style.transform = `translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0)`;
    frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(aproximar) : 0;
  }
  function mover(e) {
    if (e.pointerType === 'touch' || ficha.open) return esconder();
    x = e.clientX;
    y = e.clientY;
    if (!cursor.classList.contains('visible')) {
      cx = x;
      cy = y;
    }
    cursor.classList.add('visible');
    cursor.classList.toggle('over', Boolean(e.target.closest('a,button,select,summary')));
    if (e.target.closest('.hero-portrait')) {
      const rect = retrato.getBoundingClientRect();
      hero.style.setProperty('--px', (((x - rect.left) / rect.width) * 10 - 5).toFixed(1) + 'px');
      hero.style.setProperty('--py', (((y - rect.top) / rect.height) * 8 - 4).toFixed(1) + 'px');
    }
    clearTimeout(inativo);
    inativo = setTimeout(esconder, 1400);
    if (!frame) frame = requestAnimationFrame(aproximar);
  }
  function conectar() {
    document.removeEventListener('pointermove', mover);
    esconder();
    if (permitido.matches) document.addEventListener('pointermove', mover, { passive: true });
  }
  retrato.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--px');
    hero.style.removeProperty('--py');
  });
  document.documentElement.addEventListener('pointerleave', esconder);
  window.addEventListener('blur', esconder);
  permitido.addEventListener('change', conectar);
  conectar();
}


(() => {
  const hero = document.querySelector("#body");

  if (!hero) return;

  const canvas = document.createElement("canvas");

  canvas.id = "hero-particles";
  canvas.setAttribute("aria-hidden", "true");

  hero.prepend(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  const config = {
    maxParticles: 300,
    density: 1000,
    minSpeed: 6,
    maxSpeed: 16,
    minSize: 0.45,
    maxSize: 1.6,
    mouseRadius: 200,
    repulsion: 4000,
    maxImpulse: 45,
    friction: 1,
    accent: "255, 149, 105",
    neutral: "235, 230, 224"
  };

  const reducedMotion = matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const random = (min, max) =>
    Math.random() * (max - min) + min;

  let width = 0;
  let height = 0;
  let particles = [];
  let frame = 0;
  let lastTime = 0;
  let visible = true;

  const mouse = {
    x: 0,
    y: 0,
    active: false,
    lastMove: 0
  };

  class Particle {
    constructor() {
      this.x = random(0, width);
      this.y = random(0, height);

      this.size = random(
        config.minSize,
        config.maxSize
      );

      this.speed = random(
        config.minSpeed,
        config.maxSpeed
      );

      this.angle = random(0, Math.PI * 2);
      this.phase = random(0, Math.PI * 2);
      this.turn = random(-0.15, 0.15);

      this.opacity = random(0.12, 0.48);

      this.color = Math.random() < 0.35
        ? config.accent
        : config.neutral;

      this.vx = 0;
      this.vy = 0;
      this.energy = 0;
    }

    update(time, dt) {
      this.angle += (
        this.turn +
        Math.sin(time * 0.0005 + this.phase) * 0.3
      ) * dt;

      const driftX = Math.cos(this.angle) * this.speed;
      const driftY = Math.sin(this.angle) * this.speed;

      let proximity = 0;

      if (mouse.active) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const distance = Math.hypot(dx, dy);

        // A força desaparece quando o cursor para
        const idle = time - mouse.lastMove;

        const influence = Math.max(
          0,
          Math.min(1, (550 - idle) / 400)
        );

        if (distance < config.mouseRadius) {
          proximity = (
            1 - distance / config.mouseRadius
          ) * influence;

          const force =
            proximity ** 2 * config.repulsion;

          const angle = distance > 0
            ? Math.atan2(dy, dx)
            : this.angle;

          this.vx += Math.cos(angle) * force * dt;
          this.vy += Math.sin(angle) * force * dt;
        }
      }

      const damping = Math.exp(-config.friction * dt);

      this.vx *= damping;
      this.vy *= damping;

      const impulse = Math.hypot(this.vx, this.vy);

      if (impulse > config.maxImpulse) {
        this.vx *= config.maxImpulse / impulse;
        this.vy *= config.maxImpulse / impulse;
      }

      this.x += (driftX + this.vx) * dt;
      this.y += (driftY + this.vy) * dt;

      // Transição suave da luminosidade
      this.energy += (proximity - this.energy)
        * (1 - Math.exp(-5 * dt));

      // Reentrada contínua pelas extremidades
      const margin = 10;

      if (this.x < -margin) this.x = width + margin;
      if (this.x > width + margin) this.x = -margin;

      if (this.y < -margin) this.y = height + margin;
      if (this.y > height + margin) this.y = -margin;
    }

    draw(time) {
      const pulse = 0.85 + Math.sin(
        time * 0.001 + this.phase
      ) * 0.15;

      const opacity = Math.min(
        0.85,
        this.opacity * pulse + this.energy * 0.4
      );

      if (this.energy > 0.02) {
        ctx.beginPath();

        ctx.arc(
          this.x,
          this.y,
          this.size * 3,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(${config.accent}, ${this.energy * 0.12})`;

        ctx.fill();
      }

      ctx.beginPath();

      ctx.arc(
        this.x,
        this.y,
        this.size + this.energy * 0.4,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(${this.color}, ${opacity})`;

      ctx.fill();
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;

    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amount = Math.min(
      config.maxParticles,
      Math.floor(width * height / config.density)
    );

    particles = Array.from(
      { length: amount },
      () => new Particle()
    );
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    const rect = canvas.getBoundingClientRect();

    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;

    mouse.active = true;
    mouse.lastMove = performance.now();
  }, { passive: true });

  function resetMouse() {
    mouse.active = false;
  }

  hero.addEventListener("pointerleave", resetMouse);
  window.addEventListener("blur", resetMouse);

  window.addEventListener("scroll", resetMouse, {
    passive: true
  });

  function animate(time) {
    const dt = lastTime
      ? Math.min((time - lastTime) / 1000, 0.05)
      : 0;

    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      particle.update(time, dt);
      particle.draw(time);
    });

    frame = requestAnimationFrame(animate);
  }

function syncAnimation() {
  const shouldRun =
      visible &&
      !document.hidden &&
      !reducedMotion.matches;

    if (shouldRun && !frame) {
      lastTime = 0;
      frame = requestAnimationFrame(animate);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      resetMouse();
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(hero);

  new ResizeObserver(resize).observe(hero);

  document.addEventListener(
    "visibilitychange",
    syncAnimation
  );

  reducedMotion.addEventListener(
    "change",
    syncAnimation
  );

  resize();
  syncAnimation();
})();

iniciarHabilidades();
configurarCursor();
agendarScroll();
