const QUIZ = [
  { opts: ['1 m', '1,5 m', '2,7 m', '2 m'], ok: 1, exp: 'Los torques deben ser iguales: 30 × 2 = 40 × d, así que d = 60 ÷ 40 = 1,5 m. El más pesado se sienta más cerca.' },
  { opts: ['Solo que ΣF = 0', 'Solo que Στ = 0', 'Que ΣF = 0 y Στ = 0 a la vez', 'Que no actúe ninguna fuerza'], ok: 2, exp: 'Debe cumplir las dos condiciones a la vez: ΣF = 0 para no trasladarse y Στ = 0 para no girar.' },
  { opts: ['32 N·m', '50 N·m', '40,8 N·m', '0,02 N·m'], ok: 0, exp: 'τ = F · d = 40 N × 0,8 m = 32 N·m.' }
];
const BTN = 'min-height: 44px; padding: 0 18px; border-radius: 6px; font: 600 16px "Source Sans 3", sans-serif; cursor: pointer; ';
const TOGGLES = ["c1", "e2", "c3", "e4", "c5", "e6", "c7", "c8", "c9", "e10", "c11"];
const ZOOM = {"torque": ["assets/est_torque.png", "Llave que gira un perno: con un brazo largo se produce más torque que con uno corto"], "enc2": ["assets/est_encabezado.png", "Balancín en equilibrio con dos masas a distintas distancias del apoyo"], "cg": ["assets/est_cg.png", "Dos cajas inclinadas: en una la línea del centro de gravedad cae dentro de la base y vuelve; en la otra cae fuera y vuelca"], "tipos": ["assets/est_tipos.png", "Tres tipos de equilibrio: una pelota en un hoyo, en la cima de una loma y en el piso plano"], "palancas": ["assets/est_palancas.png", "Los tres géneros de palancas según la posición del apoyo, la carga y la fuerza"], "enc": ["assets/est_encabezado.png", "Balancín en equilibrio con dos masas, sus pesos y la fuerza normal del apoyo"], "tipos0": ["assets/est_tipos.png", "Tres tipos de equilibrio: estable, inestable e indiferente"]};
const NIDEAS = 9;
const FZ = [1, 1.1, 1.2];

const fm = (n, d) => { const k = Math.pow(10, d); let r = Math.round(n * k) / k; if (Object.is(r, -0) || Math.abs(r) < 0.5 / k) r = 0; return r.toFixed(d).replace('.', ',').replace('-', '−'); };
const GINIT = { 1: 0, 2: 0.5, 3: 0, 4: 2 };
const GL = {
  1: [{ L: [20], mission: 'La caja recibe 20 N hacia la izquierda. ¿Cuánta fuerza pones a la derecha para que no se mueva?' }],
  2: [{ W: 100, dL: 2, F: 50, mission: 'Hay 100 N a 2 m del apoyo. Mueve tu pesa de 50 N hasta que la viga no gire.' }],
  3: [{ w: 72, h: 144, mission: 'Inclina el bloque al menos 15° y suéltalo, sin que se caiga.' }],
  4: [{ R: 600, max: 200, mission: 'La roca pesa 600 N y solo puedes empujar con 200 N. Mueve el apoyo y empuja.' }]
};
const sumA = (a) => a.reduce((x, y) => x + y, 0);
const GEVAL = {
  1: (L, v) => { const sm = sumA(L.L), net = v - sm;
    return net === 0 ? { win: true, msg: '¡Muy bien! Las fuerzas se compensan: ΣF = 0.' }
      : { win: false, msg: (net < 0 ? 'La caja se fue a la izquierda: tu fuerza es menor (' + v + ' N < ' + sm + ' N).' : 'La caja se fue a la derecha: tu fuerza es mayor (' + v + ' N > ' + sm + ' N).') + ' Las fuerzas todavía no son iguales. Inténtalo otra vez.' }; },
  2: (L, v) => { const lt = L.W * L.dL, rt = L.F * v;
    return Math.abs(lt - rt) < 0.01 ? { win: true, msg: '¡Muy bien! Los momentos se compensan: ' + L.W + ' × ' + fm(L.dL, 0) + ' = ' + L.F + ' × ' + fm(v, 1) + ' → Στ = 0.' }
      : { win: false, msg: (rt < lt ? 'La viga giró hacia la izquierda (' + fm(rt, 0) + ' N·m < ' + lt + ' N·m). Aleja tu pesa del apoyo.' : 'La viga giró hacia tu lado (' + fm(rt, 0) + ' N·m > ' + lt + ' N·m). Acerca tu pesa al apoyo.') + ' Inténtalo otra vez.' }; },
  3: (L, v) => { const lim = Math.atan(L.w / L.h) * 180 / Math.PI, low = 15;
    if (v >= lim) return { win: false, fall: true, msg: '¡Se cayó! La vertical de su centro de gravedad salió de la base. Inténtalo otra vez con menos inclinación.' };
    if (v < low) return { win: false, msg: 'Lo inclinaste muy poco. Inclínalo al menos 15° e inténtalo otra vez.' };
    return { win: true, msg: '¡Muy bien! La vertical del centro de gravedad seguía dentro de la base, por eso vuelve a su lugar.' }; },
  4: (L, v) => { const need = L.R * v / (4 - v);
    return need <= L.max + 0.001 ? { win: true, msg: '¡Muy bien! Con el apoyo a ' + fm(v, 2) + ' m de la roca necesitas solo ' + fm(need, 0) + ' N. Tu máximo es ' + L.max + ' N.' }
      : { win: false, msg: 'Necesitas ' + fm(need, 0) + ' N y solo tienes ' + L.max + ' N. Acerca el apoyo a la roca e inténtalo otra vez.' }; }
};
const GVIEW = {
  1: (L, v, ph, res, o, OV) => {
    const two = L.L.length > 1, after = ph !== 'play';
    const dx = ph === 'fail' ? Math.max(-150, Math.min(150, (v - sumA(L.L)) * 9)) : 0;
    const T1 = 'transition: transform 1.4s cubic-bezier(.5,0,.9,.6)', TL = 'transition: left 1.4s cubic-bezier(.5,0,.9,.6)';
    o.mv = 'transform: translateX(' + dx + 'px); ' + (after ? T1 : 'transition: transform .3s ease');
    const y0 = two ? 112 : 127, len0 = L.L[0] * 3, len1 = two ? L.L[1] * 3 : 0;
    o.l0D = 'display: inline'; o.l0y = y0; o.l0x = (175 - len0 + 11).toFixed(1);
    o.l0H = HEADS(175 - len0 + 11, y0, 'l');
    o.l1D = 'display: ' + (two ? 'inline' : 'none'); o.l1x = (175 - len1 + 11).toFixed(1); o.l1H = HEADS(175 - len1 + 11, 142, 'l');
    o.rD = 'display: ' + (v > 0 ? 'inline' : 'none'); o.rx = (265 + v * 3 - 11).toFixed(1); o.rH = HEADS(265 + v * 3 - 11, 127, 'r');
    o.l0 = L.L[0] + ' N'; o.l0S = OV(Math.max(26, 175 - len0 - 22 + dx), y0, '#1E4FBF', after ? TL : '');
    o.l1 = two ? L.L[1] + ' N' : ''; o.l1S = OV(Math.max(26, 175 - len1 - 22 + dx), 142, '#1E4FBF', after ? TL : '');
    o.r = v > 0 ? v + ' N' : ''; o.rS = OV(Math.min(414, 265 + v * 3 + 24 + dx), 127, '#BE123C', after ? TL : '');
  },
  2: (L, v, ph, res, o, OV, ROT) => {
    const lt = L.W * L.dL, rt = L.F * v;
    const ang = ph === 'fail' ? (rt > lt ? 9 : -9) : 0;
    o.mv = 'transform: rotate(' + ang + 'deg); transform-box: view-box; transform-origin: 170px 116px; transition: transform .9s cubic-bezier(.3,1.4,.5,1)';
    o.sup = 'display: ' + (ph === 'play' ? 'inline' : 'none');
    const sl = 20 + L.W * 0.15, sr = 20 + L.F * 0.15, cl = 170 - L.dL * 45, cr = 170 + v * 45;
    o.wls = sl.toFixed(1); o.wlx = (cl - sl / 2).toFixed(1); o.wly = (110 - sl).toFixed(1);
    o.wrs = sr.toFixed(1); o.wrx = (cr - sr / 2).toFixed(1); o.wry = (110 - sr).toFixed(1);
    const pl = ROT(170, 116, ang, cl, 110 - sl - 10), pr = ROT(170, 116, ang, cr, 110 - sr - 10);
    const TR = 'transition: left .9s cubic-bezier(.3,1.4,.5,1), top .9s cubic-bezier(.3,1.4,.5,1)';
    o.wl = L.W + ' N'; o.wlS = OV(pl[0], pl[1], '#1E4FBF', TR);
    o.wr = L.F + ' N'; o.wrS = OV(pr[0], pr[1], '#BE123C', ph === 'play' ? '' : TR);
  },
  3: (L, v, ph, res, o, OV, ROT) => {
    const px = 220 + L.w / 2, py = 180;
    const ang = ph === 'play' ? v : (res.fall ? 90 : 0);
    const tr = ph === 'play' ? 'transition: transform .12s linear' : res.fall ? 'transition: transform 1s cubic-bezier(.55,0,.9,.5)' : 'transition: transform .9s cubic-bezier(.3,1.6,.5,1)';
    o.mv = 'transform: rotate(' + ang + 'deg); transform-box: view-box; transform-origin: ' + px + 'px ' + py + 'px; ' + tr;
    o.bx = 220 - L.w / 2; o.by = 180 - L.h; o.bw = L.w; o.bh = L.h; o.cx0 = 220; o.cy0 = 180 - L.h / 2;
    const p = ROT(px, py, v, 220, 180 - L.h / 2);
    o.lx = p[0].toFixed(1); o.ly = p[1].toFixed(1);
    o.lineD = 'display: ' + (ph === 'play' ? 'inline' : 'none');
  },
  4: (L, v, ph, res, o, OV, ROT) => {
    const fx = 44 + v * 89, ang = ph === 'win' ? 10 : 0;
    o.fulc = fx + ',150 ' + (fx - 15) + ',180 ' + (fx + 15) + ',180';
    o.mv = 'transform: rotate(' + ang + 'deg); transform-box: view-box; transform-origin: ' + fx.toFixed(1) + 'px 150px; transition: transform .9s cubic-bezier(.3,1.4,.5,1)';
    const rr = 12 + L.R * 0.012; o.rr = rr.toFixed(1); o.ry = (140 - rr).toFixed(1);
    const TR = 'transition: left .9s cubic-bezier(.3,1.4,.5,1), top .9s cubic-bezier(.3,1.4,.5,1)';
    const pr = ROT(fx, 150, ang, 44, 140 - rr), py = ROT(fx, 150, ang, 400, 60);
    o.rock = L.R + ' N'; o.rockS = OV(pr[0], pr[1], '#FFFFFF', TR);
    o.you = 'Tu fuerza máx.: ' + L.max + ' N'; o.youS = OV(Math.min(py[0], 360), py[1], '#BE123C', TR);
  }
};
const HEADS = (x, y, dir) => dir === 'l' ? (x - 11) + ',' + y + ' ' + x + ',' + (y - 8) + ' ' + x + ',' + (y + 8) : (x + 11) + ',' + y + ' ' + x + ',' + (y - 8) + ' ' + x + ',' + (y + 8);

const GKEYS = ['1', '2', '3', '4'];

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let st = 1;
    try { if (window.location.hash === '#evaluacion') st = 4; } catch (e) {}
    this.state = { menuOpen: false, picks: [null, null, null], step: st, idea: 0, open: {}, zoom: null,
      visited: { [st]: true }, seen: { 0: true }, fz: 0,
      g: { 1: { lvl: 0, val: GINIT[1], phase: 'play', done: false }, 2: { lvl: 0, val: GINIT[2], phase: 'play', done: false }, 3: { lvl: 0, val: GINIT[3], phase: 'play', done: false }, 4: { lvl: 0, val: GINIT[4], phase: 'play', done: false } } };
  }
  gupd(k, patch) { this.setState({ g: Object.assign({}, this.state.g, { [k]: Object.assign({}, this.state.g[k], patch) }) }); }
  gset(k, v) { if (this.state.g[k].phase === 'play') this.gupd(k, { val: v }); }
  ggo(k) {
    const g = this.state.g[k];
    if (g.phase !== 'play') return;
    const r = GEVAL[k](GL[k][g.lvl], g.val);
    this.gupd(k, { phase: r.win ? 'win' : 'fail', done: g.done || (r.win && g.lvl === GL[k].length - 1) });
  }
  gnext(k) {
    const g = this.state.g[k];
    if (g.phase === 'fail') return this.gupd(k, { phase: 'play' });
    if (g.phase === 'win' && g.lvl < GL[k].length - 1) return this.gupd(k, { lvl: g.lvl + 1, phase: 'play', val: GINIT[k] });
    this.gupd(k, { lvl: 0, phase: 'play', val: GINIT[k] });
  }
  scrollTo(id) {
    try { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }
  goStep(i) { this.setState({ step: i, menuOpen: false, visited: Object.assign({}, this.state.visited, { [i]: true }) }, () => this.scrollTo('pasos')); }
  goIdea(k) { this.setState({ step: 2, idea: k, visited: Object.assign({}, this.state.visited, { 2: true }), seen: Object.assign({}, this.state.seen, { [k]: true }) }, () => this.scrollTo('pasos')); }
  pick(q, i) {
    if (this.state.picks[q] !== null) return;
    const picks = this.state.picks.slice(); picks[q] = i; this.setState({ picks });
  }
  renderVals() {
    const s = this.state;
    const picks = s.picks;
    const score = picks.filter((p, q) => p === QUIZ[q].ok).length;
    const done = picks.every((p) => p !== null);
    const opts = (q) => QUIZ[q].opts.map((label, i) => {
      const answered = picks[q] !== null;
      let st = 'border: 2px solid #0B2559; background: #FFFFFF; color: #0B2559';
      if (answered && i === QUIZ[q].ok) st = 'border: 2px solid #1E7A4F; background: #E6F4EC; color: #14532D';
      else if (answered && i === picks[q]) st = 'border: 2px solid #B3261E; background: #FBEAE8; color: #7F1D1D';
      return { label, pick: () => this.pick(q, i), style: BTN + st };
    });
    const fb = (q) => {
      const right = picks[q] === QUIZ[q].ok;
      return { show: picks[q] !== null, text: (right ? '¡Correcto! ' : 'Casi. ') + QUIZ[q].exp,
        style: 'margin: 10px 0 0; padding: 10px 14px; border-radius: 8px; font-size: 16px; ' + (right ? 'background: #E6F4EC; color: #14532D' : 'background: #FBEAE8; color: #7F1D1D') };
    };
    const tabBase = 'display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 20px; border-radius: 999px; border: 2px solid #0B2559; font: 700 17px "Source Sans 3", sans-serif; cursor: pointer; ';
    const subBase = 'min-height: 44px; padding: 0 16px; border-radius: 10px; border: 2px solid #0B2559; font: 700 16px "Source Sans 3", sans-serif; cursor: pointer; ';
    const V = { pv: {}, rv: {}, tg: {}, rt: {}, rs: {}, zm: {} };
    [1, 2, 3, 4].forEach((i) => {
      const on = s.step === i;
      V['on' + i] = on;
      V['go' + i] = () => this.goStep(i);
      V['st' + i] = tabBase + (on ? 'background: #0B2559; color: #FFFFFF; box-shadow: 0 5px 0 -1px #E0A526' : 'background: #FFFFFF; color: #0B2559');
      V['nmt' + i] = (!on && s.visited[i]) ? '✓' : String(i);
      V['nm' + i] = 'display: inline-flex; width: 26px; height: 26px; align-items: center; justify-content: center; border-radius: 50%; font-size: 14px; ' + (on ? 'background: #E0A526; color: #0B2559' : s.visited[i] ? 'background: #E6F4EC; color: #14532D; font-size: 16px' : 'background: #EEF1F8; color: #0B2559');
      V.pv['s' + i] = on ? 'display: block' : 'display: none';
    });
    for (let k = 0; k < NIDEAS; k++) {
      const on = s.idea === k;
      V['id' + k] = on;
      V['gi' + k] = () => this.goIdea(k);
      V['si' + k] = subBase + (on ? 'background: #E0A526; color: #0B2559' : 'background: #FFFFFF; color: #0B2559');
      V.pv['i' + k] = on ? 'display: block' : 'display: none';
    }
    TOGGLES.forEach((k) => {
      const open = !!s.open[k];
      V.rv[k] = open;
      V.rt[k] = open ? 'Ocultar respuesta' : 'Ver respuesta';
      V.rs[k] = open ? 'Ocultar solución' : 'Ver solución';
      V.tg[k] = () => this.setState({ open: Object.assign({}, s.open, { [k]: !open }) });
    });
    Object.keys(ZOOM).forEach((k) => { V.zm[k] = () => this.setState({ zoom: k }); });
    const z = s.zoom ? ZOOM[s.zoom] : null;
    const nv = [1, 2, 3, 4].filter((i) => s.visited[i]).length;
    const ns = Object.keys(s.seen).length;
    const avance = Math.round(100 * (nv + ns + (done ? 1 : 0)) / (4 + NIDEAS + 1));
    // ---------- estaciones de juego
    const GV = {};
    const CH = "flex: none; padding: 4px 8px; border-radius: 999px; font-size: 13px; font-weight: 700; transition: all .3s; border: 1.5px solid #C9D6EA; ";
    const GBTN = "min-height: 46px; padding: 0 20px; border-radius: 999px; font: 700 16px 'Source Sans 3', sans-serif; ";
    const OV = (x, y, color, extra) => 'position: absolute; left: ' + (x / 440 * 100).toFixed(2) + '%; top: ' + (y / 200 * 100).toFixed(2) + '%; transform: translate(-50%, -50%); font: 700 14px "Source Sans 3", sans-serif; color: ' + color + '; white-space: nowrap; pointer-events: none; ' + (extra || '');
    const ROT = (px, py, ang, x, y) => { const r = ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r); return [px + (x - px) * c - (y - py) * sn, py + (x - px) * sn + (y - py) * c]; };
    const HEAD = (x, y, dir, sz) => dir === 'l' ? (x - sz) + ',' + y + ' ' + x + ',' + (y - sz * 0.7) + ' ' + x + ',' + (y + sz * 0.7) : dir === 'r' ? (x + sz) + ',' + y + ' ' + x + ',' + (y - sz * 0.7) + ' ' + x + ',' + (y + sz * 0.7) : x + ',' + (y + sz) + ' ' + (x - sz * 0.7) + ',' + y + ' ' + (x + sz * 0.7) + ',' + y;
    for (const k of GKEYS) {
      const g = s.g[k], L = GL[k][g.lvl], o = {}, play = g.phase === 'play', win = g.phase === 'win', fail = g.phase === 'fail';
      const v = g.val, res = GEVAL[k](L, v);
      o.val = v; const kn = Number(k); o.valT = fm(v, kn === 4 ? 2 : kn === 2 ? 1 : 0);
      o.set = (e) => this.gset(k, +e.target.value);
      o.dis = !play;
      o.go = () => this.ggo(k);
      o.goStyle = GBTN + (play ? 'cursor: pointer; border: 2px solid #0B2559; background: #0B2559; color: #E0A526' : 'cursor: not-allowed; border: 2px solid #C9D6EA; background: #FFFFFF; color: #9AA8C4');
      o.next = () => this.gnext(k);
      o.nextTxt = fail ? '↺ Intentar otra vez' : win && g.lvl < GL[k].length - 1 ? 'Siguiente nivel ›' : g.done ? '↺ Jugar otra vez' : '';
      o.nextStyle = GBTN + 'cursor: pointer; border: 2px solid #0B2559; background: #FFFFFF; color: #0B2559; display: ' + (play ? 'none' : 'inline-block');
      o.lvlTxt = g.done && win && g.lvl === GL[k].length - 1 ? '¡Juego completado!' : 'Nivel ' + (g.lvl + 1) + ' de 3';
      for (let j = 0; j < 3; j++) o['p' + j] = 'width: 34px; height: 8px; border-radius: 999px; background: ' + (j < g.lvl || (j === g.lvl && win) ? '#15803D' : j === g.lvl ? '#0B2559' : '#C9D6EA');
      o.mission = L.mission;
      o.fb = play ? 'Mueve el control y toca Probar.' : res.msg + (win ? ' ¡Ganaste una estrella!' : '');
      o.fbStyle = 'margin: 0; font-size: 16px; font-weight: 700; line-height: 1.4; text-align: center; color: ' + (play ? '#4A5878' : win ? '#15803D' : '#9F1239');
      o.starStyle = 'display: ' + (win ? 'inline-flex' : 'none');
      o.ok = 'display: ' + (win ? 'inline' : 'none');
      const on = play ? [0, 1] : win ? [2, 3] : [2, 4];
      for (let j = 0; j < 5; j++) o['c' + j] = CH + (on.indexOf(j) >= 0 ? (win && j === 3 ? 'background: #15803D; color: #FFFFFF; border-color: #15803D' : 'background: #0B2559; color: #E0A526; border-color: #0B2559') : 'background: #FFFFFF; color: #7F93BD');
      GVIEW[k](L, v, g.phase, res, o, OV, ROT, HEAD);
      GV['g' + k] = o;
    }

    Object.assign(V, GV);

    return Object.assign(V, {
      avance,
      barStyle: 'height: 100%; width: ' + avance + '%; background: #E0A526; transition: width 0.4s ease',
      zoomMain: FZ[s.fz],
      fzUp: () => this.setState({ fz: Math.min(FZ.length - 1, s.fz + 1) }),
      fzDown: () => this.setState({ fz: Math.max(0, s.fz - 1) }),
      menuOpen: s.menuOpen,
      toggleMenu: () => this.setState({ menuOpen: !s.menuOpen }),
      q0: opts(0), q1: opts(1), q2: opts(2),
      f0: fb(0), f1: fb(1), f2: fb(2),
      score,
      won: done && score >= 2,
      retry: done && score < 2,
      reset: () => this.setState({ picks: [null, null, null] }),
      zoomOn: !!z, zoomSrc: z ? z[0] : '', zoomAlt: z ? z[1] : '',
      closeZoom: () => this.setState({ zoom: null })
    });
  }
}
dcMount(Component, 'tpl', 'app');
