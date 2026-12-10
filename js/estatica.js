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

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let st = 1;
    try { if (window.location.hash === '#evaluacion') st = 4; } catch (e) {}
    this.state = { menuOpen: false, picks: [null, null, null], step: st, idea: 0, open: {}, zoom: null,
      visited: { [st]: true }, seen: { 0: true }, fz: 0 };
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
