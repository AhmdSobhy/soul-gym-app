// Laptop layout of the coach side (1024 px and wider). Loaded before coach.js, which hands over its helpers as c.
// Same data and actions as the phone: only the pages below are drawn differently. Phones never use this file.
window.__coachDesk = (c) => {
'use strict';
const { V, MT, A, N, M, ic, icb, act, typ, btn, esc, av, pic, foodPic, row, eye, back, warn, plural, num, hr, day, first, needs, sub, sessOn, nextOf, teach, freeOn, hoursOn, hrsT, diff, changed, plans, ready, CX, doc, cur, SLOT_K, SLOT_N, ingK, mac, MC, allergy, sesRow, clsRow, NOWH, REPS, FLT, F } = c;
const S = () => c.S;
const D = {};
const bar = (p, col) => `<span class="bar" style="--c:${col}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;

// ===== Frame: side menu, page, and the send bar in the member header =====
const NAV = [['home', 'Home', 'house'], ['mem', 'Members', 'users'], ['cal', 'Schedule', 'calendar-days'], ['lib', 'Plans', 'clipboard-list'], ['msg', 'Messages', 'message-circle'], ['prof', 'Profile', 'user']];
function side(v) {
  const on = v === 'inbox' || v === 'chat' ? 'msg' : v === 'member' || v === 'review' || (v === 'res' && S().tab !== 'home' && S().tab !== 'cal') ? 'mem' : v === 'tpl' ? 'lib' : S().tab; const un = S().m.reduce((a, m) => a + m.unread, 0);
  return `<aside class="side"><span class="logo">${c.LOGO}</span><nav>${NAV.map((n) => `<button${n[0] === on ? ' aria-current="page"' : ''} title="${n[1]}"${n[0] === 'msg' ? act('dmsg') : act('tab', n[0])}>${ic(n[2], 20)}<span>${n[1]}</span>${n[0] === 'msg' && un ? `<i class="dotn">${un}</i>` : ''}</button>`).join('')}</nav><button class="me"${act('tab', 'prof')}><span class="av" style="--c:#F2B740;--s:40px${TRAINER_PIC ? ';background:' + TR_BG : ''}">${TR_INI}</span><span class="gr"><b>${TRAINER}</b><small>Fitness Manager</small></span></button></aside>`;
}
const head = (t, s, r) => `<header class="dh"><span class="gr"><h1>${t}</h1>${s ? `<small>${s}</small>` : ''}</span>${r || ''}</header>`;

D.home = () => {
  const l = sessOn(0), dn = l.filter((x) => x.st === 'done').length, all = S().m, onl = all.filter((m) => m.on).length, dp = all.filter((m) => m.diet.on && !m.on);
  const need = []; const ord = ['new', 'rev', 'cyc', 'msg', 'food', 'away', 'end', 'left']; all.forEach((m) => needs(m).forEach((n) => need.push({ m, n }))); need.sort((a, b) => ord.indexOf(a.n.k) - ord.indexOf(b.n.k));
  const items = l.map((x) => ({ h: x.h, t: sesRow(x) })).concat(teach(0).map((k) => ({ h: k.h, t: clsRow(k, 0) }))).sort((a, b) => a.h - b.h);
  return head(NOW0.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), '', btn('', ic('clock', 18) + (hoursOn(0) ? 'Hours ' + hrsT(hoursOn(0)) : 'Off today'), 'hdO', 0) + btn('', ic('user-plus', 18) + 'Add Member', 'sheet', 'addM') + btn('pri', ic('calendar-plus', 18) + 'Book Session', 'bookM', '')) +
  `<div class="tiles"><button class="gold"${act('tab', 'cal')}><span class="cap">Sessions today</span><span><b>${dn}</b> of ${l.length} done</span>${bar(l.length ? dn / l.length * 100 : 0, 'var(--brand)')}</button>
  <button class="card tight"${act('tab', 'mem')}><span class="cap">Members</span><span><b class="g">${all.length - onl}</b> private · <b class="cy">${onl}</b> online</span><small>${all.filter((m) => m.last === 0).length} trained today</small></button>
  <button class="card tight"${act('needsF', 'Diet plan')}><span class="cap">Meals logged</span><span><b class="gn">${Math.round(dp.reduce((a, m) => a + m.meals, 0) / (dp.length || 1))}%</b></span><small>${plural(dp.length, 'member')} on a diet plan</small></button></div>
  <div class="cols"><div class="col">${c.nowCard()}${eye('Today')}<div class="list">${items.map((x) => x.t).join('') || '<p class="none">No sessions today.</p>'}</div></div>
  <div class="col">${eye('Needs you', need.length > 9 ? `<button class="lnk"${act('needs')}>See All ${need.length}</button>` : '')}${need.length ? `<div class="list">${need.slice(0, 9).map((x) => row({ a: x.n.a, pre: av(x.m, 40), t: esc(x.m.n), s: x.n.t, sc: x.n.c })).join('')}</div>` : '<p class="none">Nothing waiting.</p>'}</div></div>`;
};

// Members as a table: every column sorts
const nx = (m) => { const x = nextOf(m); return x ? x.o * 24 + x.h : 1e6; };
const COL = [['n', 'Member', (m) => m.n], ['p', 'Plan', (m) => (m.on ? (45 - m.on.d) / 45 : plans(m) ? m.wk.week / m.wk.weeks : -1)], ['w', 'Weight', (m) => m.w - m.w0], ['f', 'Meals logged', (m) => (m.diet.on ? m.meals : -1)], ['l', 'Sessions left', (m) => (m.on ? 1e3 : m.left)], ['x', 'Next session', nx], ['a', 'Needs you', (m) => -needs(m).length]];
D.mem = () => {
  const s = S(), q = s.q.trim().toLowerCase(), so = s.sort || ['a', 1], f = COL.find((x) => x[0] === so[0])[2];
  const l = s.m.filter((m) => F[s.flt](m) && (!q || (m.n + ' ' + m.goal + ' ' + m.tel).toLowerCase().indexOf(q) > -1)).sort((a, b) => { const x = f(a), y = f(b); return (x < y ? -1 : x > y ? 1 : 0) * so[1] || a.n.localeCompare(b.n); });
  return head('Members', '', c.find('q-mem', 'Search name, goal or phone', s.q, 'q') + btn('pri', ic('user-plus', 18) + 'Add Member', 'sheet', 'addM')) +
  `<div class="chips">${FLT.map((k) => `<button class="chip${s.flt === k ? ' on' : ''}" aria-pressed="${s.flt === k}"${act('flt', k)}>${k} <small>${s.m.filter(F[k]).length}</small></button>`).join('')}</div>
  <div class="list"><table class="tb"><thead><tr>${COL.map((x) => `<th aria-sort="${so[0] === x[0] ? (so[1] > 0 ? 'ascending' : 'descending') : 'none'}"><button${act('sort', x[0])}>${x[1]}${so[0] === x[0] ? ic(so[1] > 0 ? 'arrow-up' : 'arrow-down', 14) : ''}</button></th>`).join('')}</tr></thead><tbody>${l.map((m) => { const d = +(m.w - m.w0).toFixed(1), good = Math.sign(d) === Math.sign(m.wg - m.w0), x = nextOf(m), n = needs(m);
    return `<tr${act('open', m.id, 'ov')}><td><button class="nm"${act('open', m.id, 'ov')}>${av(m, 40)}<span class="gr"><b>${esc(m.n)}</b><small>${esc(m.goal)}${m.on ? ' · <span class="cy">Online</span>' : ''}</small></span></button></td><td>${!m.sent ? '<small>No plan yet</small>' : `<span class="pw">${m.on ? 'Day ' + c.dayN(m) + ' of 45' : 'Week ' + m.wk.week + ' of ' + m.wk.weeks}${bar(m.on ? (45 - m.on.d) / 45 * 100 : m.wk.week / m.wk.weeks * 100, m.on ? '#22D3EE' : 'var(--brand)')}</span>`}</td><td>${m.w} kg ${m.fresh || !d ? '' : `<small style="color:${good ? '#4AD991' : '#FFC94A'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</small>`}</td><td>${m.diet.on && m.sent ? m.meals + '%' : '<small>–</small>'}</td><td>${m.on ? '<small>–</small>' : m.left <= 2 ? `<b class="g">${m.left}</b>` : m.left}</td><td>${x ? day(x.o) + ', ' + hr(x.h) : '<small>–</small>'}</td><td>${n.length ? `<span style="color:${n[0].c}">${n[0].t}</span>${n.length > 1 ? ` <small>+${n.length - 1}</small>` : ''}` : ''}</td></tr>`; }).join('')}</tbody></table>${l.length ? '' : '<p class="none">No members here.</p>'}</div>`;
};

// One member: progress and the member's record side by side, then the two plan boards
D.member = (t) => {
  const m = M(t.id), ch = changed(m) ? diff(m) : null, tabs = [['ov', 'Overview'], ['wk', 'Workout'], ['di', 'Diet']].filter((x) => !m.on || !(x[0] === 'wk' && m.on.k === 'diet') && !(x[0] === 'di' && m.on.k === 'wk')); const on = t.t === 'pr' ? 'ov' : t.t;
  return `<div class="stk0">${back('Members')}<header class="dh">${av(m, 56)}<span class="gr"><h1>${esc(m.n)}</h1><small>${m.on ? 'Online · ' + c.KIND[m.on.k].toLowerCase() : sub(m)}</small></span>${ch ? btn('', ch.length ? 'See ' + plural(ch.length, 'Change') : 'See Changes', 'sheet', 'chg') + (c.justT(m) > -1 ? btn('', 'Just Today', 'justT') : '') + btn('pri', ic('send', 17) + 'Send to ' + esc(first(m)), 'send') : btn('', ic('message-circle', 18) + 'Message' + (m.unread ? `<i class="dotn">${m.unread}</i>` : ''), 'chat', m.id)}</header>
  <div class="seg" role="tablist" style="grid-template-columns:repeat(${tabs.length},130px)">${tabs.map((x) => `<button role="tab" aria-selected="${on === x[0]}"${act('mt', x[0])}>${x[1]}</button>`).join('')}</div></div>
  ${on === 'ov' ? `<div class="cols ovr"><div class="col">${MT.pr(m, t)}</div><div class="col">${MT.ov(m, t)}</div></div>` : on === 'wk' ? board(m) : diet(m)}`;
};

// Workout board: every workout on one screen, numbers typed in place, exercises dragged between days
const MAPN = { 'Rear delts': 'Rear shoulders', Back: 'Upper back' };
const weekly = (w) => { const o = {}; w.days.forEach((d) => d.ex.forEach((e) => { const k = CX[e.x].m; if (k !== 'Warm-up') o[k] = (o[k] || 0) + e.s * Math.max(1, d.wd.length); })); return o; };
const mins = (d) => Math.round(d.ex.reduce((a, e) => a + e.s * (45 + e.rest), 0) / 300) * 5;
function muscles(m) {
  const now = weekly(m.wk), was = m.sent ? weekly(JSON.parse(m.sent).wk) : null; const l = Object.keys(now).sort((a, b) => now[b] - now[a]); const nm = (k) => MAPN[k] || k; const hi = l.filter((k) => now[k] >= 6).map(nm).filter((k) => MUSCLE[k]), lo = l.filter((k) => now[k] < 6).map(nm).filter((k) => MUSCLE[k]);
  const o = bodyMap(hi.length ? hi : ['none'], lo.length ? lo : ['none']); const fig = (k, box, a) => `<svg viewBox="${box}" role="img" aria-label="${a}"><path d="${o[k + 0]}" fill="#3A3224"/><path d="${o[k + 2]}" fill="#A8483C"/><path d="${o[k + 1]}" fill="#FF4A3A"/></svg>`;
  return `<section class="card mus"><b>Sets a week</b><div class="figs">${fig('f', FIG[0], 'Front of the body')}${fig('b', FIG[1], 'Back of the body')}</div><div class="key"><span><i style="background:#FF4A3A"></i>6 or more</span><span><i style="background:#A8483C"></i>Under 6</span></div><div class="ml">${l.map((k) => `<div><span>${k}</span>${was && (was[k] || 0) !== now[k] ? `<small>was ${was[k] || 0}</small>` : ''}<b>${now[k]}</b></div>`).join('')}</div></section>`;
}
const nin = (v, l, f, ph, ...a) => `<label><input inputmode="decimal" class="nin" aria-label="${esc(l)}" value="${v}" placeholder="${ph}"${typ(f, ...a)}><small>`;
function exCard(m, e, i, k, up) {
  const x = CX[e.x], n = x.n;
  return `<div class="exc" data-drop='{"d":${i},"k":${k}}'><div class="ext" draggable="true" role="button" tabindex="0" data-drag='{"t":"ex","u":${e.u}}'${act('sheet', 'ex', e.u)}>${pic(x, 44)}<span class="gr"><b>${n}</b>${e.note ? `<small class="cut" dir="auto">${esc(e.note)}</small>` : ''}</span>${up ? ic('trending-up', 18, '#4AD991') : ''}</div>
  <div class="exi">${nin(e.s, 'Sets, ' + n, 'exV', '', e.u, 's')}sets</small></label><label class="sel"><select aria-label="Reps, ${esc(n)}"${typ('exV', e.u, 'r')}>${REPS.map((r) => `<option${r === e.r ? ' selected' : ''}>${r}</option>`).join('')}</select><small>reps</small></label>${nin(e.kg || '', 'Weight, ' + n, 'exV', 'Body', e.u, 'kg')}kg</small></label></div></div>`;
}
function board(m) {
  const w = m.wk, isT = !m.id.indexOf('w'); if (!w.days.length) return `<div class="mid">${MT.wk(m, cur())}</div>`;
  return `<div class="a-wo ed"><div class="tools">${isT || m.on || !m.sent ? '' : `<button class="pill"${act('sheet', 'today')}>${ic('dumbbell', 16)}Today: ${esc(c.nowDay(m).n)}${c.tdw(m) ? ', just today' : ''}</button>`}${m.on ? c.cycP(m) : `<button class="pill"${act('sheet', 'weeks', 'wk')}>${ic('calendar-days', 16)}${isT ? w.weeks + ' weeks' : 'Week ' + w.week + ' of ' + w.weeks}</button>`}<button class="pill"${act('dayAdd')}>${ic('plus', 16)}Add Workout</button><button class="pill"${act('sheet', isT ? 'moreT' : 'moreW')}>${ic('ellipsis', 18)}More</button>${isT ? '' : c.alertsOf(m)}</div>
  <div class="brd"><div class="days2">${w.days.map((d, i) => { const up = isT ? [] : ready(m, d);
    return `<section class="card dayc" data-drop='{"d":${i},"k":${d.ex.length}}'><div class="dhd"><input class="ttl" aria-label="Workout name" value="${esc(d.n)}"${typ('dayN', i)}><button class="rnd s" aria-label="Copy or remove ${esc(d.n)}"${act('onDay', i, 'sheet', 'dayEd')}>${ic('ellipsis', 18)}</button></div><small>${plural(d.ex.length, 'exercise')}${d.ex.length ? ' · about ' + mins(d) + ' min' : ''}</small>
    ${isT ? '' : `<div class="wd7">${[0, 1, 2, 3, 4, 5, 6].map((k) => { const o = w.days.findIndex((z) => z.wd.indexOf(k) > -1); return `<button class="${o === i ? 'on' : o > -1 ? 'oth' : ''}" aria-pressed="${o === i}" aria-label="${esc(d.n)} on ${WD3[k]}"${act('onDay', i, 'wd', k)}>${WD3[k].slice(0, 2)}</button>`; }).join('')}</div>`}
    ${up.length ? `<button class="rai"${act('onDay', i, 'raise')}>${ic('trending-up', 18)}<span class="gr">${up.length} ready for more weight</span><b>Raise</b></button>` : ''}
    ${d.ex.map((e, k) => exCard(m, e, i, k, up.indexOf(e) > -1)).join('')}${btn('txt', ic('plus', 18) + 'Add Exercise', 'onDay', i, 'sheet', 'lib', 0)}</section>`; }).join('')}</div>${muscles(m)}</div></div>`;
}

// Diet board: all menus next to each other
function diet(m) {
  const G = m.diet, isT = !m.id.indexOf('d'); if (!G.on) return `<div class="mid">${MT.di(m, cur())}</div>`; const bad = (k) => m.avoid && m.avoid.indexOf(k) > -1; const pr = G.menus.length ? mac(SLOT_K.reduce((a, s) => a.concat(G.menus[0][s] ? G.menus[0][s].ings : []), []))[0] : 0;
  return `<div class="a-diet ed"><div class="tools"><div class="kcl"><span class="mu">Daily calories</span><button aria-label="50 kcal less"${act('kcal', -50)}>${ic('minus', 18)}</button><b>${num(G.target)}</b><button aria-label="50 kcal more"${act('kcal', 50)}>${ic('plus', 18)}</button></div>${isT ? '' : `<span class="mu">${(pr / m.w).toFixed(1)} g protein per kg</span>`}<span class="gr"></span>${m.on ? c.cycP(m) : `<button class="pill"${act('sheet', 'weeks', 'diet')}>${ic('calendar-days', 16)}${isT ? G.weeks + ' weeks' : 'Week ' + G.week + ' of ' + G.weeks}</button>`}${G.menus.length < 5 ? `<button class="pill"${act('mnAdd')}>${ic('plus', 16)}Add Menu</button>` : ''}<button class="pill"${act('sheet', isT ? 'moreT' : 'moreD')}>${ic('ellipsis', 18)}More</button>${!isT && m.avoid.length ? warn('Allergy: ' + allergy(m)) : ''}</div>
  <div class="days2 mns">${G.menus.map((mn, q) => { const all = SLOT_K.reduce((a, s) => a.concat(mn[s] ? mn[s].ings : []), []), k = ingK(all), mc = mac(all), off = k - G.target;
    return `<section class="card dayc"><div class="dhd"><b class="ttl">Menu ${'ABCDE'[q]}</b>${Math.abs(off) > 40 ? btn('sm', 'Match', 'onMenu', q, 'match') : ''}${G.menus.length > 1 ? `<button class="rnd s" aria-label="Remove Menu ${'ABCDE'[q]}"${act('onMenu', q, 'mnDel')}>${ic('trash-2', 16)}</button>` : ''}</div><div class="mcl"><span><b>${num(k)}</b> kcal${Math.abs(off) > 40 ? `<small style="color:#FFC94A"> ${num(Math.abs(off))} ${off > 0 ? 'over' : 'under'}</small>` : ''}</span>${MC.map((x, i) => `<span><i style="background:${x[1]}"></i>${x[0]} <b>${mc[i]} g</b></span>`).join('')}</div>
    ${SLOT_K.map((s) => { const x = mn[s]; if (!x) return ''; return `<div class="mel"><button class="mlh"${act('onMenu', q, 'sheet', 'dish', s)}><span class="gr"><span class="cap ac">${SLOT_N[s]}</span><b>${esc(x.n)}</b></span><small>${num(ingK(x.ings))} kcal</small>${ic('pencil', 14, 'var(--mu)')}</button>
      ${x.ings.map((g, j) => { const nm = I[g[0]][0]; return `<div class="fd${bad(g[0]) ? ' bad' : ''}"><button class="gr"${act('onMenu', q, 'sheet', 'alt', s, j)} title="Alternatives">${foodPic(g[0], 30)}<span>${nm}</span></button><span class="q"><button aria-label="Less ${nm}, Menu ${'ABCDE'[q]}"${act('onMenu', q, 'ing', s, j, -1)}>${ic('minus', 14)}</button><b>${fmtQty(g[0], g[1])}</b><button aria-label="More ${nm}, Menu ${'ABCDE'[q]}"${act('onMenu', q, 'ing', s, j, 1)}>${ic('plus', 14)}</button></span></div>`; }).join('')}<button class="adf"${act('onMenu', q, 'sheet', 'food', s, -1)}>${ic('plus', 15)}Add Food</button></div>`; }).join('')}
    ${SLOT_K.some((s) => !mn[s]) ? `<div class="chips">${SLOT_K.filter((s) => !mn[s]).map((s) => `<button class="chip"${act('onMenu', q, 'sheet', 'dish', s)}>+ ${SLOT_N[s]}</button>`).join('')}</div>` : ''}</section>`; }).join('')}</div></div>`;
}

// Schedule: seven days at once. Click a free hour to book, drag a session to move it.
// sessions at the same time stand side by side: x the session, k its place, n how many share the time
const lanes = (l) => { const out = []; let g = [], end = -1; const put = () => { const n = Math.max(0, ...g.map((q) => q.k)) + 1; g.forEach((q) => { q.n = n; }); out.push(...g); g = []; };
  l.forEach((x) => { if (x.h >= end) put(); let k = 0; while (g.some((q) => q.k === k && q.x.h + 1 > x.h)) k++; g.push({ x, k }); end = Math.max(end, x.h + 1); }); put(); return out; };
D.cal = () => {
  const w0 = S().wo || 0, ds = [0, 1, 2, 3, 4, 5, 6].map((i) => i + w0), av7 = ds.map(hoursOn).filter(Boolean); const L = ds.map((o) => sessOn(o)); const hs = L.reduce((a, l) => a.concat(l.map((x) => x.h)), []); const lo = Math.floor(Math.min(...av7.map((a) => a[0]), ...hs, 21)), hi = Math.ceil(Math.max(...av7.map((a) => a[1]), ...hs.map((h) => h + 1), 10)), H = 46;
  const n = L.reduce((a, l) => a + l.length, 0);
  return head('Schedule', fDM(dAdd(NOW0, ds[0])) + ' – ' + fDM(dAdd(NOW0, ds[6])) + ' · ' + plural(n, 'session'), `<div class="wkn"><button class="rnd" aria-label="This week"${w0 ? act('wkO', 0) : ' disabled'}>${ic('chevron-left', 20)}</button><button class="rnd" aria-label="Next week"${w0 ? ' disabled' : act('wkO', 7)}>${ic('chevron-right', 20)}</button></div>` + btn('pri', ic('calendar-plus', 18) + 'Book Session', 'bookM', '')) +
  `<div class="list wkg" style="--h:${H}px;--n:${hi - lo}"><div class="hrsx"><span></span>${Array.from({ length: hi - lo }, (_, i) => `<small>${hr(lo + i).replace(':00', '')}</small>`).join('')}</div>${ds.map((o, i) => { const d = dAdd(NOW0, o), fr = freeOn(o), off = !hoursOn(o);
    return `<div class="wkd${o === 0 ? ' td' : ''}"><button class="wkh" aria-label="Hours on ${day(o)}"${act('hdO', o)}><small>${o === 0 ? 'Today' : WD3[d.getDay()]}</small><b>${d.getDate()}</b><em>${off ? 'Off' : hrsT(hoursOn(o))}</em></button><div class="wkb">${Array.from({ length: (hi - lo) * 2 }, (_, j) => { const h = lo + j / 2, ok = fr.indexOf(h) > -1; return ok ? `<button class="slot" aria-label="Book ${day(o)}, ${hr(h)}"${act('bookH', o, h)} data-drop='{"o":${o},"h":${h}}'>${ic('plus', 16)}</button>` : '<span class="slot no"></span>'; }).join('')}${off && !L[i].length ? '<span class="offd">Day off</span>' : ''}
    ${lanes(L[i]).map(({ x, k, n }) => { const m = M(x.m), open = fr.some((h) => Math.abs(h - x.h) < 1) ? 24 : 4; return `<button class="ev ${m.on ? 'on' : ''} ${x.st}${n > 1 ? ' nar' : ''}" title="${esc(m.n)}, ${hr(x.h)}" style="top:${(x.h - lo) * H + 2}px;height:${H - 4}px;left:calc(4px + (100% - ${open + 4}px) * ${k} / ${n});right:auto;width:calc((100% - ${open + 4}px) / ${n} - ${n > 1 ? 2 : 0}px)"${c.openS(x)}${x.st === 'next' ? ` draggable="true" data-drag="${esc(JSON.stringify({ t: 'ses', x }))}"` : ''}><b>${esc(n > 1 ? first(m) : m.n)}</b><small>${n > 1 && x.st !== 'noshow' && x.st !== 'wait' ? hr(x.h).replace(/:00| [AP]M/g, '') : x.st === 'noshow' ? 'Didn’t come' : x.st === 'wait' ? 'New time needed' : x.st === 'done' ? (m.on ? 'Done' : c.resT(x)) : m.on ? 'Plan meeting' : plans(m) ? hr(x.h) : 'First session'}</small></button>`; }).join('')}
    ${teach(o).map((k) => `<button class="ev cl" style="top:${(k.h - lo) * H + 2}px;height:${Math.max(38, k.min / 60 * H - 4)}px"${act('cls', k, o)}><b>${k.n} class</b><small>${k.in} of ${k.all} booked</small></button>`).join('')}
    ${o === 0 && NOWH >= lo ? `<i class="nowl" style="top:${(NOWH - lo) * H}px"></i>` : ''}</div></div>`; }).join('')}</div>`;
};

D.lib = () => head('Plans', '') + eye('Workout', btn('sm', ic('plus', 16) + 'New Workout Plan', 'newP', 'wk')) + `<div class="tpls">${c.tplCards('wk')}</div>` + eye('Diet', btn('sm', ic('plus', 16) + 'New Diet Plan', 'newP', 'diet')) + `<div class="tpls">${c.tplCards('diet')}</div>`;
D.tpl = (t) => { const d = doc(), wk = t.k === 'wk'; return `<div class="stk0">${back('Plans')}<header class="dh"><span class="gr"><h1>${esc(d.n)}</h1><small>${esc(d.s)}</small></span>${btn('', ic('pencil', 16) + 'Rename', 'sheet', 'tname')}${btn('pri ' + (wk ? 'a-wo' : 'a-diet'), 'Give to Members', 'sheet', 'give')}</header></div>${wk ? board(d) : diet(d)}`; };

// Messages: the list, the conversation and who it is, side by side
D.inbox = D.chat = (t) => {
  const s = S(), has = s.m.filter((m) => m.msgs.length || (t.v === 'chat' && m.id === t.id)); const ord = (m) => { const i = (s.mo || []).indexOf(m.id); return i < 0 ? -1 : i; }; has.sort((a, b) => ord(a) - ord(b)); const m = t.v === 'chat' ? M(t.id) : null, nx = m && nextOf(m);
  return `<div class="msg3"><div class="col lst">${head('Messages', '', `<button class="rnd gd" aria-label="New message"${act('sheet', 'cast')}>${ic('pencil', 18)}</button>`)}<div class="list">${has.map((x) => { const l = x.msgs[x.msgs.length - 1]; return row({ a: act('dchat', x.id) + (m === x ? ' aria-current="true"' : ''), pre: av(x, 40), t: esc(x.n), s: l ? `<span dir="auto" class="cut">${l.me ? 'You: ' : ''}${esc(l.t)}</span>` : 'New conversation', r: x.unread ? `<i class="dotn">${x.unread}</i>` : '', end: ' ' }); }).join('')}</div></div>
  <section class="card cnv">${m ? V.chat({ id: m.id }) : '<p class="none">Pick a conversation.</p>'}</section>
  ${m ? `<div class="col inf">${eye(esc(first(m)))}${c.alertsOf(m)}<div class="list">${row({ a: act('open', m.id, 'ov'), pre: icb('user', '#60A5FA'), t: 'Open member', s: sub(m) })}${m.on && m.on.k === 'diet' ? '' : row({ a: act('open', m.id, 'wk'), pre: icb('dumbbell', '#F0392B'), t: 'Workout plan', s: plans(m) ? plural(m.wk.days.length, 'workout') : 'No plan yet' })}${m.on && m.on.k === 'wk' ? '' : row({ a: act('open', m.id, 'di'), pre: icb('utensils', '#2EC27E'), t: 'Diet plan', s: m.diet.on ? num(m.diet.target) + ' kcal' : 'Not on a diet plan' })}${m.on ? '' : row({ a: act('bookM', m.id), pre: icb('calendar-plus', '#F2B740'), t: 'Book Session', s: nx ? 'Next ' + day(nx.o) + ', ' + hr(nx.h) : 'None booked' })}</div></div>` : ''}</div>`;
};
D.review = (t) => `<div class="mid w">${V.review(t)}</div>`;
D.res = (t) => `<div class="mid w">${V.res(t)}</div>`;
D.prof = () => `<div class="prf">${V.prof()}</div>`;

// ===== Actions only the laptop has =====
Object.assign(A, {
  onDay: (i, f, ...a) => { cur().d = i; A[f](...a); }, onMenu: (q, f, ...a) => { cur().mn = q; A[f](...a); },
  sort: (k) => { const s = S(), o = s.sort || ['a', 1]; s.sort = [k, o[0] === k ? -o[1] : 1]; }, wkO: (o) => { S().wo = o; }, newP: (k) => { S().pt = k; A.newT(); },
  dmsg: () => { const s = S(), l = s.m.filter((m) => m.msgs.length).sort((a, b) => b.unread - a.unread); s.mo = l.map((m) => m.id); s.st = []; s.sheet = null; if (l.length) A.chat(l[0].id); else A.inbox(); },
  dchat: (id) => { S().st = []; A.chat(id); },
  drop: (g, to) => {
    if (g.t === 'ex' && to.k != null) { const w = doc().wk; let e, from; w.days.forEach((d, i) => { const k = d.ex.findIndex((z) => z.u === g.u); if (k > -1) { e = d.ex[k]; from = [i, k]; } }); if (!e) return; w.days[from[0]].ex.splice(from[1], 1); w.days[to.d].ex.splice(from[0] === to.d && from[1] < to.k && to.k >= w.days[to.d].ex.length + 1 ? to.k - 1 : to.k, 0, e); }
    if (g.t === 'ses' && to.o != null) { S().bk = { m: g.x.m, o: to.o, h: to.h, mv: g.x }; A.bkS(); }
  }
});
N.exV = (v, u, f) => { const e = c.exBy(u); if (f === 'r') { e.r = v; return; } const n = parseFloat(String(v).replace(',', '.')); if (f === 'kg') e.kg = v.trim() === '' ? 0 : n >= 0 && n <= 500 ? n : e.kg; else if (n >= 1 && n <= 10) e.s = Math.round(n); };

const root = c.root; let drag = null, over = null; const mark = (e) => { if (over !== e) { if (over) over.classList.remove('dov'); over = e; if (e) e.classList.add('dov'); } };
const zone = (ev) => { const z = drag && ev.target.closest && ev.target.closest('[data-drop]'); if (!z) return null; const d = JSON.parse(z.dataset.drop); return (drag.t === 'ex') === (d.k != null) ? z : null; };
root.addEventListener('dragstart', (ev) => { const e = ev.target.closest && ev.target.closest('[data-drag]'); if (!e) return; drag = JSON.parse(e.dataset.drag); ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', ''); root.classList.add('dgg'); });
root.addEventListener('dragover', (ev) => { const z = zone(ev); mark(z); if (z) ev.preventDefault(); });
root.addEventListener('drop', (ev) => { const z = zone(ev); if (!z) return; ev.preventDefault(); const g = drag, to = JSON.parse(z.dataset.drop); mark(null); drag = null; A.drop(g, to); c.render(); });
root.addEventListener('dragend', () => { mark(null); drag = null; root.classList.remove('dgg'); });
root.addEventListener('focusin', (ev) => { if (ev.target.classList.contains('nin')) ev.target.select(); });
root.addEventListener('focusout', (ev) => { const e = ev.target; if (e.classList.contains('nin')) e.value = e.getAttribute('value'); });
root.addEventListener('keydown', (ev) => { const e = ev.target; if (e.getAttribute('role') === 'button' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); e.click(); }
  if (e.dataset.drag && e.classList.contains('ext') && (ev.key === 'ArrowUp' || ev.key === 'ArrowDown')) { ev.preventDefault(); const u = JSON.parse(e.dataset.drag).u, w = doc().wk; const d = w.days.find((x) => x.ex.some((z) => z.u === u)), k = d.ex.findIndex((z) => z.u === u), to = k + (ev.key === 'ArrowUp' ? -1 : 1); if (to < 0 || to >= d.ex.length) return; d.ex.splice(to, 0, d.ex.splice(k, 1)[0]); c.render(); const n = root.querySelector(`.ext[data-drag='{"t":"ex","u":${u}}']`); if (n) n.focus(); }
  if (ev.key === 'Enter' && e.classList.contains('nin')) { const l = Array.from(root.querySelectorAll('.nin')), n = l[l.indexOf(e) + 1]; if (n) n.focus(); } });

const FIG = ['30 50 660 1330', '754 50 660 1330'];
const mq = window.matchMedia('(min-width:1024px)'); mq.addEventListener('change', () => c.render());
return { wide: () => mq.matches, html: (v, t, k, tail) => `<div class="dk co wide">${side(v)}<main data-k="${k}" class="pg mainscroll2${(v === 'chat' || v === 'inbox' ? ' fix' : ' mainscroll')}">${(D[v] || V[v])(t)}</main>${tail}</div>` };
};
