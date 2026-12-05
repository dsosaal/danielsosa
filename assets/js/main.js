/* Título de la portada: se escribe letra por letra.
   Sin JavaScript, o con las animaciones del equipo desactivadas, el título se ve completo. */
(function () {
  var titulo = document.getElementById('titulo');
  if (!titulo) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var seleccion = document.getElementById('seleccion');
  var despues = document.querySelectorAll('[data-after]');
  var letras = [];

  titulo.querySelectorAll('[data-type]').forEach(function (parte) {
    var texto = parte.textContent;
    parte.textContent = '';
    for (var i = 0; i < texto.length; i++) {
      var letra = document.createElement('span');
      letra.className = 'ch';
      letra.setAttribute('aria-hidden', 'true');
      letra.textContent = texto[i];
      parte.appendChild(letra);
      letras.push(letra);
    }
  });
  if (!letras.length) return;

  titulo.classList.add('escribiendo');
  var paso = 55;
  var total = letras.length * paso + 400;

  if (seleccion) { seleccion.style.animation = 'none'; seleccion.style.opacity = '0'; }
  despues.forEach(function (el) {
    el.style.animationDelay = (total / 1000 + 0.5 + parseFloat(el.getAttribute('data-after') || 0)) + 's';
  });

  var cursor = document.createElement('span');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  titulo.appendChild(cursor);

  function colocar(letra, alFinal) {
    var r = letra.getBoundingClientRect();
    var t = titulo.getBoundingClientRect();
    cursor.style.left = ((alFinal ? r.right : r.left) - t.left + (alFinal ? 6 : -6)) + 'px';
    cursor.style.top = (r.top - t.top + r.height * 0.14) + 'px';
    cursor.style.height = (r.height * 0.72) + 'px';
  }

  var i = 0;
  function escribir() {
    if (i < letras.length) {
      letras[i].classList.add('on');
      colocar(letras[i], true);
      i++;
      setTimeout(escribir, paso);
    } else {
      titulo.classList.remove('escribiendo');
      if (seleccion) {
        seleccion.style.animation = '';
        seleccion.style.animationDelay = '0.15s';
        seleccion.style.opacity = '';
      }
      setTimeout(function () { cursor.classList.add('fin'); }, 1800);
    }
  }

  colocar(letras[0], false);
  setTimeout(escribir, 400);
  window.addEventListener('resize', function () {
    if (i > 0) colocar(letras[Math.min(i, letras.length) - 1], true);
  });
})();

/* Carruseles en celular: un pequeño vaivén la primera vez que se ven,
   para indicar que se pueden deslizar. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var movil = window.matchMedia('(max-width: 720px)');
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting || !movil.matches) return;
      var c = e.target;
      obs.unobserve(c);
      if (c.scrollWidth <= c.clientWidth + 4 || c.scrollLeft > 0) return;
      setTimeout(function () {
        c.classList.add('asoma');
        setTimeout(function () { c.classList.remove('asoma'); }, 1300);
      }, 300);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.carrusel').forEach(function (c) { obs.observe(c); });
})();
