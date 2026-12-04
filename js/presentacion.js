// Avanza sola y vuelve a empezar. Teclas: flechas, espacio (pausa) y F (pantalla completa).
const laminas = [...document.querySelectorAll('.lamina')];
const pausa = document.getElementById('pausa');
const avance = document.querySelector('.avance');
let actual = 0, timer, enPausa = false, reposo;

function mostrar(n) {
  laminas[actual].classList.remove('activa');
  laminas[actual].querySelector('video')?.pause();
  actual = (n + laminas.length) % laminas.length;
  laminas[actual].classList.add('activa');
  document.getElementById('numero').textContent = `${actual + 1} de ${laminas.length}`;
  const video = laminas[actual].querySelector('video');
  if (video && !enPausa) { video.currentTime = 0; video.play().catch(() => {}); }
  programar();
}

function programar() {
  clearTimeout(timer);
  // Las láminas con mucho texto se quedan más tiempo.
  const segundos = laminas[actual].matches('.cine, .paquetes-p') ? 13 : 8;
  // La barra de abajo vuelve a empezar con cada lámina.
  avance.style.setProperty('--dura', `${segundos}s`);
  avance.style.animationName = 'none';
  void avance.offsetWidth;
  avance.style.animationName = '';
  if (!enPausa) timer = setTimeout(() => mostrar(actual + 1), segundos * 1000);
}

function alternarPausa() {
  enPausa = !enPausa;
  document.body.classList.toggle('pausado', enPausa);
  pausa.textContent = enPausa ? 'Continuar' : 'Pausar';
  pausa.setAttribute('aria-pressed', enPausa);
  const video = laminas[actual].querySelector('video');
  if (enPausa) video?.pause(); else video?.play().catch(() => {});
  programar();
}

// Evita que la pantalla se apague en el puesto; el navegador suelta el candado al cambiar de pestaña.
const despierta = () => navigator.wakeLock?.request('screen').catch(() => {});
document.addEventListener('visibilitychange', () => { if (!document.hidden) despierta(); });

function pantallaCompleta() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
  despierta();
}

document.getElementById('anterior').onclick = () => mostrar(actual - 1);
document.getElementById('siguiente').onclick = () => mostrar(actual + 1);
document.getElementById('completa').onclick = pantallaCompleta;
document.getElementById('completa').hidden = !document.documentElement.requestFullscreen;
pausa.onclick = alternarPausa;
// Tocar la lámina: mitad izquierda regresa, mitad derecha avanza.
document.querySelector('main').addEventListener('click', (e) => mostrar(actual + (e.clientX < innerWidth / 2 ? -1 : 1)));
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') mostrar(actual + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') mostrar(actual - 1);
  else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); alternarPausa(); }
  else if (e.key.toLowerCase() === 'f') pantallaCompleta();
});

// Sin tocar nada durante 3 segundos, se esconden los controles.
function activo() {
  document.body.classList.remove('quieto');
  clearTimeout(reposo);
  reposo = setTimeout(() => { if (!enPausa) document.body.classList.add('quieto'); }, 3000);
}
for (const tipo of ['pointermove', 'pointerdown', 'keydown']) addEventListener(tipo, activo);
activo();
mostrar(0);
despierta();
