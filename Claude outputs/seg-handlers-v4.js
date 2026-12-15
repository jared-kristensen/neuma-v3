    root.addEventListener('click', function(ev){
      var t;
      if ((t = ev.target.closest('[data-sg-tab]'))) { tab = t.getAttribute('data-sg-tab'); render(); return; }
      if (ev.target.closest('[data-sg-cmp]')) { cmp = !cmp; tab = 'analyze'; render(); return; }
      if ((t = ev.target.closest('[data-sg-by]'))) { by = t.getAttribute('data-sg-by'); render(); return; }
      if (ev.target.closest('[data-sg-open]')) { drawer(true); return; }
      if (ev.target.closest('[data-sg-close]') || ev.target.closest('[data-sg-ov]')) { drawer(false); return; }
      if ((t = ev.target.closest('[data-sg-rm]'))) { var q = t.getAttribute('data-sg-rm').split('.').map(Number); G.groups[q[0]].rows.splice(q[1], 1); open = null; facets(); return; }
      if ((t = ev.target.closest('[data-sg-rmg]'))) { G.groups.splice(+t.getAttribute('data-sg-rmg'), 1); open = null; type = G.groups[0].t; by = null; facets(); render(); return; }
      if ((t = ev.target.closest('[data-sg-gt]'))) { var gi = +t.getAttribute('data-sg-gt'), k = t.getAttribute('data-sg-type'), g = G.groups[gi]; if (g.t !== k) { g.t = k; g.rows = gi === 0 ? defRows(k) : []; } open = null; if (gi === 0) { type = k; by = null; render(); } facets(); return; }
      if ((t = ev.target.closest('[data-sg-addf]'))) { var to = t.getAttribute('data-sg-to'), gj = to === 'last' ? G.groups.length - 1 : +to; G.groups[gj].rows.push({ f: t.getAttribute('data-sg-addf'), v: [] }); open = gj + '.' + (G.groups[gj].rows.length - 1); facets(); return; }
      if (ev.target.closest('[data-sg-addgroup]')) { G.groups.push({ op: 'and', t: G.groups.length ? G.groups[G.groups.length - 1].t : 'prospects', rows: [] }); open = 't' + (G.groups.length - 1); facets(); return; }
      if ((t = ev.target.closest('[data-sg-op]'))) { var gg = G.groups[+t.getAttribute('data-sg-op')]; gg.op = gg.op === 'and' ? 'or' : 'and'; facets(); return; }
      if (ev.target.closest('[data-sg-gop]')) { G.gop = G.gop === 'and' ? 'or' : 'and'; facets(); return; }
      if ((t = ev.target.closest('[data-sg-open-menu]'))) { var mk = t.getAttribute('data-sg-open-menu'); open = open === mk ? null : mk; facets(); return; }
      if (open && !ev.target.closest('.sg-menu')) { open = null; facets(); }
    });
    root.addEventListener('change', function(ev){ var t = ev.target.closest('[data-sg-val]'); if (!t) return; var m = t.getAttribute('data-sg-val').split('-'), q = m[0].split('.').map(Number), oi = +m[1], g = G.groups[q[0]], r = g.rows[q[1]], f = field(g.t, r.f);
      if (f[1] === 'r') r.v = [oi]; else { var k = r.v.indexOf(oi); if (t.checked && k < 0) r.v.push(oi); if (!t.checked && k > -1) r.v.splice(k, 1); r.v.sort(); } facets(); });
    root.addEventListener('keydown', function(ev){ var t = ev.target.closest('[data-sg-nl]'); if (!t || ev.key !== 'Enter') return; ev.preventDefault(); if (!t.value.trim()) return;
      var v = t.value, has = function(re){ return re.test(v); }, ks = [];
      if (has(/prospect|deal|demo|discover|proposal/i)) ks.push('prospects'); if (has(/client|customer|renew/i)) ks.push('clients'); if (has(/meeting|standup|sync|huddle/i)) ks.push('meetings'); if (has(/team/i)) ks.push('teams'); if (has(/project/i)) ks.push('projects');
      if (!ks.length) ks = ['prospects'];
      G = { gop: has(/\bor\b/i) ? 'or' : 'and', groups: ks.map(function(k){ return { op: 'and', t: k, rows: defRows(k) }; }) };
      type = ks[0]; by = null; nlDone = true; nlText = v; open = null; facets(); render(); });
    facets(); render(); drawer(true);
