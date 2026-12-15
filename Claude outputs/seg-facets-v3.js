    var open = null, nlDone = false, nlText = '';
    function vals(f, v){ return v.length ? v.map(function(i){ return f[2][i][0]; }).join(', ') : 'Any'; }
    function field(d, key){ var p = key.split('-').map(Number); return d.facets[p[0]][1][p[1]]; }
    function init(d){
      if (d.groups) return;
      d.gop = 'and';
      d.groups = d.facets.map(function(sec, si){
        var rows = [];
        sec[1].forEach(function(f, fi){ var v = []; f[2].forEach(function(o, oi){ if (o[2]) v.push(oi); }); if (v.length) rows.push({ f: si + '-' + fi, v: v }); });
        return { op: 'and', rows: rows };
      }).filter(function(g){ return g.rows.length; });
    }
    function nrows(d){ return d.groups.reduce(function(n, g){ return n + g.rows.length; }, 0); }
    function addMenu(d, target){
      return d.facets.map(function(sec){ return '<div class="sg-mh">' + sec[0] + '</div>' + sec[1].map(function(f){ var fi = sec[1].indexOf(f), si = d.facets.indexOf(sec); return '<button type="button" class="sg-mi" data-sg-addf="' + si + '-' + fi + '" data-sg-to="' + target + '">' + f[0] + '</button>'; }).join(''); }).join('')
        + '<div class="sg-mh">More</div><div class="sg-mi text-slate-500">Owner, stage, any CRM field…</div>';
    }
    function facets(){
      var d = T[type]; init(d);
      var h = '<div class="sg-nl"><textarea rows="2" data-sg-nl placeholder="Describe a segment. US fintech prospects over $50K, demos and proposals">' + e(nlText) + '</textarea><div class="sg-nlh"><span class="w-3 h-3 rounded-[3px]" style="background:linear-gradient(135deg,#FF7A4D,#C5A6E8)"></span>Neuma sets the filters. Press Enter.</div></div>'
        + (nlDone ? '<div class="sg-nlok">Set from your description. Edit any filter below.</div>' : '');
      h += '<div class="sg-fh">Looking at</div><div class="relative"><button type="button" class="sg-dd" data-sg-open-menu="type">' + d.label + '<i>' + d.n + ' ▾</i></button>'
        + '<div class="sg-menu' + (open === 'type' ? '' : ' hidden') + '">' + Object.keys(T).map(function(k){ return '<button type="button" class="sg-mi' + (k === type ? ' on' : '') + '" data-sg-type="' + k + '">' + T[k].label + '<i>' + T[k].n + '</i></button>'; }).join('') + '</div></div>';
      h += '<div class="sg-fh flex items-center">Filters<span class="ml-1.5 normal-case tracking-normal font-medium text-slate-400">' + nrows(d) + '</span></div>'
        + '<div class="flex items-center gap-2"><div class="relative"><button type="button" class="sg-btn sg-btn-p" data-sg-open-menu="addtop">+ Add filter</button><div class="sg-menu' + (open === 'addtop' ? '' : ' hidden') + '" style="width:240px;right:auto">' + addMenu(d, 'last') + '</div></div>'
        + '<button type="button" class="sg-btn" data-sg-addgroup>+ Add group</button></div>';
      h += '<div class="mt-3">' + d.groups.map(function(g, gi){
        var rows = g.rows.map(function(r, ri){ var f = field(d, r.f), key = gi + '.' + ri;
          return (ri ? '<div class="sg-conj"><button type="button" class="sg-op" data-sg-op="' + gi + '">' + g.op + '</button></div>' : '')
            + '<div class="relative"><button type="button" class="sg-af" data-sg-open-menu="' + key + '"><span class="k">' + f[0] + '</span><span class="v">' + e(vals(f, r.v)) + '</span><span class="x" data-sg-rm="' + key + '">×</span></button>'
            + '<div class="sg-menu' + (open === key ? '' : ' hidden') + '">' + f[2].map(function(o, oi){ return '<label class="sg-opt"><input type="' + (f[1] === 'r' ? 'radio' : 'checkbox') + '" class="accent-brand-600" name="sg-' + type + '-' + key + '-NAME" data-sg-val="' + key + '-' + oi + '"' + (r.v.indexOf(oi) > -1 ? ' checked' : '') + '><span>' + e(o[0]) + '</span>' + (o[1] ? '<i>' + o[1] + '</i>' : '') + '</label>'; }).join('') + '</div></div>';
        }).join('');
        return (gi ? '<div class="sg-gconj"><button type="button" class="sg-op sg-gop" data-sg-gop>' + d.gop + '</button></div>' : '')
          + '<div class="sg-group"><div class="flex items-center mb-2"><span class="text-[11.5px] font-semibold text-slate-500">Group ' + (gi + 1) + '</span><span class="text-[11.5px] text-slate-400 ml-1.5">· match ' + (g.op === 'and' ? 'all' : 'any') + '</span><button type="button" class="ml-auto text-[11.5px] text-slate-400 hover:text-slate-700" data-sg-rmg="' + gi + '">Remove</button></div>'
          + (rows || '<div class="text-[12px] text-slate-400 py-1">No filters yet</div>')
          + '<div class="relative mt-1.5"><button type="button" class="sg-addf" data-sg-open-menu="addg' + gi + '">+ Filter</button><div class="sg-menu' + (open === 'addg' + gi ? '' : ' hidden') + '">' + addMenu(d, gi) + '</div></div></div>';
      }).join('') + '</div>';
      $$('[data-sg-facets]').forEach(function(box, k){ box.innerHTML = h.replace(/NAME/g, k); });
      var b = $('[data-sg-open] [data-sg-n]'); if (b) b.textContent = nrows(d);
    }
