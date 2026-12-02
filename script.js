/* ============ CONFIGURACIÓN (editar con los datos reales) ============ */
const CONFIG = {
  nombre: 'Nombre de la Tarotista',
  whatsapp: '5490000000000',          // código de país + número, sin + ni espacios
  instagram: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
};

/* ============ Cartas (Arcanos Mayores) ============ */
const ARCANOS = [
  ['0','El Loco','☀','Un nuevo comienzo te llama. Confía, da el paso aunque no veas todo el camino.'],
  ['I','El Mago','✦','Tienes los recursos que necesitas. Hoy es buen día para pasar de la idea a la acción.'],
  ['II','La Sacerdotisa','☾','Escucha tu intuición y el silencio. La respuesta ya está dentro de ti.'],
  ['III','La Emperatriz','❀','Abundancia, creatividad y cuidado. Nutre lo que quieres que crezca.'],
  ['IV','El Emperador','♜','Orden, estructura y límites sanos. Pon bases firmes antes de avanzar.'],
  ['V','El Hierofante','☩','Busca consejo en quien sabe y en tus valores. Aprender te da paz hoy.'],
  ['VI','Los Enamorados','♡','Una elección del corazón. Sé coherente entre lo que sientes y lo que haces.'],
  ['VII','El Carro','➤','Determinación y avance. Dirige tus energías hacia una sola meta.'],
  ['VIII','La Fuerza','∞','La verdadera fuerza es la calma. Con paciencia y ternura lograrás más.'],
  ['IX','El Ermitaño','☆','Un momento para ir hacia adentro. La pausa te trae claridad.'],
  ['X','La Rueda de la Fortuna','☸','Las cosas cambian y un ciclo se mueve a tu favor. Mantente flexible.'],
  ['XI','La Justicia','⚖','Equilibrio y verdad. Lo que siembras con honestidad vuelve a ti.'],
  ['XII','El Colgado','⚓','Mira desde otro ángulo. Soltar el control abre una nueva comprensión.'],
  ['XIII','La Muerte','❖','Algo termina para que algo mejor nazca. Transformación, no pérdida.'],
  ['XIV','La Templanza','≈','Armonía y medida. Busca el punto medio y avanza sin prisa.'],
  ['XV','El Diablo','⛓','Revisa lo que te ata: hábitos, miedos o vínculos. Reconocerlo ya te libera.'],
  ['XVI','La Torre','⚡','Una sacudida derriba lo que no era sólido. Después viene espacio para reconstruir mejor.'],
  ['XVII','La Estrella','★','Esperanza y sanación. Vienen días más luminosos, sigue confiando.'],
  ['XVIII','La Luna','☽','No todo es lo que parece. Atiende tus sueños y no decidas desde el miedo.'],
  ['XIX','El Sol','☼','Alegría, vitalidad y éxito. Permítete disfrutar y brillar.'],
  ['XX','El Juicio','♬','Un llamado a renacer. Es momento de perdonar y responder a tu propósito.'],
  ['XXI','El Mundo','◍','Cierre de un ciclo con logro y plenitud. Celebra lo recorrido.'],
];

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

/* ============ Carta del día ============ */
const spread = document.getElementById('spread'), reading = document.getElementById('reading'), again = document.getElementById('again');
function deal() {
  spread.innerHTML = ''; reading.innerHTML = ''; again.classList.add('hidden');
  const deck = [...ARCANOS].sort(() => Math.random() - .5).slice(0, 3);
  deck.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'tcard'; b.setAttribute('aria-label', `Carta ${i + 1}, boca abajo`);
    b.innerHTML = `<span class="face back">✦</span>
      <span class="face front"><span class="num">${c[0]}</span><span class="sym">${c[2]}</span><span class="nm">${c[1]}</span></span>`;
    b.addEventListener('click', () => {
      spread.querySelectorAll('.tcard').forEach(t => { if (t !== b) t.classList.add('dim'); });
      b.classList.add('flipped');
      setTimeout(() => {
        reading.innerHTML = `<div class="box"><h3>${c[1]}</h3><p>${c[3]}</p>
          <small>Mensaje de orientación general. Para una lectura personal sobre tu situación, <a href="#reservar" style="color:var(--gold);text-decoration:underline">reserva una consulta</a>.</small></div>`;
        again.classList.remove('hidden');
      }, 700);
    }, {once:true});
    spread.appendChild(b);
  });
}
again.addEventListener('click', deal);
deal();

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
  let w, h, stars;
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
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener('resize', size); size(); draw();
})();
