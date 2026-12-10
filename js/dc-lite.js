/* dc-lite: renders the portal's page templates ({{holes}}, <sc-if>, <sc-for>) in a plain web page.
   Uses morphdom (loaded before this file) so that videos, simulations and sliders keep their state. */
(function () {
  'use strict';
  var EVENTS = { onclick: ['click'], onchange: ['input', 'change'], oninput: ['input'], onfocus: ['focusin'], onmouseenter: ['mouseover'] };
  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;

  function lookup(path, scopes) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var v;
    for (var i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i] && Object.prototype.hasOwnProperty.call(scopes[i], parts[0])) { v = scopes[i][parts[0]]; break; }
    }
    for (var k = 1; k < parts.length && v != null; k++) v = v[parts[k]];
    return v;
  }
  function str(v) { return v == null || v === false ? '' : String(v); }
  function whole(s) { var m = /^\s*\{\{\s*([^}]*?)\s*\}\}\s*$/.exec(s); return m ? m[1] : null; }

  function processChildren(parent, scopes) {
    var kids = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < kids.length; i++) processNode(kids[i], scopes);
  }

  function processNode(node, scopes) {
    if (node.nodeType === 3) {
      if (node.nodeValue.indexOf('{{') >= 0) node.nodeValue = node.nodeValue.replace(HOLE, function (_, p) { return str(lookup(p, scopes)); });
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-if') {
      var ok = lookup(whole(node.getAttribute('value')) || 'false', scopes);
      if (ok) { processChildren(node, scopes); unwrap(node); } else node.parentNode.removeChild(node);
      return;
    }
    if (tag === 'sc-for') {
      var list = lookup(whole(node.getAttribute('list')) || '', scopes) || [];
      var as = node.getAttribute('as') || 'item';
      var frag = node.ownerDocument.createDocumentFragment();
      for (var j = 0; j < list.length; j++) {
        var sc = {}; sc[as] = list[j]; sc.$index = j;
        var box = node.ownerDocument.createElement('div');
        for (var c = node.firstChild; c; c = c.nextSibling) box.appendChild(c.cloneNode(true));
        processChildren(box, scopes.concat([sc]));
        while (box.firstChild) frag.appendChild(box.firstChild);
      }
      node.parentNode.replaceChild(frag, node);
      return;
    }
    var attrs = Array.prototype.slice.call(node.attributes);
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name, val = attrs[a].value;
      if (name.indexOf('hint-placeholder') === 0) { node.removeAttribute(name); continue; }
      if (val.indexOf('{{') < 0) continue;
      var w = whole(val);
      if (EVENTS[name]) {
        node.removeAttribute(name);
        var fn = w ? lookup(w, scopes) : null;
        if (typeof fn === 'function') {
          node.__h = node.__h || {};
          EVENTS[name].forEach(function (t) { node.__h[t] = fn; });
          node.setAttribute('data-h', '1');
        }
        continue;
      }
      if (w) {
        var v = lookup(w, scopes);
        if (v === false || v == null) node.removeAttribute(name);
        else node.setAttribute(name, v === true ? '' : String(v));
      } else {
        node.setAttribute(name, val.replace(HOLE, function (_, p) { return str(lookup(p, scopes)); }));
      }
    }
    if (tag === 'input' && node.hasAttribute('value')) node.value = node.getAttribute('value');
    processChildren(node, scopes);
  }

  function unwrap(el) {
    var p = el.parentNode;
    while (el.firstChild) p.insertBefore(el.firstChild, el);
    p.removeChild(el);
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (u, cb) {
    var patch = typeof u === 'function' ? u(this.state, this.props) : u;
    this.state = Object.assign({}, this.state, patch);
    var self = this;
    if (cb) (self.__cbs = self.__cbs || []).push(cb);
    if (!self.__queued) {
      self.__queued = true;
      Promise.resolve().then(function () {
        self.__queued = false;
        self.__render();
        var cbs = self.__cbs || []; self.__cbs = [];
        cbs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
      });
    }
  };
  window.DCLogic = DCLogic;

  var INERT = document.implementation.createHTMLDocument('');
  window.dcMount = function (Component, tplId, rootId) {
    var tpl = document.getElementById(tplId);
    var root = document.getElementById(rootId);
    var inst = new Component({});
    inst.__render = function () {
      var vals = inst.renderVals();
      var next = INERT.createElement('div');
      next.appendChild(INERT.importNode(tpl.content, true));
      processChildren(next, [vals]);
      morphdom(root, next, {
        childrenOnly: true,
        onBeforeElUpdated: function (from, to) {
          from.__h = to.__h;
          if (from.tagName === 'SELECT') return false; // conserva la opción elegida por la persona
          return true;
        }
      });
    };
    function dispatch(type) {
      root.addEventListener(type, function (e) {
        var el = e.target;
        while (el && el !== root) {
          if (el.__h && el.__h[type]) {
            if (type === 'mouseover' && el.contains(e.relatedTarget)) return;
            if (type === 'click' && el.tagName === 'A' && !el.getAttribute('href')) e.preventDefault();
            el.__h[type](e);
            return;
          }
          el = el.parentNode;
        }
      });
    }
    ['click', 'input', 'change', 'focusin', 'mouseover'].forEach(dispatch);
    inst.__render();
    if (typeof inst.componentDidMount === 'function') inst.componentDidMount();
    window.addEventListener('pagehide', function () { if (typeof inst.componentWillUnmount === 'function') inst.componentWillUnmount(); });
    return inst;
  };
})();
