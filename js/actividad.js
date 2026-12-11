/* Actividad: quiz de Wayground integrado en la propia página (sin ventanas extra), con el formato de la práctica.
   Se engancha a cada página: window.actExtend(Component). */
(function () {
  function scrollAct() {
    try { var el = document.getElementById('actividad'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }
  window.actExtend = function (C) {
    var orig = C.prototype.renderVals;
    C.prototype.renderVals = function () {
      var V = orig.call(this), s = this.state || {}, self = this, w = s.wms || {};
      var n = [1, 2, 3].filter(function (k) { return w[k]; }).length;
      var A = {
        actOpen: !!s.actOpen,
        openAct: function (e) { try { if (e && e.preventDefault) e.preventDefault(); } catch (x) {} self.setState({ actOpen: true, menuOpen: false }, function () { setTimeout(scrollAct, 60); }); },
        closeAct: function () { self.setState({ actOpen: false }); },
        wms: { done: n, w: 'width: ' + Math.round(100 * n / 3) + '%' }
      };
      [1, 2, 3].forEach(function (k) {
        A.wms['c' + k] = 'act-chk' + (w[k] ? ' on' : '');
        A.wms['a' + k] = w[k] ? 'true' : 'false';
        A.wms['t' + k] = function () { var m = Object.assign({}, self.state.wms || {}); m[k] = !m[k]; self.setState({ wms: m }); };
      });
      return Object.assign({}, V, A);
    };
  };
})();
