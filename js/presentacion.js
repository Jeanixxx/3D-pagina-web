// Avanza sola y vuelve a empezar. Teclas: flechas, espacio (pausa) y F (pantalla completa).
const laminas = [...document.querySelectorAll('.lamina')];
const pausa = document.getElementById('pausa');
let actual = 0, timer, enPausa = false, candado;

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
  const segundos = laminas[actual].querySelector('.packs, video') ? 14 : 8;
  if (!enPausa) timer = setTimeout(() => mostrar(actual + 1), segundos * 1000);
}

function alternarPausa() {
  enPausa = !enPausa;
  pausa.textContent = enPausa ? 'Continuar' : 'Pausar';
  pausa.setAttribute('aria-pressed', enPausa);
  const video = laminas[actual].querySelector('video');
  if (enPausa) video?.pause(); else video?.play().catch(() => {});
  programar();
}

// Evita que la pantalla se apague en el puesto; el navegador suelta el candado al cambiar de pestaña.
const despierta = async () => { try { candado = await navigator.wakeLock?.request('screen'); } catch { candado = null; } };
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

mostrar(0);
despierta();
