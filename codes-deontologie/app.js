/* Codes de déontologie des psychologues en Europe : page interactive.
   Les données sont dans codes.js, les styles dans style.css. */
(function () {
  var root = document.getElementById("pgd-root");
  if (!root) return;

  var SVGNS = "http://www.w3.org/2000/svg";
  var NIV = ["Non traité", "Traité en partie", "Règle explicite"];
  var codes = DATA.codes;
  var themes = DATA.themes;

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function s(tag, attrs, kids) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs || {}) {
      if (k === "text") e.textContent = attrs[k];
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function dot(n, label) {
    return h("span", { "class": "pgd-dot n" + n, role: "img", "aria-label": label || NIV[n], title: label || NIV[n] });
  }
  function codeById(id) { for (var i = 0; i < codes.length; i++) if (codes[i].id === id) return codes[i]; }

  var state = { tab: "matrice", cat: "tous", sort: null, sel: null, fiche: codes[0].id };

  /* ---------- En-tête et constats ---------- */
  root.className = "pgd";
  root.appendChild(h("header", { "class": "pgd-head" }, [
    h("span", { "class": "pgd-kicker", text: "Déontologie" }),
    h("p", { "class": "pgd-intro", text: "Seize codes comparés d'un coup d'œil : ce qu'ils disent du secret, des mineurs, des relations avec les patients, du numérique et des sanctions. Cliquez sur une case pour lire la synthèse, ou ouvrez la fiche d'un code." }),
    h("p", { "class": "pgd-date", text: "Relevé du " + DATA.releve })
  ]));
  root.appendChild(h("div", { "class": "pgd-stats" }, DATA.constats.map(function (c) {
    return h("div", { "class": "pgd-stat" }, [h("b", { text: c.chiffre }), h("span", { text: c.texte })]);
  })));

  /* ---------- Onglets ---------- */
  var TABS = [["matrice", "Comparer"], ["fiches", "Fiches par code"], ["frise", "Frise des versions"]];
  var tabBar = h("div", { "class": "pgd-tabs", role: "tablist" });
  var panel = h("div", { role: "tabpanel" });
  TABS.forEach(function (t) {
    tabBar.appendChild(h("button", { "class": "pgd-tab", role: "tab", type: "button", "data-t": t[0], text: t[1],
      onclick: function () { state.tab = t[0]; render(); } }));
  });
  root.appendChild(tabBar);
  root.appendChild(panel);

  /* ---------- Vue 1 : matrice ---------- */
  function viewMatrice() {
    var wrap = h("div");
    var chips = h("div", { "class": "pgd-chips", role: "group", "aria-label": "Filtrer par type de code" });
    [["tous", "Tous"]].concat(Object.keys(DATA.categories).map(function (k) { return [k, DATA.categories[k]]; }))
      .forEach(function (c) {
        chips.appendChild(h("button", { "class": "pgd-chip", type: "button", "aria-pressed": String(state.cat === c[0]), text: c[1],
          onclick: function () { state.cat = c[0]; state.sel = null; render(); } }));
      });
    var legend = h("div", { "class": "pgd-legend" }, [2, 1, 0].map(function (n) {
      return h("span", null, [dot(n), NIV[n]]);
    }));
    wrap.appendChild(h("div", { "class": "pgd-bar" }, [chips, legend]));

    var list = codes.filter(function (c) { return state.cat === "tous" || c.cat === state.cat; });
    if (state.sort) {
      list = list.slice().sort(function (a, b) { return b.niv[state.sort] - a.niv[state.sort]; });
    }

    var headRow = h("tr", null, [h("th", { "class": "pgd-rowhead", scope: "col", text: "Code" })]);
    themes.forEach(function (t) {
      headRow.appendChild(h("th", { scope: "col" }, [h("button", { type: "button", title: "Trier par « " + t.nom + " »",
        "data-sorted": String(state.sort === t.id), text: t.court + (state.sort === t.id ? " ▼" : ""),
        onclick: function () { state.sort = state.sort === t.id ? null : t.id; render(); } })]));
    });
    var body = h("tbody");
    list.forEach(function (c) {
      var tr = h("tr", null, [h("td", { "class": "pgd-rowhead" }, [h("button", { type: "button", title: "Ouvrir la fiche", "aria-label": c.court + " (" + DATA.categories[c.cat] + "), ouvrir la fiche",
        onclick: function () { state.fiche = c.id; state.tab = "fiches"; render(); } }, [c.court, h("small", { text: DATA.categories[c.cat] })])])]);
      themes.forEach(function (t) {
        var n = c.niv[t.id];
        var on = state.sel && state.sel.code === c.id && state.sel.theme === t.id;
        tr.appendChild(h("td", null, [h("button", { "class": "pgd-cell", type: "button", "aria-pressed": String(!!on),
          "aria-label": c.court + ", " + t.nom + " : " + NIV[n],
          onclick: function () { state.sel = on ? null : { code: c.id, theme: t.id }; render(); } }, [dot(n)])]));
      });
      body.appendChild(tr);
    });
    var foot = h("tr", null, [h("td", { "class": "pgd-rowhead", text: "Règles explicites" })]);
    themes.forEach(function (t) {
      var k = list.filter(function (c) { return c.niv[t.id] === 2; }).length;
      foot.appendChild(h("td", { text: k + " / " + list.length }));
    });
    wrap.appendChild(h("div", { "class": "pgd-scroll" }, [h("table", { "class": "pgd-matrix" }, [h("thead", null, [headRow]), body, h("tfoot", null, [foot])])]));

    if (state.sel) {
      var c = codeById(state.sel.code), t = themes.filter(function (x) { return x.id === state.sel.theme; })[0];
      wrap.appendChild(h("div", { "class": "pgd-detail", "aria-live": "polite" }, [
        h("h3", { text: t.nom + " : " + c.court }),
        h("div", { "class": "pgd-meta" }, [dot(c.niv[t.id]), NIV[c.niv[t.id]]]),
        h("p", { text: c[t.id] }),
        h("button", { "class": "pgd-link", type: "button", text: "Voir toute la fiche de ce code",
          onclick: function () { state.fiche = c.id; state.tab = "fiches"; render(); } })
      ]));
    } else {
      wrap.appendChild(h("p", { "class": "pgd-hint", text: "Cliquez sur une pastille pour lire la synthèse, sur un thème pour trier, ou sur un code pour ouvrir sa fiche." }));
    }
    return wrap;
  }

  /* ---------- Vue 2 : fiches ---------- */
  function viewFiches() {
    var wrap = h("div");
    var pick = h("div", { "class": "pgd-pick", role: "group", "aria-label": "Choisir un code" });
    codes.forEach(function (c) {
      pick.appendChild(h("button", { "class": "pgd-chip", type: "button", "aria-pressed": String(state.fiche === c.id), text: c.court,
        onclick: function () { state.fiche = c.id; render(); } }));
    });
    wrap.appendChild(pick);

    var c = codeById(state.fiche);
    var tags = [h("span", { "class": "pgd-tag", text: DATA.categories[c.cat] })];
    if (c.aSurveiller) tags.push(h("span", { "class": "pgd-tag warn", text: "Révision à surveiller" }));
    var rows = [
      ["Version en vigueur", c.version], ["Statut et portée", c.portee], ["Structure", c.structure], ["Principes", c.principes]
    ].map(function (r) {
      return h("div", { "class": "pgd-row" }, [h("div", { "class": "pgd-row-k", text: r[0] }), h("div", { "class": "pgd-row-v", text: r[1] })]);
    });
    themes.forEach(function (t) {
      rows.push(h("div", { "class": "pgd-row" }, [h("div", { "class": "pgd-row-k" }, [dot(c.niv[t.id]), t.nom]), h("div", { "class": "pgd-row-v", text: c[t.id] })]));
    });
    rows.push(h("div", { "class": "pgd-row" }, [h("div", { "class": "pgd-row-k", text: "Points singuliers" }), h("div", { "class": "pgd-row-v", text: c.singulier })]));

    wrap.appendChild(h("article", { "class": "pgd-fiche" }, [
      h("div", { "class": "pgd-fiche-head" }, [
        h("div", { "class": "pgd-fiche-zone", text: c.zone }),
        h("h3", { text: c.nom }),
        h("div", { "class": "pgd-tags" }, tags),
        h("a", { "class": "pgd-cta", href: c.lien, target: "_blank", rel: "noopener", text: "Lire le texte officiel →" })
      ]),
      h("div", { "class": "pgd-fiche-body" }, rows)
    ]));

    var i = codes.indexOf(c);
    var prev = codes[(i - 1 + codes.length) % codes.length], next = codes[(i + 1) % codes.length];
    wrap.appendChild(h("div", { "class": "pgd-nav" }, [
      h("button", { "class": "pgd-btn", type: "button", text: "← " + prev.court, onclick: function () { state.fiche = prev.id; render(); } }),
      h("button", { "class": "pgd-btn", type: "button", text: next.court + " →", onclick: function () { state.fiche = next.id; render(); } })
    ]));
    return wrap;
  }

  /* ---------- Vue 3 : frise ---------- */
  function viewFrise() {
    var Y0 = 1955, Y1 = 2027, L = 170, R = 20, W = 900, rowH = 30, top = 34;
    var list = codes.slice().sort(function (a, b) { return b.annee - a.annee; });
    var H = top + list.length * rowH + 16;
    function x(y) { return L + (y - Y0) / (Y1 - Y0) * (W - L - R); }
    var svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Frise des versions des codes, de 1960 à aujourd'hui" });
    for (var y = 1960; y <= 2020; y += 10) {
      svg.appendChild(s("line", { x1: x(y), x2: x(y), y1: top - 8, y2: H - 10, stroke: "#e6e3ef" }));
      svg.appendChild(s("text", { x: x(y), y: top - 14, "text-anchor": "middle", "font-size": 12, fill: "#6b6880", text: String(y) }));
    }
    list.forEach(function (c, i) {
      var cy = top + i * rowH + rowH / 2;
      var g = s("g", { "class": "pgd-frow", tabindex: "0", role: "button", "aria-label": c.court + " : version de " + c.annee + ", ouvrir la fiche",
        onclick: function () { state.fiche = c.id; state.tab = "fiches"; render(); },
        onkeydown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); state.fiche = c.id; state.tab = "fiches"; render(); } } });
      g.appendChild(s("rect", { x: 0, y: cy - rowH / 2 + 2, width: W, height: rowH - 4, rx: 6, fill: "transparent" }));
      g.appendChild(s("text", { x: L - 12, y: cy + 4, "text-anchor": "end", "font-size": 13, fill: "#1d1b2e", text: c.court }));
      var all = (c.anciennes || []).concat(c.modifs || []);
      var first = all.length ? Math.min.apply(null, all.concat([c.annee])) : c.annee;
      if (first < c.annee) g.appendChild(s("line", { x1: x(first), x2: x(c.annee), y1: cy, y2: cy, stroke: "#c9c5d6", "stroke-width": 2 }));
      all.forEach(function (a) {
        g.appendChild(s("circle", { cx: x(a), cy: cy, r: 4.5, fill: "#fff", stroke: "#8d88a3", "stroke-width": 2 }, [s("title", { text: c.court + " : version de " + a })]));
      });
      if (c.aSurveiller) g.appendChild(s("circle", { cx: x(c.annee), cy: cy, r: 10, fill: "none", stroke: "#b35c00", "stroke-width": 2, "stroke-dasharray": "3 2" }));
      g.appendChild(s("circle", { cx: x(c.annee), cy: cy, r: 6.5, fill: "#6b3fd4" }, [s("title", { text: c.court + " : version en vigueur, " + c.annee })]));
      svg.appendChild(g);
    });
    var wrap = h("div");
    wrap.appendChild(h("div", { "class": "pgd-legend", style: "margin-bottom:10px" }, [
      h("span", null, [h("span", { "class": "pgd-dot", style: "background:#6b3fd4;border-color:#6b3fd4" }), "Version en vigueur"]),
      h("span", null, [h("span", { "class": "pgd-dot", style: "background:#fff;border-color:#8d88a3;width:12px;height:12px" }), "Versions antérieures ou modifications"]),
      h("span", null, [h("span", { "class": "pgd-dot", style: "border:2px dashed #b35c00" }), "Révision à surveiller"])
    ]));
    wrap.appendChild(h("div", { "class": "pgd-frise" }, [svg]));
    wrap.appendChild(h("p", { "class": "pgd-hint", text: codes.filter(function (c) { return c.annee >= 2021; }).length + " codes sur " + codes.length + " ont une version datée de 2021 ou après. Cliquez sur une ligne pour ouvrir la fiche du code." }));
    return wrap;
  }

  /* ---------- Bas de page ---------- */
  var aside = h("div", { "class": "pgd-aside" }, [
    h("div", { "class": "pgd-box" }, [h("h4", { text: "À surveiller" }), h("ul", null, DATA.surveiller.map(function (t) { return h("li", { text: t }); }))]),
    h("div", { "class": "pgd-box" }, [h("h4", { text: "Non couverts" }), h("p", { text: DATA.nonCouverts + " Leurs associations sont membres de l'EFPA et ont en principe un code aligné sur le Meta-Code." })]),
    h("div", { "class": "pgd-box" }, [h("h4", { text: "Comment lire les pastilles" }), h("p", { text: "Chaque code a été lu en entier. Les synthèses sont des résumés, pas des citations, et les pastilles en donnent une lecture simplifiée. Pour un usage formel, reportez-vous au texte officiel." })])
  ]);
  root.appendChild(aside);

  function render() {
    [].forEach.call(tabBar.children, function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-t") === state.tab)); });
    panel.textContent = "";
    panel.appendChild(state.tab === "matrice" ? viewMatrice() : state.tab === "fiches" ? viewFiches() : viewFrise());
  }
  render();
})();
