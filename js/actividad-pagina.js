/* Página Actividad: quiz de Wayground dividido en 3 pasos (El reto, Juega el quiz, Repasa) con 3 misiones. */
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { menuOpen: false, step: 0, wms: {} }; }

  go(i) {
    this.setState({ step: i, menuOpen: false }, () => {
      const el = document.getElementById('av-pasos');
      const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    });
  }

  renderVals() {
    const s = this.state, w = s.wms || {};
    const n = [1, 2, 3].filter((k) => w[k]).length;
    const step = (i) => ({
      sel: s.step === i ? 'true' : 'false',
      hid: s.step !== i,
      cls: 'av-step' + (s.step === i ? ' is-on' : '') + (s.step > i ? ' is-done' : ''),
      go: () => this.go(i)
    });
    const wms = { done: n, w: 'width: ' + Math.round((100 * n) / 3) + '%' };
    [1, 2, 3].forEach((k) => {
      wms['a' + k] = w[k] ? 'true' : 'false';
      wms['l' + k] = w[k] ? 'is-done' : '';
      wms['t' + k] = () => { const m = Object.assign({}, this.state.wms); m[k] = !m[k]; this.setState({ wms: m }); };
    });
    const res = n === 3
      ? { title: '¡Completaste las 3 misiones!', text: 'Muy bien. Si alguna pregunta te costó, repasa ese tema abajo y vuelve a jugar para mejorar tu resultado.' }
      : n === 0
        ? { title: 'Todavía no marcaste misiones', text: 'Vuelve al paso 2, juega el quiz y marca cada misión cuando la termines.' }
        : { title: 'Vas bien: ' + n + ' de 3 misiones', text: 'Te falta poco. Repasa el tema que más te costó y vuelve al quiz para completar las misiones que faltan.' };
    return {
      menuOpen: s.menuOpen,
      toggleMenu: () => this.setState({ menuOpen: !s.menuOpen }),
      s0: step(0), s1: step(1), s2: step(2),
      wms, res
    };
  }
}
dcMount(Component, 'tpl', 'app');
