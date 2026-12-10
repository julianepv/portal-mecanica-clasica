/* Actividad: abre el quiz de Wayground en una ventana sobre la misma página (sin cambiar de página). */
(function () {
  var URL_QUIZ = 'https://wayground.com/embed/quiz/6b1ae9b1509706e587c69351';
  var css = '' +
    '#act-ov{position:fixed;inset:0;z-index:2000;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(11,37,89,.72)}' +
    '#act-ov.on{display:flex}' +
    '#act-box{display:flex;flex-direction:column;width:min(1100px,100%);height:min(88vh,900px);overflow:hidden;border-radius:18px;background:#fff;border:3px solid #E0A526;box-shadow:0 24px 60px rgba(0,0,0,.45)}' +
    '#act-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:#0B2559;color:#fff}' +
    '#act-bar strong{font:700 20px "Josefin Sans","Source Sans 3",sans-serif;letter-spacing:.04em}' +
    '#act-bar span{display:block;font:400 14px "Source Sans 3",sans-serif;color:#D5DCEC}' +
    '#act-x{min-height:44px;padding:0 18px;border:2px solid #E0A526;border-radius:999px;background:#E0A526;color:#0B2559;font:700 16px "Source Sans 3",sans-serif;cursor:pointer}' +
    '#act-box iframe{flex:1;width:100%;border:0;background:#F4F6FB}';
  function build() {
    if (document.getElementById('act-ov')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var ov = document.createElement('div'); ov.id = 'act-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Actividad: quiz interactivo');
    ov.innerHTML = '<div id="act-box"><div id="act-bar"><div><strong>ACTIVIDAD</strong><span>Juega aquí mismo, sin salir del portal</span></div><button type="button" id="act-x">✕ Cerrar</button></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.getElementById('act-x').addEventListener('click', close);
  }
  function open() {
    build();
    var ov = document.getElementById('act-ov'), box = document.getElementById('act-box');
    if (!box.querySelector('iframe')) {
      var f = document.createElement('iframe'); f.src = URL_QUIZ; f.title = 'Quiz de Wayground'; f.allow = 'fullscreen; clipboard-write'; f.setAttribute('allowfullscreen', '');
      box.appendChild(f);
    }
    ov.classList.add('on'); document.body.style.overflow = 'hidden';
    document.getElementById('act-x').focus();
  }
  function close() {
    var ov = document.getElementById('act-ov'); if (!ov) return;
    ov.classList.remove('on'); document.body.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('a,button') : null;
    if (!el || el.closest('#act-ov')) return;
    if ((el.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase() === 'ACTIVIDAD') {
      e.preventDefault(); e.stopPropagation(); open();
    }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
