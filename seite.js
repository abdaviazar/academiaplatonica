// Zeitleiste, Bilder und Euklid-Figur auf der Seite "Tagungen".
// Ohne dieses Skript bleibt die Seite lesbar; Bilder öffnen sich dann einzeln.
(function () {
  'use strict';

  // Zeitleiste: Ort und Datum der angezeigten Tagung; auf dem Telefon rechts beginnen
  var anzeige = document.querySelector('.anzeige');
  var rollen = document.querySelector('.rollen');
  if (rollen) rollen.scrollLeft = rollen.scrollWidth;
  if (anzeige) {
    var ruhe = anzeige.textContent;
    document.querySelectorAll('.zeit a').forEach(function (a) {
      var zeigen = function () { anzeige.textContent = a.getAttribute('aria-label'); };
      var ruhen = function () { anzeige.textContent = ruhe; };
      a.addEventListener('mouseenter', zeigen);
      a.addEventListener('focus', zeigen);
      a.addEventListener('mouseleave', ruhen);
      a.addEventListener('blur', ruhen);
    });
  }

  // Bilder: Klick vergrößert das Bild in der Zeile, zweiter Klick oder Escape schließt es
  var offen = null;
  function schliessen(zurueck) {
    if (!offen) return;
    var o = offen;
    offen = null;
    o.knopf.remove();
    o.zeile.classList.remove('offen');
    if (zurueck) o.foto.focus({ preventScroll: true });
  }
  document.querySelectorAll('.foto').forEach(function (foto) {
    foto.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      schliessen(false);
      var zeile = foto.closest('li');
      var klein = foto.querySelector('img');
      var bild = document.createElement('img');
      bild.src = foto.href;
      bild.alt = klein.alt;
      bild.width = foto.dataset.breite;
      bild.height = foto.dataset.hoehe;
      var knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'gross';
      knopf.style.maxWidth = foto.dataset.breite + 'px';
      knopf.setAttribute('aria-label', foto.dataset.schliessen);
      knopf.appendChild(bild);
      knopf.addEventListener('click', function () { schliessen(true); });
      knopf.addEventListener('keydown', function (t) { if (t.key === 'Escape') schliessen(true); });
      zeile.appendChild(knopf);
      zeile.classList.add('offen');
      offen = { knopf: knopf, zeile: zeile, foto: foto };
      knopf.focus({ preventScroll: true });
    });
  });

  // Euklid: auf dem Telefon zeigt ein Tippen die Inschrift
  document.querySelectorAll('.euklid').forEach(function (b) {
    b.addEventListener('click', function () { b.classList.toggle('an'); });
    b.addEventListener('mouseleave', function () { b.classList.remove('an'); });
  });
})();
