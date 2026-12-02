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

/* ============ Guía para elegir consulta ============ */
const TOPICS = [
  ['Una decisión o duda concreta','decision'],
  ['Amor y relaciones','amor'],
  ['Mi camino y mis próximos pasos','camino'],
  ['Mi año que viene','anio'],
  ['Extraño a un ser querido que partió','duelo'],
];
const RESULTS = {
  decision: ['Tarot express','Una pregunta concreta merece una respuesta clara y breve.'],
  amor:     ['Consulta de pareja y amor','Un espacio para mirar tus vínculos con calma y sin falsas promesas.'],
  camino:   ['Lectura de tarot completa','Una mirada amplia sobre amor, trabajo y camino personal.'],
  anio:     ['Lectura anual','Un mapa de los próximos meses para que los recibas con más claridad.'],
  duelo:    ['Sesión de mediumnidad','Un momento de respeto y contención para quien extraña a alguien que partió.'],
  audio:    ['Lectura por audio','Envías tu consulta y recibes tu lectura en audio, para escuchar a tu ritmo.'],
};
const quiz = document.getElementById('quiz');
let topic = null;
function quizStep1() {
  topic = null;
  quiz.innerHTML = '<p class="step">Pregunta 1 de 2</p><p class="q">¿Qué te trae por aquí?</p><div class="opts"></div>';
  const box = quiz.querySelector('.opts');
  TOPICS.forEach(([label, key]) => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = label;
    b.onclick = () => { topic = key; key === 'duelo' ? quizResult('duelo') : quizStep2(); };
    box.appendChild(b);
  });
}
function quizStep2() {
  quiz.innerHTML = '<p class="step">Pregunta 2 de 2</p><p class="q">¿Cómo prefieres recibir tu consulta?</p><div class="opts"></div><button class="link" id="q-back">← Volver</button>';
  const box = quiz.querySelector('.opts');
  [['En vivo, conversando','vivo'],['Por audio, a mi ritmo','audio']].forEach(([label, mode]) => {
    const b = document.createElement('button'); b.className = 'opt'; b.textContent = label;
    b.onclick = () => quizResult(mode === 'audio' ? 'audio' : topic);
    box.appendChild(b);
  });
  document.getElementById('q-back').onclick = quizStep1;
}
function quizResult(key) {
  const [name, why] = RESULTS[key];
  quiz.innerHTML = `<div class="result"><p class="step">Te recomiendo</p><h3>${name}</h3><p>${why}</p>
    <div class="cta-row"><a href="#reservar" class="btn" id="q-book">Reservar esta consulta</a></div>
    <button class="link" id="q-again">Volver a empezar</button>
    <p class="note">Esta guía solo te orienta para elegir un servicio. No es una lectura ni una predicción.</p></div>`;
  document.getElementById('q-book').onclick = () => { document.getElementById('f-service').value = name; };
  document.getElementById('q-again').onclick = quizStep1;
}
quizStep1();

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
    `Modalidad: ${v('f-mode')}.`,
    v('f-when') && `Horario preferido: ${v('f-when')}.`,
    v('f-msg') && `Contexto: ${v('f-msg')}`,
  ].filter(Boolean).join('\n');
  window.open(`${waBase}?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
});

/* ============ Cielo estrellado ============ */
(function () {
  const c = document.getElementById('stars'), x = c.getContext('2d');
  let w, h, stars, shoot = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() {
    w = c.width = innerWidth; h = c.height = innerHeight;
    stars = Array.from({length: Math.min(220, Math.floor(w * h / 7000))}, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .2,
      p: Math.random() * 6.28, s: Math.random() * .02 + .005
    }));
  }
  function draw() {
    x.clearRect(0, 0, w, h);
    stars.forEach(s => {
      s.p += s.s;
      x.globalAlpha = .35 + .65 * Math.abs(Math.sin(s.p));
      x.fillStyle = '#f4dba3';
      x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.28); x.fill();
    });
    if (!reduce) {
      if (!shoot && Math.random() < .004) shoot = {x: Math.random() * w * .8, y: Math.random() * h * .4, vx: 6 + Math.random() * 4, vy: 3 + Math.random() * 2, l: 1};
      if (shoot) {
        x.globalAlpha = shoot.l; x.strokeStyle = '#f4dba3'; x.lineWidth = 1.6;
        x.beginPath(); x.moveTo(shoot.x, shoot.y); x.lineTo(shoot.x - shoot.vx * 9, shoot.y - shoot.vy * 9); x.stroke();
        shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.l -= .012;
        if (shoot.l <= 0) shoot = null;
      }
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
