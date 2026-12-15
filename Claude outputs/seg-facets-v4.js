    var open = null, nlDone = false, nlText = '';
    function vals(f, v){ return v.length ? v.map(function(i){ return f[2][i][0]; }).join(', ') : 'Any'; }
    function field(t, key){ var p = key.split('-').map(Number); return T[t].facets[p[0]][1][p[1]]; }
    function defRows(t){ var rows = []; T[t].facets.forEach(function(sec, si){ sec[1].forEach(function(f, fi){ var v = []; f[2].forEach(function(o, oi){ if (o[2]) v.push(oi); }); if (v.length) rows.push({ f: si + '-' + fi, v: v }); }); }); return rows; }
    var G = { gop: 'or', groups: [ { op: 'and', t: 'prospects', rows: defRows('prospects') }, { op: 'and', t: 'clients', rows: [{ f: '0-0', v: [0] }, { f: '0-1', v: [1] }] } ] };
    function nrows(){ return G.groups.reduce(function(n, g){ return n + g.rows.length + 1; }, 0); }
    function addMenu(t, target){
      return T[t].facets.map(function(sec, si){ return '<div class="sg-mh">' + sec[0] + '</div>' + sec[1].map(function(f, fi){ return '<button type="button" class="sg-mi" data-sg-addf="' + si + '-' + fi + '" data-sg-to="' + target + '">' + f[0] + '</button>'; }).join(''); }).join('')
        + '<div class="sg-mh">More</div><div class="sg-mi text-slate-500">Owner, stage, any CRM field…</div>';
    }
    function facets(){
      var h = '<div class="sg-nl"><textarea rows="2" data-sg-nl placeholder="Describe a segment. Fintech prospects in the US, or enterprise clients renewing soon">' + e(nlText) + '</textarea><div class="sg-nlh"><span class="w-3 h-3 rounded-[3px]" style="background:linear-gradient(135deg,#FF7A4D,#C5A6E8)"></span>Neuma sets the filters. Press Enter.</div></div>'
        + (nlDone ? '<div class="sg-nlok">Set from your description. Edit any filter below.</div>' : '');
      var last = G.groups.length ? G.groups[G.groups.length - 1].t : type;
      h += '<div class="sg-fh flex items-center">Filters<span class="ml-1.5 normal-case tracking-normal font-medium text-slate-400">' + nrows() + '</span></div>'
        + '<div class="flex items-center gap-2"><div class="relative"><button type="button" class="sg-btn sg-btn-p" data-sg-open-menu="addtop">+ Add filter</button><div class="sg-menu' + (open === 'addtop' ? '' : ' hidden') + '" style="width:240px;right:auto">' + addMenu(last, 'last') + '</div></div>'
        + '<button type="button" class="sg-btn" data-sg-addgroup>+ Add group</button></div>';
      h += '<div class="mt-3">' + G.groups.map(function(g, gi){
        var tk = 't' + gi;
        var typeRow = '<div class="relative"><button type="button" class="sg-af sg-af-t" data-sg-open-menu="' + tk + '"><span class="k">Type</span><span class="v">' + T[g.t].label + '</span><span class="text-slate-400 text-[11px]">▾</span></button>'
          + '<div class="sg-menu' + (open === tk ? '' : ' hidden') + '">' + Object.keys(T).map(function(k){ return '<button type="button" class="sg-mi' + (k === g.t ? ' on' : '') + '" data-sg-gt="' + gi + '" data-sg-type="' + k + '">' + T[k].label + '<i>' + T[k].n + '</i></button>'; }).join('') + '</div></div>';
        var rows = g.rows.map(function(r, ri){ var f = field(g.t, r.f), key = gi + '.' + ri;
          return '<div class="sg-conj"><button type="button" class="sg-op" data-sg-op="' + gi + '">' + g.op + '</button></div>'
            + '<div class="relative"><button type="button" class="sg-af" data-sg-open-menu="' + key + '"><span class="k">' + f[0] + '</span><span class="v">' + e(vals(f, r.v)) + '</span><span class="x" data-sg-rm="' + key + '">×</span></button>'
            + '<div class="sg-menu' + (open === key ? '' : ' hidden') + '">' + f[2].map(function(o, oi){ return '<label class="sg-opt"><input type="' + (f[1] === 'r' ? 'radio' : 'checkbox') + '" class="accent-brand-600" name="sg-' + key + '-NAME" data-sg-val="' + key + '-' + oi + '"' + (r.v.indexOf(oi) > -1 ? ' checked' : '') + '><span>' + e(o[0]) + '</span>' + (o[1] ? '<i>' + o[1] + '</i>' : '') + '</label>'; }).join('') + '</div></div>';
        }).join('');
        return (gi ? '<div class="sg-gconj"><button type="button" class="sg-op sg-gop" data-sg-gop>' + G.gop + '</button></div>' : '')
          + '<div class="sg-group"><div class="flex items-center mb-2"><span class="text-[11.5px] font-semibold text-slate-500">Group ' + (gi + 1) + '</span><span class="text-[11.5px] text-slate-400 ml-1.5">· match ' + (g.op === 'and' ? 'all' : 'any') + '</span>' + (G.groups.length > 1 ? '<button type="button" class="ml-auto text-[11.5px] text-slate-400 hover:text-slate-700" data-sg-rmg="' + gi + '">Remove</button>' : '') + '</div>'
          + typeRow + rows
          + '<div class="relative mt-1.5"><button type="button" class="sg-addf" data-sg-open-menu="addg' + gi + '">+ Filter</button><div class="sg-menu' + (open === 'addg' + gi ? '' : ' hidden') + '">' + addMenu(g.t, gi) + '</div></div></div>';
      }).join('') + '</div>';
      $$('[data-sg-facets]').forEach(function(box, k){ box.innerHTML = h.replace(/NAME/g, k); });
      var b = $('[data-sg-open] [data-sg-n]'); if (b) b.textContent = nrows();
      var types = G.groups.map(function(g){ return T[g.t].label.toLowerCase(); }).filter(function(x, i, a){ return a.indexOf(x) === i; });
      var m = $('[data-sg-mix]'); if (m) m.textContent = types.length > 1 ? 'Mixes ' + types.join(' and ') + '. The analysis below follows Group 1 in this mockup.' : '';
    }
