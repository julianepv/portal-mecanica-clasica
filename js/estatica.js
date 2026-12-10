const fm = (n, d) => { const k = Math.pow(10, d); let r = Math.round(n * k) / k; if (Object.is(r, -0) || Math.abs(r) < 0.5 / k) r = 0; return r.toFixed(d).replace('.', ',').replace('-', '−'); };
const AT = (x, y, W, Hh, ax, color, size, extra) => 'position: absolute; left: ' + (x / W * 100).toFixed(2) + '%; top: ' + (y / Hh * 100).toFixed(2) + '%; transform: translate(' + ax + ', -50%); font: 700 ' + (size || 14) + 'px "Source Sans 3", sans-serif; color: ' + color + '; white-space: nowrap; pointer-events: none; ' + (extra || '');
const CORNER = 'position: absolute; left: 16px; top: 12px; font: 500 20px "JetBrains Mono", monospace; color: #0B2559; pointer-events: none';
const MSG = (tone) => 'margin: 0; padding: 10px 14px; border-radius: 8px; font-size: 17px; font-weight: 700; ' + (tone === 'ok' ? 'background: #E6F4EC; color: #14532D' : tone === 'warn' ? 'background: #FBEAE8; color: #7F1D1D' : 'background: #EEF1F8; color: #0B2559');

const LAB_INIT = { m1: 40, d1: 1.5, m2: 30, d2: 1, reto: true };
const LAB_TICK = null;
function LAB_START(l) { return l; }
function labVals(l, set) {
  const g = 9.8, t1 = l.m1 * g * l.d1, t2 = l.m2 * g * l.d2, diff = t2 - t1;
  const eq = Math.abs(diff) < 0.5;
  const ang = eq ? 0 : 14 * Math.tanh(diff / 250);
  const w1 = 26 + l.m1 * 0.45, w2 = 26 + l.m2 * 0.45;
  const cx1 = 300 - l.d1 * 100, cx2 = 300 + l.d2 * 100;
  const ar = ang * Math.PI / 180, ca = Math.cos(ar), sa = Math.sin(ar);
  const rx = (px, py) => 300 + (px - 300) * ca - (py - 190) * sa;
  const ry = (px, py) => 190 + (px - 300) * sa + (py - 190) * ca;
  let msg, tone;
  if (eq) { msg = l.reto ? '¡Lo lograste! τ₁ = τ₂, así que Στ = 0: el balancín queda en equilibrio.' : 'En equilibrio: τ₁ = τ₂ y Στ = 0.'; tone = 'ok'; }
  else if (diff > 0) { msg = 'Gira hacia la derecha: el torque derecho es mayor. ' + (l.reto ? 'Pista: acerca la masa derecha al apoyo o aleja la izquierda.' : ''); tone = 'warn'; }
  else { msg = 'Gira hacia la izquierda: el torque izquierdo es mayor. ' + (l.reto ? 'Pista: mueve la masa derecha más lejos del apoyo.' : ''); tone = 'warn'; }
  const s = (k) => (e) => set({ [k]: +e.target.value });
  return {
    m1: l.m1, d1: l.d1, m2: l.m2, d2: l.d2,
    m1T: fm(l.m1, 0), d1T: fm(l.d1, 2), m2T: fm(l.m2, 0), d2T: fm(l.d2, 2),
    s_m1: s('m1'), s_d1: s('d1'), s_m2: s('m2'), s_d2: s('d2'),
    sumLblS: CORNER,
    m1LblS: AT(rx(cx1, 184 - w1 / 2), ry(cx1, 184 - w1 / 2), 600, 270, '-50%', '#FFFFFF', 14, 'transition: left 0.6s ease, top 0.6s ease'),
    m2LblS: AT(rx(cx2, 184 - w2 / 2), ry(cx2, 184 - w2 / 2), 600, 270, '-50%', '#FFFFFF', 14, 'transition: left 0.6s ease, top 0.6s ease'),
    m1Lbl: fm(l.m1, 0) + ' kg', m2Lbl: fm(l.m2, 0) + ' kg', sumLbl: 'Στ = τ₂ − τ₁ = ' + fm(diff, 0) + ' N·m',
    tq1T: fm(t1, 0), tq2T: fm(t2, 0), nT: fm((l.m1 + l.m2) * g, 0), sumT: fm(diff, 0),
    plankStyle: 'transform: rotate(' + ang.toFixed(2) + 'deg); transform-origin: 300px 190px; transition: transform 0.6s ease',
    x1: (cx1 - w1 / 2).toFixed(1), y1: (184 - w1).toFixed(1), w1: w1.toFixed(1), c1: cx1.toFixed(1), t1: (184 - w1 / 2 + 5).toFixed(1),
    x2: (cx2 - w2 / 2).toFixed(1), y2: (184 - w2).toFixed(1), w2: w2.toFixed(1), c2: cx2.toFixed(1), t2: (184 - w2 / 2 + 5).toFixed(1),
    formula: 'τ₁ = ' + fm(l.m1, 0) + '·9,8·' + fm(l.d1, 2) + ' = ' + fm(t1, 0) + ' N·m   |   τ₂ = ' + fm(l.m2, 0) + '·9,8·' + fm(l.d2, 2) + ' = ' + fm(t2, 0) + ' N·m',
    msg, msgStyle: MSG(tone),
    p1: () => set({ m1: 30, d1: 1.5, m2: 30, d2: 1.5, reto: false }), p2: () => set({ m1: 60, d1: 1, m2: 30, d2: 2, reto: false }),
    p3: () => set({ m1: 40, d1: 1.5, m2: 30, d2: 1, reto: true }),
    reset: () => set(LAB_INIT)
  };
}

const NS = 7;
const STEP_OF = [0, 1, 1, 1, 1, 2, 3];
const FIRST = [0, 1, 5, 6];
const NAMES = ["Portada", "Fuerzas y equilibrio", "Momento de una fuerza", "Centro de gravedad", "Palancas", "Reto práctico", "Evaluación"];
const QZ = [{"q": "Un niño de 30 kg se sienta a 2 m del apoyo de un balancín. ¿A qué distancia debe sentarse su papá, de 40 kg, para equilibrarlo?", "o": ["1,0 m", "1,5 m", "2,0 m", "2,7 m"], "a": 1, "e": "30 × 2 = 40 × d → d = 60 ÷ 40 = 1,5 m."}, {"q": "¿Qué dos condiciones cumple un cuerpo en equilibrio?", "o": ["ΣF = 0 y Στ = 0", "Solo ΣF = 0", "v = 0 y a = 0", "Solo Στ = 0"], "a": 0, "e": "No se traslada (ΣF = 0) y no gira (Στ = 0)."}, {"q": "Empujas una puerta con 40 N a 0,8 m de las bisagras. ¿Cuánto vale el momento?", "o": ["50 N·m", "40,8 N·m", "32 N·m", "0,02 N·m"], "a": 2, "e": "τ = F × d = 40 × 0,8 = 32 N·m."}, {"q": "Un lápiz parado sobre su punta está en equilibrio…", "o": ["estable", "inestable", "indiferente", "no puede estar en equilibrio"], "a": 1, "e": "Si lo mueves un poco se cae y ya no vuelve: es inestable."}, {"q": "Unas pinzas de cocina son una palanca de…", "o": ["primer género", "segundo género", "tercer género", "no es una palanca"], "a": 2, "e": "La fuerza (tus dedos) está entre el apoyo y la carga."}];
const CK = {"1": {}, "2": {}, "3": {}, "4": {}};
const OPTBASE = "display: flex; gap: 14px; align-items: center; width: 100%; text-align: left; padding: 12px 16px; border-radius: 14px; font: 600 19px 'Source Sans 3', sans-serif; cursor: pointer; transition: transform .15s; ";
const FB = (tone) => 'margin: 14px 0 0; min-height: 26px; padding: ' + (tone ? '10px 14px' : '0') + '; border-radius: 10px; font-size: 18px; font-weight: 700; ' + (tone === 'ok' ? 'background: #E6F4EC; color: #14532D' : tone === 'bad' ? 'background: #FBEAE8; color: #7F1D1D' : 'color: #4A5878');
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
      : { win: false, msg: (net < 0 ? 'La caja se fue a la izquierda: tu fuerza es menor (' + v + ' N < ' + sm + ' N).' : 'La caja se fue a la derecha: tu fuerza es mayor (' + v + ' N > ' + sm + ' N).') + ' Respuesta correcta: ' + sm + ' N. Así tu fuerza iguala a la de la izquierda y ΣF = 0.' }; },
  2: (L, v) => { const lt = L.W * L.dL, rt = L.F * v;
    return Math.abs(lt - rt) < 0.01 ? { win: true, msg: '¡Muy bien! Los momentos se compensan: ' + L.W + ' × ' + fm(L.dL, 0) + ' = ' + L.F + ' × ' + fm(v, 1) + ' → Στ = 0.' }
      : { win: false, msg: (rt < lt ? 'La viga giró hacia la izquierda (' + fm(rt, 0) + ' N·m < ' + lt + ' N·m). Aleja tu pesa del apoyo.' : 'La viga giró hacia tu lado (' + fm(rt, 0) + ' N·m > ' + lt + ' N·m). Acerca tu pesa al apoyo.') + ' Respuesta correcta: ' + fm(lt / L.F, 1) + ' m del apoyo, porque ' + L.W + ' × ' + fm(L.dL, 0) + ' = ' + L.F + ' × ' + fm(lt / L.F, 1) + '.' }; },
  3: (L, v) => { const lim = Math.atan(L.w / L.h) * 180 / Math.PI, low = 15;
    if (v >= lim) return { win: false, fall: true, msg: '¡Se cayó! La vertical de su centro de gravedad salió de la base. Respuesta correcta: inclina el bloque entre 15° y ' + Math.floor(lim) + '° (sin pasar de ' + fm(lim, 1) + '°, el ángulo donde su centro de gravedad sale de la base).' };
    if (v < low) return { win: false, msg: 'Lo inclinaste muy poco. Respuesta correcta: inclínalo entre 15° y ' + Math.floor(lim) + '° (menos de ' + fm(lim, 1) + '°) y suéltalo.' };
    return { win: true, msg: '¡Muy bien! La vertical del centro de gravedad seguía dentro de la base, por eso vuelve a su lugar.' }; },
  4: (L, v) => { const need = L.R * v / (4 - v);
    return need <= L.max + 0.001 ? { win: true, msg: '¡Muy bien! Con el apoyo a ' + fm(v, 2) + ' m de la roca necesitas solo ' + fm(need, 0) + ' N. Tu máximo es ' + L.max + ' N.' }
      : { win: false, msg: 'Necesitas ' + fm(need, 0) + ' N y solo tienes ' + L.max + ' N. Respuesta correcta: acerca el apoyo a ' + fm(4 * L.max / (L.R + L.max), 2) + ' m de la roca o menos; con ' + fm(4 * L.max / (L.R + L.max), 2) + ' m necesitas justo ' + L.max + ' N.' }; }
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

const labEq = (l) => Math.abs(l.m1 * l.d1 - l.m2 * l.d2) * 9.8 < 0.5;

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const ck = {};
    for (const k of Object.keys(CK)) ck[k] = { lvl: 0, val: GINIT[k], phase: 'play', done: false, revealed: false };
    this.state = { scr: 0, seen: { 0: true }, menuOpen: false, g: ck, labDone: false, labShown: false, labFirst: true,
      phetOpen: false, qi: 0, picks: [null, null, null, null, null], qdone: false, lab: Object.assign({}, LAB_INIT), playing: false, wms: {}, ms: {}, rg: {}, rn: 0, rchk: false, pa: '', pg: null, pchk: false };
    this.onKey = (e) => {
      if (e.key === 'Escape' && this.state.phetOpen) { this.setState({ phetOpen: false }); return; }
      if (this.state.phetOpen) return;
      const t = e.target && e.target.tagName;
      if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); this.go(this.state.scr + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); this.go(this.state.scr - 1); }
    };
  }
  componentDidMount() { try { window.addEventListener('keydown', this.onKey); } catch (e) {} }
  componentWillUnmount() { try { window.removeEventListener('keydown', this.onKey); } catch (e) {} }
  gateOK(i) {
    const s = this.state;
    if (CK[i]) return s.g[i].done || s.g[i].revealed;
    if (STEP_OF[i] === 2) return s.labDone || s.labShown;
    return true;
  }
  maxAllowed() { return NS - 1; } // navegación libre, como en Cinemática y Dinámica
  go(i) {
    if (i < 0 || i >= NS || i > this.maxAllowed()) return;
    this.setState({ scr: i, menuOpen: false, seen: Object.assign({}, this.state.seen, { [i]: true }) });
  }
  gupd(k, patch) { this.setState({ g: Object.assign({}, this.state.g, { [k]: Object.assign({}, this.state.g[k], patch) }) }); }
  gset(k, v) { if (this.state.g[k].phase === 'play') this.gupd(k, { val: v }); }
  ggo(k) {
    const g = this.state.g[k];
    if (g.phase !== 'play') return;
    const r = GEVAL[k](GL[k][g.lvl], g.val);
    this.gupd(k, { phase: r.win ? 'win' : 'fail', done: g.done || (r.win && g.lvl === GL[k].length - 1), revealed: g.revealed || !r.win });
  }
  gnext(k) {
    const g = this.state.g[k];
    if (g.phase === 'fail') return this.gupd(k, { phase: 'play' });
    if (g.phase === 'win' && g.lvl < GL[k].length - 1) return this.gupd(k, { lvl: g.lvl + 1, phase: 'play', val: GINIT[k] });
    this.gupd(k, { lvl: 0, phase: 'play', val: GINIT[k] });
  }
  setLab(patch) {
    const lab = Object.assign({}, this.state.lab, patch);
    const done = this.state.labDone || labEq(lab);
    this.setState({ lab, labDone: done });
  }
  renderVals() {
    const s = this.state, V = {};
    const step = STEP_OF[s.scr];
    const max = this.maxAllowed();
    V.contS = (s.scr >= 1 && s.scr <= 4) ? 'display: grid' : 'display: none';
    for (let n = 1; n <= 4; n++) {
      V['nav' + n] = { cls: s.scr === n ? 'on' : 'off', sel: s.scr === n ? 'true' : 'false', go: () => this.go(n) };
    }
    for (let i = 0; i < NS; i++) {
      V['sv' + i] = i === s.scr ? 'display: block; ' + (i === 5 || i === 6 ? '' : 'height: 100%; ') + 'animation: scrin .35s ease' : 'display: none';
      V['go' + i] = () => this.go(i);
      const locked = i > max;
      V['dot' + i] = 'width: ' + (i === s.scr ? 26 : 10) + 'px; height: 10px; padding: 0; border-radius: 999px; border: 0; transition: width .2s; cursor: ' + (locked ? 'not-allowed' : 'pointer') + '; background: ' + (i === s.scr ? '#E0A526' : locked ? '#1B3570' : s.seen[i] ? '#7F93BD' : '#2C4682');
    }
    for (let k = 0; k < 4; k++) {
      const on = step === k, locked = FIRST[k] > max;
      V['tab' + k] = () => this.go(FIRST[k]);
      V['tabSel' + k] = on ? 'true' : 'false';
      V['tabS' + k] = "min-height: 42px; padding: 0 20px; border-radius: 999px; border: 2px solid #0B2559; font: 700 15px 'Josefin Sans', sans-serif; letter-spacing: 0.06em; text-transform: uppercase; cursor: " + (locked ? 'not-allowed' : 'pointer') + '; ' + (on ? 'background: #0B2559; color: #FFFFFF' : 'background: #FFFFFF; color: #0B2559') + (locked ? '; opacity: 0.4' : '');
    }
    const ckKeys = Object.keys(CK);
    const passed = ckKeys.filter((k) => s.g[k].done).length + (s.labDone ? 1 : 0);
    const stars = ckKeys.filter((k) => s.g[k].done).length + (s.labDone && s.labFirst ? 1 : 0);
    const avance = Math.round(100 * (1 + passed + (s.qdone ? 1 : 0)) / (ckKeys.length + 3));
    const last = s.scr === NS - 1, blocked = !last && s.scr >= max;
    const PB = "min-height: 44px; padding: 0 22px; border-radius: 999px; font: 700 16px 'Josefin Sans', sans-serif; letter-spacing: 0.08em; text-transform: uppercase; ";
    Object.assign(V, {
      avance, stars, barStyle: 'height: 100%; width: ' + avance + '%; background: #E0A526; transition: width .4s ease',
      scrName: NAMES[s.scr], count: (s.scr + 1) + ' / ' + NS,
      menuOpen: s.menuOpen, toggleMenu: () => this.setState({ menuOpen: !s.menuOpen }),
      prev: () => this.go(s.scr - 1), next: () => this.go(s.scr + 1),
      prevStyle: PB + 'cursor: pointer; border: 2px solid #FFFFFF; background: transparent; color: #FFFFFF; opacity: ' + (s.scr === 0 ? 0.35 : 1),
      nextStyle: PB + (blocked || last ? 'cursor: not-allowed; border: 2px solid #7F93BD; background: transparent; color: #B8C4DD' : 'cursor: pointer; border: 2px solid #E0A526; background: #E0A526; color: #0B2559'),
      nextTxt: last ? 'Fin ✓' : blocked ? 'Resuelve el reto' : 'Siguiente ›'
    });

    // ---------- juegos: estímulo → respuesta → retroalimentación → refuerzo → nuevo intento
    const CH = "flex: none; padding: 4px 8px; border-radius: 999px; font-size: 13px; font-weight: 700; transition: all .3s; border: 1.5px solid #C9D6EA; ";
    const BTN = "min-height: 46px; padding: 0 20px; border-radius: 999px; font: 700 16px 'Source Sans 3', sans-serif; ";
    const OV = (x, y, color, extra) => 'position: absolute; left: ' + (x / 440 * 100).toFixed(2) + '%; top: ' + (y / 200 * 100).toFixed(2) + '%; transform: translate(-50%, -50%); font: 700 14px "Source Sans 3", sans-serif; color: ' + color + '; white-space: nowrap; pointer-events: none; ' + (extra || '');
    const ROT = (px, py, ang, x, y) => { const r = ang * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r); return [px + (x - px) * c - (y - py) * sn, py + (x - px) * sn + (y - py) * c]; };
    const HEAD = (x, y, dir, sz) => dir === 'l' ? (x - sz) + ',' + y + ' ' + x + ',' + (y - sz * 0.7) + ' ' + x + ',' + (y + sz * 0.7) : dir === 'r' ? (x + sz) + ',' + y + ' ' + x + ',' + (y - sz * 0.7) + ' ' + x + ',' + (y + sz * 0.7) : x + ',' + (y + sz) + ' ' + (x - sz * 0.7) + ',' + y + ' ' + (x + sz * 0.7) + ',' + y;
    for (const k of ckKeys) {
      const g = s.g[k], L = GL[k][g.lvl], o = {}, play = g.phase === 'play', win = g.phase === 'win', fail = g.phase === 'fail';
      const v = g.val, res = GEVAL[k](L, v);
      o.val = v; const kn = Number(k); o.valT = fm(v, kn === 4 ? 2 : kn === 2 ? 1 : 0);
      o.set = (e) => this.gset(k, +e.target.value);
      o.dis = !play;
      o.go = () => this.ggo(k);
      o.goStyle = BTN + (play ? 'cursor: pointer; border: 2px solid #0B2559; background: #0B2559; color: #E0A526' : 'cursor: not-allowed; border: 2px solid #C9D6EA; background: #FFFFFF; color: #9AA8C4');
      o.next = () => this.gnext(k);
      o.nextTxt = fail ? '↺ Intentar otra vez' : win && g.lvl < GL[k].length - 1 ? 'Siguiente nivel ›' : g.done ? '↺ Jugar otra vez' : '';
      o.nextStyle = BTN + 'cursor: pointer; border: 2px solid #0B2559; background: #FFFFFF; color: #0B2559; display: ' + (play ? 'none' : 'inline-block');
      o.lvlTxt = g.done && win && g.lvl === GL[k].length - 1 ? '¡Juego completado!' : 'Nivel ' + (g.lvl + 1) + ' de 3';
      for (let j = 0; j < 3; j++) o['p' + j] = 'width: 34px; height: 8px; border-radius: 999px; background: ' + (j < g.lvl || (j === g.lvl && win) ? '#15803D' : j === g.lvl ? '#0B2559' : '#C9D6EA');
      o.mission = L.mission;
      o.fb = play ? 'Mueve el control y toca Probar.' : res.msg + (win ? ' ¡Ganaste una estrella!' : ' Ya puedes continuar, o intentarlo otra vez para ganar la estrella.');
      o.fbStyle = 'margin: 0; font-size: 16px; font-weight: 700; line-height: 1.4; text-align: center; color: ' + (play ? '#4A5878' : win ? '#15803D' : '#9F1239');
      o.starStyle = 'display: ' + (win ? 'inline-flex' : 'none');
      o.ok = 'display: ' + (win ? 'inline' : 'none');
      const on = play ? [0, 1] : win ? [2, 3] : [2, 4];
      for (let j = 0; j < 5; j++) o['c' + j] = CH + (on.indexOf(j) >= 0 ? (win && j === 3 ? 'background: #15803D; color: #FFFFFF; border-color: #15803D' : 'background: #0B2559; color: #E0A526; border-color: #0B2559') : 'background: #FFFFFF; color: #7F93BD');
      GVIEW[k](L, v, g.phase, res, o, OV, ROT, HEAD);
      V['g' + k] = o;
    }

    // fixed values for the illustrations (no extra controls)
    V.fz = { o0: 1, o1: 1, o2: 1, o3: 1 };
    const a = 14, ar = a * Math.PI / 180;
    const cx = 320 - 60 * Math.cos(ar) + 120 * Math.sin(ar), cy = 440 - 60 * Math.sin(ar) - 120 * Math.cos(ar);
    V.cg = { x: cx.toFixed(1), y: cy.toFixed(1), boxStyle: 'transform: rotate(' + a + 'deg); transform-origin: 320px 440px', bx: 318, bw: 4, baseC: '#5CC8A0' };

    // lab challenge
    V.lab = labVals(s.lab, (p) => this.setLab(p));
    V.labStatus = s.labDone ? '¡Reto logrado! Στ = 0.' : s.labShown ? 'Solución: 30 kg a 2,00 m de la derecha (30 × 2 = 40 × 1,5 → Στ = 0).' : 'Consigue Στ = 0 o pulsa «Ver la solución».';
    V.labShow = () => this.setState({ lab: Object.assign({}, this.state.lab, { m1: 40, d1: 1.5, m2: 30, d2: 2, reto: true }), labShown: true });
    V.labShowStyle = 'margin-top: 8px; min-height: 44px; padding: 0 18px; border-radius: 10px; border: 2px solid #0B2559; background: #FFFFFF; color: #0B2559; font: 700 16px "Source Sans 3", sans-serif; cursor: pointer; display: ' + (s.labDone || s.labShown ? 'none' : 'inline-flex') + '; align-items: center';
    V.labStatusStyle = 'margin-top: 6px; display: flex; gap: 8px; align-items: center; padding: 10px 12px; border-radius: 10px; font-size: 16px; font-weight: 700; ' + (s.labDone ? 'background: #E6F4EC; color: #14532D' : 'background: #FBF1DB; color: #8A6A12');
    V.labStarStyle = 'display: ' + (s.labDone ? 'inline-flex' : 'none');

    // final quiz (one question at a time, fire feedback)
    const cur = QZ[s.qi], pick = s.picks[s.qi];
    const qz = { playing: !s.qdone, finished: s.qdone, num: s.qi + 1, q: cur.q };
    for (let i = 0; i < 4; i++) {
      const ch = pick === i, ok = i === cur.a, shown = pick !== null;
      qz['o' + i] = cur.o[i];
      qz['b' + i] = () => { if (s.picks[s.qi] !== null) return; const p = s.picks.slice(); p[s.qi] = i; this.setState({ picks: p }); };
      qz['s' + i] = OPTBASE + (shown && ok ? 'border: 3px solid #14532D; background: #E6F4EC; color: #14532D' : ch ? 'border: 3px solid #9F1239; background: #FBEAE8; color: #7F1D1D' : 'border: 2px solid #C9D6EA; background: #FFFFFF; color: #0B2559');
      qz['k' + i] = 'flex: none; width: 34px; height: 34px; display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; font-weight: 700; ' + (shown && ok ? 'background: #14532D; color: #FFFFFF' : ch ? 'background: #9F1239; color: #FFFFFF' : 'background: #EAF1FB; color: #0B2559');
    }
    for (let i = 0; i < 5; i++) {
      const p = s.picks[i];
      qz['p' + i] = 'width: 56px; height: 8px; border-radius: 999px; background: ' + (i === s.qi ? '#0B2559' : p === null ? '#DCE2EE' : p === QZ[i].a ? '#5CC8A0' : '#F0386B');
    }
    const score = s.picks.filter((p, i) => p === QZ[i].a).length;
    const fire = s.qdone ? (score >= 3 ? 'ok' : 'bad') : pick === null ? '' : pick === cur.a ? 'ok' : 'bad';
    const tilt = fire === 'bad' ? 9 : 0, dyp = 176 * Math.sin(tilt * Math.PI / 180);
    const EASE = ' transition: transform .7s cubic-bezier(.3,1.5,.5,1)';
    qz.fireOk = 'display: ' + (fire === 'ok' ? 'inline' : 'none');
    qz.fireBad = 'display: ' + (fire === 'bad' ? 'inline' : 'none');
    qz.rockCls = fire ? '' : 'rock';
    qz.beamStyle = 'transform: rotate(' + tilt + 'deg); transform-box: view-box; transform-origin: 260px 182px;' + EASE;
    qz.panL = 'transform: translateY(' + (-dyp).toFixed(1) + 'px);' + EASE;
    qz.panR = 'transform: translateY(' + dyp.toFixed(1) + 'px);' + EASE;
    qz.fb = pick === null ? 'Elige una respuesta.' : (pick === cur.a ? '¡Correcto! ' : 'No es correcto. La respuesta correcta es: ' + cur.o[cur.a] + '. ') + cur.e;
    qz.fbStyle = FB(pick === null ? '' : pick === cur.a ? 'ok' : 'bad');
    qz.nextWrap = 'margin-top: 18px; visibility: ' + (pick === null ? 'hidden' : 'visible');
    qz.nextTxt = s.qi === 4 ? 'Ver resultado' : 'Siguiente pregunta';
    qz.next = () => { if (s.qi === 4) this.setState({ qdone: true }); else this.setState({ qi: s.qi + 1 }); };
    qz.score = score;
    qz.resTitle = score >= 3 ? '¡Aprobaste Estática!' : 'Casi lo logras';
    qz.resMsg = score === 5 ? 'Respondiste todo bien. Dominas el equilibrio de fuerzas y de momentos.' : score >= 3 ? 'Buen trabajo. Repasa los contenidos de las preguntas que fallaste.' : 'Vuelve a los contenidos, repasa los retos y repite la evaluación.';
    qz.restart = () => this.setState({ qi: 0, picks: [null, null, null, null, null], qdone: false });
    V.qz = qz;
    {
      const ANS = { r1: 'eq', r2: 'izq', r3: 'eq', r4: 'der', r5: 'eq', r6: 'izq' };
      const EXP = {
        r1: 'Izquierda: 20 × 2 = 40; derecha: 20 × 2 = 40. Los momentos son iguales (Στ = 0).',
        r2: 'Izquierda: 20 × 2 = 40; derecha: 10 × 2 = 20. Gana el lado izquierdo y baja.',
        r3: 'Izquierda: 20 × 1 = 20; derecha: 10 × 2 = 20. Los momentos son iguales (Στ = 0).',
        r4: 'Izquierda: 10 × 1 = 10; derecha: 20 × 2 = 40. Gana el lado derecho y baja.',
        r5: 'Izquierda: 30 × 2 = 60; derecha: 20 × 3 = 60. Los momentos son iguales (Στ = 0).',
        r6: 'Izquierda: 10 × 4 = 40; derecha: 20 × 1 = 20. Gana el lado izquierdo y baja.' };
      const LBL = { eq: 'se equilibra', izq: 'gira a la izquierda', der: 'gira a la derecha' };
      V.rg = {}; let okN = 0;
      Object.keys(ANS).forEach((k) => {
        const v = s.rg[k] || '';
        const good = v === ANS[k];
        if (s.rchk && good) okN++;
        V.rg[k] = {
          id: 'sel-' + k + '-' + s.rn,
          set: (e) => this.setState({ rg: Object.assign({}, this.state.rg, { [k]: e.target.value }), rchk: false }),
          cls: 'cin-rf' + (s.rchk ? (good ? ' ok' : ' no') : ''),
          head: !s.rchk ? '' : !v ? 'Sin responder.' : good ? '✓ Correcto.' : '✗ Revisa tu respuesta.',
          exp: s.rchk ? (good ? '' : 'La respuesta correcta es: ' + LBL[ANS[k]] + '. ') + EXP[k] : '' };
      });
      V.rs2 = {
        count: s.rchk ? okN + ' de 6 respuestas correctas.' : 'Completa las 6 respuestas y compruébalas.',
        pct: s.rchk ? Math.round(100 * okN / 6) + ' %' : '',
        w: 'width: ' + (s.rchk ? Math.round(100 * okN / 6) : 0) + '%',
        reset: () => this.setState({ rg: {}, rn: this.state.rn + 1, rchk: false }),
        check: () => this.setState({ rchk: true }) };
      V.ms = { done: [1, 2, 3].filter((n) => s.ms[n]).length, w: 'width: ' + Math.round(100 * [1, 2, 3].filter((n) => s.ms[n]).length / 3) + '%' };
      [1, 2, 3].forEach((n) => {
        V.ms['c' + n] = 'cin-chk' + (s.ms[n] ? ' on' : '');
        V.ms['a' + n] = s.ms[n] ? 'true' : 'false';
        V.ms['t' + n] = () => this.setState({ ms: Object.assign({}, this.state.ms, { [n]: !this.state.ms[n] }) });
      });
      const PN = parseFloat(String(s.pa).replace(',', '.'));
      const pOk = Math.abs(PN - 3) < 0.01 && s.pg === 2;
      V.pa = { v: s.pa, set: (e) => this.setState({ pa: e.target.value, pchk: false }), check: () => this.setState({ pchk: true }),
        good: s.pchk && pOk, bad: s.pchk && !pOk };
      V.pg = {};
      [1, 2, 3].forEach((n) => {
        V.pg['c' + n] = 'cin-pg txt' + (s.pg === n ? ' on' : '') + (s.pchk && !pOk && n === 2 ? ' right' : '');
        V.pg['a' + n] = s.pg === n ? 'true' : 'false';
        V.pg['s' + n] = () => this.setState({ pg: n, pchk: false });
      });
    }
    V.wms = { done: [1, 2, 3].filter((n) => s.wms[n]).length, w: 'width: ' + Math.round(100 * [1, 2, 3].filter((n) => s.wms[n]).length / 3) + '%' };
    [1, 2, 3].forEach((n) => {
      V.wms['c' + n] = 'cin-chk' + (s.wms[n] ? ' on' : '');
      V.wms['a' + n] = s.wms[n] ? 'true' : 'false';
      V.wms['t' + n] = () => this.setState({ wms: Object.assign({}, this.state.wms, { [n]: !this.state.wms[n] }) });
    });
    V.goAct = () => { this.go(6); setTimeout(() => { try { const el = document.getElementById('actividad'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }, 120); };
    V.phetOpen = s.phetOpen;
    V.openPhet = () => this.setState({ phetOpen: true });
    V.closePhet = () => this.setState({ phetOpen: false });
    return V;
  }
}
if (window.actExtend) actExtend(Component);
dcMount(Component, 'tpl', 'app');
