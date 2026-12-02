/* ============ CONFIGURACIÓN (editar con los datos reales) ============ */
const CONFIG = {
  nombre: 'Adriana Feroglio',
  whatsapp: '5490000000000',          // código de país + número, sin + ni espacios
  instagram: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
};

/* ============ Textos y enlaces desde CONFIG ============ */
document.querySelectorAll('[data-cfg]').forEach(el => el.textContent = CONFIG[el.dataset.cfg]);
const waBase = `https://wa.me/${CONFIG.whatsapp}`;
document.getElementById('wa-float').href = `${waBase}?text=${encodeURIComponent('Hola, quiero hacer una consulta.')}`;
document.querySelectorAll('[data-link]').forEach(a => {
  a.href = a.dataset.link === 'whatsapp' ? waBase : CONFIG[a.dataset.link];
});
document.getElementById('year').textContent = new Date().getFullYear();

/* ============ Menú y barra ============ */
const nav = document.getElementById('nav'), menu = document.getElementById('menu'), burger = document.getElementById('burger');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), {passive:true});
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* ============ Aparecer al hacer scroll ============ */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ============ Elegir servicio desde las tarjetas ============ */
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
  document.getElementById('f-service').value = a.dataset.service;
}));

/* ============ Reserva por WhatsApp ============ */
document.getElementById('booking').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const err = document.getElementById('f-error');
  if (!v('f-name') || !v('f-service')) { err.textContent = 'Por favor completa tu nombre y el servicio.'; return; }
  if (!document.getElementById('f-age').checked) { err.textContent = 'Debes confirmar que eres mayor de 18 años.'; return; }
  err.textContent = '';
  const lines = [
    `Hola, soy ${v('f-name')}. Quiero reservar: ${v('f-service')}.`,
    'Modalidad: videollamada.',
    v('f-when') && `Horario preferido: ${v('f-when')}.`,
    v('f-msg') && `Contexto: ${v('f-msg')}`,
  ].filter(Boolean).join('\n');
  window.open(`${waBase}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
});

/* ============ Cielo estrellado + lluvia de estrellas ============ */
(function () {
  const c = document.getElementById('stars'), x = c.getContext('2d');
  let w, h, stars, glitter, meteors = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TINTS = ['#fff3cf', '#ffffff', '#ffd6f0', '#cfe0ff', '#ffe08a'];
  function newGlitter(init) {
    return {x: Math.random() * w, y: init ? Math.random() * h : -12, v: .5 + Math.random() * 1.1,
      r: 2 + Math.random() * 4, p: Math.random() * 6.28, sw: .3 + Math.random() * .8, t: TINTS[(Math.random() * TINTS.length) | 0]};
  }
  function size() {
    w = c.width = innerWidth; h = c.height = innerHeight;
    stars = Array.from({length: Math.min(320, Math.floor(w * h / 4500))}, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + .3,
      p: Math.random() * 6.28, s: Math.random() * .03 + .008, t: TINTS[(Math.random() * TINTS.length) | 0]
    }));
    glitter = Array.from({length: Math.min(55, Math.floor(w / 12))}, () => newGlitter(true));
  }
  function star4(cx, cy, r) {
    x.beginPath(); x.moveTo(cx, cy - r);
    x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r);
    x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill();
  }
  function draw() {
    x.clearRect(0, 0, w, h);
    stars.forEach(s => {
      s.p += s.s; x.globalAlpha = .4 + .6 * Math.abs(Math.sin(s.p)); x.fillStyle = s.t;
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.28); x.fill();
    });
    glitter.forEach((g, i) => {
      if (!reduce) { g.y += g.v; g.p += .03; g.x += Math.sin(g.p) * g.sw; }
      if (g.y > h + 12) glitter[i] = newGlitter(false);
      x.globalAlpha = .55 + .45 * Math.abs(Math.sin(g.p * 1.7)); x.fillStyle = g.t;
      x.shadowColor = '#ffd77a'; x.shadowBlur = 10; star4(g.x, g.y, g.r); x.shadowBlur = 0;
    });
    if (!reduce) {
      if (meteors.length < 3 && Math.random() < .02) meteors.push({x: Math.random() * w, y: -10 + Math.random() * h * .3, vx: 5 + Math.random() * 5, vy: 3 + Math.random() * 3, l: 1});
      meteors = meteors.filter(m => {
        const tx = m.x - m.vx * 12, ty = m.y - m.vy * 12;
        const gr = x.createLinearGradient(m.x, m.y, tx, ty); gr.addColorStop(0, '#fff'); gr.addColorStop(1, 'rgba(255,215,122,0)');
        x.globalAlpha = m.l; x.strokeStyle = gr; x.lineWidth = 2.4; x.beginPath(); x.moveTo(m.x, m.y); x.lineTo(tx, ty); x.stroke();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(m.x, m.y, 2.2, 0, 6.28); x.fill();
        m.x += m.vx; m.y += m.vy; m.l -= .008; return m.l > 0 && m.x < w + 40 && m.y < h + 40;
      });
      requestAnimationFrame(draw);
    }
  }
  addEventListener('resize', size); size(); draw();
})();

/* ============ Brillos que siguen al mouse ============ */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let last = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const t = performance.now(); if (t - last < 60) return; last = t;
    const s = document.createElement('span'); s.className = 'spark';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.setProperty('--dx', (Math.random() * 40 - 20) + 'px');
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  }, {passive: true});
}
