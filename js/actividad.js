/* Actividad: quiz de Wayground dentro del portal, con el mismo formato que "Práctica o simulación"
   (caso para resolver, quiz integrado, misiones y consejo). Se abre sobre la misma página. */
(function () {
  var URL_QUIZ = 'https://wayground.com/embed/quiz/6b1ae9b1509706e587c69351';
  var MIS = [
    ['Responde el quiz', 'lee cada pregunta con calma y elige una opción en el cuadro del juego.', 'al responder, el quiz te muestra al instante si acertaste.'],
    ['Aplica lo que aprendiste', 'antes de elegir, piensa qué tema usa la pregunta: movimiento (Cinemática), fuerzas y leyes de Newton (Dinámica) o equilibrio y momentos (Estática).', 'casi todas las preguntas se resuelven con una fórmula o idea del Contenido.'],
    ['Repasa lo que falles', 'si te equivocas, vuelve al Contenido del tema, repásalo y luego juega otra vez.', 'cada tema trae ejemplos parecidos a las preguntas del quiz.']
  ];
  var css = '' +
    '#act-ov{position:fixed;inset:0;z-index:2000;display:none;overflow:auto;padding:18px;background:rgba(11,37,89,.78)}' +
    '#act-ov.on{display:block}' +
    '#act-box{width:min(1180px,100%);margin:0 auto;border-radius:20px;background:#F7F9FD;border:3px solid #E0A526;box-shadow:0 24px 60px rgba(0,0,0,.45);font-family:"Source Sans 3",sans-serif;color:#1F2E4D}' +
    '#act-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;border-radius:17px 17px 0 0;background:#0B2559;color:#fff}' +
    '#act-bar strong{font:700 20px "Josefin Sans","Source Sans 3",sans-serif;letter-spacing:.04em}' +
    '#act-x{min-height:44px;padding:0 18px;border:2px solid #E0A526;border-radius:999px;background:#E0A526;color:#0B2559;font:700 16px "Source Sans 3",sans-serif;cursor:pointer}' +
    '#act-in{padding:22px 24px 26px}' +
    '.act-kick{margin:0 0 4px;font:700 15px "Source Sans 3",sans-serif;letter-spacing:.12em;color:#8A6A12}' +
    '.act-h{margin:0 0 14px;font:700 34px/1.15 "Josefin Sans","Source Sans 3",sans-serif;color:#0B2559}' +
    '.act-caso{margin:0 0 20px;padding:18px 22px;border:2px solid #F1D488;border-left:8px solid #E0A526;border-radius:16px;background:#FEF7E4}' +
    '.act-caso h3{margin:0 0 8px;font:700 26px/1.2 "Josefin Sans","Source Sans 3",sans-serif;color:#0B2559}' +
    '.act-caso p{margin:0 0 10px;font-size:18px;line-height:1.55}' +
    '.act-tarea{margin:0!important;padding:10px 14px;border-radius:10px;background:#fff;border:2px dashed #C9A04A}' +
    '.act-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(300px,1fr);gap:20px;align-items:start}' +
    '.act-card{padding:16px;border-radius:16px;background:#0B2559}' +
    '.act-tag{display:inline-block;padding:4px 12px;border-radius:999px;background:#E0A526;color:#0B2559;font:700 13px "Source Sans 3",sans-serif;letter-spacing:.06em}' +
    '.act-card h3{margin:8px 0 10px;font:700 24px "Josefin Sans","Source Sans 3",sans-serif;color:#fff}' +
    '.act-wrap{overflow:hidden;border-radius:12px;border:3px solid #E0A526;background:#fff}' +
    '.act-wrap iframe{display:block;width:100%;height:560px;border:0}' +
    '.act-note{margin:10px 0 0;font-size:14px;color:#D5DCEC}' +
    '.act-mis{padding:18px;border:2px solid #0B2559;border-radius:16px;background:#fff;position:sticky;top:8px}' +
    '.act-mis h3{margin:0 0 12px;font:700 24px "Josefin Sans","Source Sans 3",sans-serif;color:#0B2559}' +
    '.act-mis ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:10px}' +
    '.act-mis li{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:#EEF4FD}' +
    '.act-n{flex:none;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#E0A526;color:#0B2559;font-weight:700}' +
    '.act-t{flex:1;min-width:0;font-size:15px;line-height:1.4}.act-t strong{display:block;font-size:18px;color:#0B2559}' +
    '.act-t b{color:#1E4DB7}.act-t .o b{color:#14532D}.act-t span{display:block;margin-top:4px}' +
    '.act-chk{flex:none;width:28px;height:28px;border:3px solid #0B2559;border-radius:8px;background:#fff;cursor:pointer;padding:0;color:#0B2559;font:700 18px/1 sans-serif}' +
    '.act-chk.on{background:#E0A526}.act-chk.on::after{content:"✓"}' +
    '.act-meter{height:14px;margin:12px 0 6px;border:2px solid #C9D1E4;border-radius:999px;background:#fff;overflow:hidden}' +
    '.act-meter i{display:block;height:100%;width:0;background:#F6C453;transition:width .25s}' +
    '.act-count{margin:0 0 10px;font-size:15px;font-weight:700;color:#0B2559}' +
    '.act-guia{padding:12px 14px;border-radius:12px;background:#EEF4FD;border-left:5px solid #2F6FDE}' +
    '.act-guia strong{display:block;margin-bottom:4px;font-size:14px;letter-spacing:.06em;text-transform:uppercase;color:#1E4DB7}' +
    '.act-guia p{margin:0;font-size:15px;line-height:1.4}' +
    '@media (max-width:900px){.act-grid{grid-template-columns:1fr}.act-mis{position:static}.act-wrap iframe{height:480px}}';
  var done = [false, false, false];
  function html() {
    var lis = MIS.map(function (m, i) {
      return '<li><span class="act-n">' + (i + 1) + '</span><span class="act-t"><strong>' + m[0] + '</strong><span><b>Haz:</b> ' + m[1] + '</span><span class="o"><b>Observa:</b> ' + m[2] + '</span></span>' +
        '<button type="button" class="act-chk" role="checkbox" aria-checked="false" data-i="' + i + '" aria-label="Misión ' + (i + 1) + ' completada: ' + m[0] + '"></button></li>';
    }).join('');
    return '<div id="act-bar"><strong>ACTIVIDAD</strong><button type="button" id="act-x">✕ Cerrar</button></div><div id="act-in">' +
      '<p class="act-kick">ACTIVIDAD</p><h2 class="act-h">Quiz interactivo de Mecánica Clásica</h2>' +
      '<article class="act-caso"><p class="act-kick">CASO PARA RESOLVER</p><h3>¿Qué tanto aprendiste de fuerzas y movimiento?</h3>' +
      '<p>Ahora vas a <strong>poner a prueba</strong> lo que aprendiste en <strong>Cinemática, Dinámica y Estática</strong> con un <strong>quiz interactivo de Wayground</strong>, aquí mismo en el portal, sin cambiar de página.</p>' +
      '<p class="act-tarea"><strong>Tu tarea:</strong> hacer las 3 misiones de la derecha mientras juegas el quiz del cuadro de la izquierda.</p></article>' +
      '<div class="act-grid"><section class="act-card" aria-labelledby="act-qh"><span class="act-tag">ACTIVIDAD · WAYGROUND</span><h3 id="act-qh">Quiz de Mecánica Clásica</h3>' +
      '<div class="act-wrap"><iframe src="' + URL_QUIZ + '" title="Quiz de Wayground" loading="lazy" allowfullscreen allow="fullscreen; clipboard-write"></iframe></div>' +
      '<p class="act-note">Gratis · funciona en computadora y tableta. Desplázate dentro del cuadro para ver todas las preguntas.</p></section>' +
      '<aside class="act-mis" aria-label="Misiones de la actividad"><h3>Tus 3 misiones</h3><ul>' + lis + '</ul><div class="act-meter" aria-hidden="true"><i id="act-m"></i></div><p class="act-count" id="act-c">0 de 3 misiones completadas</p>' +
      '<div class="act-guia"><strong>Consejo</strong><p>Si no recuerdas algo, cierra esta ventana, repasa el Contenido del tema y vuelve cuando quieras. Marca cada misión al terminarla.</p></div></aside></div></div>';
  }
  function upd() {
    var n = done.filter(Boolean).length;
    document.getElementById('act-m').style.width = Math.round(100 * n / 3) + '%';
    document.getElementById('act-c').textContent = n + ' de 3 misiones completadas';
  }
  function build() {
    if (document.getElementById('act-ov')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var ov = document.createElement('div'); ov.id = 'act-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Actividad: quiz interactivo');
    ov.innerHTML = '<div id="act-box">' + html() + '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) { close(); return; }
      var b = e.target.closest ? e.target.closest('.act-chk') : null;
      if (b) { var i = +b.getAttribute('data-i'); done[i] = !done[i]; b.classList.toggle('on', done[i]); b.setAttribute('aria-checked', done[i] ? 'true' : 'false'); upd(); }
      if (e.target.id === 'act-x') close();
    });
  }
  function open() { build(); var ov = document.getElementById('act-ov'); ov.classList.add('on'); ov.scrollTop = 0; document.body.style.overflow = 'hidden'; document.getElementById('act-x').focus(); }
  function close() { var ov = document.getElementById('act-ov'); if (!ov) return; ov.classList.remove('on'); document.body.style.overflow = ''; }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a,button') : null;
    if (!el || el.closest('#act-ov')) return;
    if ((el.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase() === 'ACTIVIDAD') { e.preventDefault(); e.stopPropagation(); open(); }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
