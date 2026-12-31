/* First-Time Login: what a member sees after logging in for the first time. Log in, details, health, gym days.
   The answers are kept in sessionStorage 'onb' for this visit only and window.__onb; the page then reloads and both sides start from them:
   { n name, a age, cm, kg, g goal, hc health picks, ht health note, h both as one line for the coach, d weekdays (0 is Sunday) }.
   Trainee on the start screen always opens the ready demo again. */
(function () {
  var box = document.getElementById('onb'), links = document.getElementById('onb-links'), st = sessionStorage;
  var GOALS = ['Lose fat', 'Build muscle', 'Get stronger', 'Get fitter'];
  var HEALTH = ['Knee pain', 'Back pain', 'Shoulder pain', 'High blood pressure', 'Heart condition', 'Diabetes', 'Asthma', 'Recent surgery'];
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var LIM = { a: [12, 90, 'Age from 12 to 90'], cm: [120, 220, 'Height from 120 to 220 cm'], kg: [30, 250, 'Weight from 30 to 250 kg'] };
  var step = 0, edit = false, bad = {}, F;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var clean = function (s) { return String(s || '').replace(/[<>&"`]/g, '').replace(/\s+/g, ' ').trim(); };
  var num = function (s) { return parseFloat(String(s || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/[,٫]/g, '.')); };
  var CK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  function fresh() { var o = window.__onb; return o ? { n: o.n, a: String(o.a), cm: String(o.cm), kg: String(o.kg), g: o.g, hc: o.hc.slice(), ht: o.ht, d: o.d.slice() } : { n: '', a: '', cm: '', kg: '', g: 'Build muscle', hc: [], ht: '', d: [0, 2, 4] }; }
  function fld(k, l, u, mode) { return '<label class="f' + (bad[k] ? ' bad' : '') + '"><span>' + l + '</span><i><input id="onb-' + k + '" data-k="' + k + '" value="' + esc(F[k]) + '" autocomplete="off" enterkeyhint="next" ' + (mode ? 'inputmode="' + mode + '" maxlength="5"' : 'dir="auto" maxlength="40" autocapitalize="words"') + '>' + (u ? '<em>' + u + '</em>' : '') + '</i></label>'; }
  function chips(l, on, a) { return '<div class="ch">' + l.map(function (x, i) { var o = on(x); return '<button type="button" data-a="' + a + '" data-i="' + i + '" aria-pressed="' + o + '">' + x + '</button>'; }).join('') + '</div>'; }
  function page() {
    if (step === 0) return '<div class="body log"><div class="lg">' + document.querySelector('#gate header').innerHTML + '</div><h1>Log In</h1><p>Use the phone number you gave the gym.</p><label class="f"><span>Phone number</span><i><input id="onb-tel" inputmode="tel" autocomplete="off" value="0100 000 0000"></i></label></div>';
    if (step === 1) { var e = Object.keys(bad).map(function (k) { return bad[k]; }).join('. ');
      return '<div class="body"><h1>Your details</h1>' + fld('n', 'Name') + '<div class="g3">' + fld('a', 'Age', '', 'numeric') + fld('cm', 'Height', 'cm', 'decimal') + fld('kg', 'Weight', 'kg', 'decimal') + '</div>' + (e ? '<p class="er" role="alert">' + e + '</p>' : '') + '<div class="gl"><span class="gt">Goal</span>' + chips(GOALS, function (x) { return F.g === x; }, 'goal') + '</div></div>'; }
    if (step === 2) return '<div class="body"><h1>Your health</h1><p>Pick what applies. Your coach sees it with every workout.</p>' + chips(['Nothing to mention'].concat(HEALTH), function (x) { return x === 'Nothing to mention' ? !F.hc.length : F.hc.indexOf(x) > -1; }, 'health') + '<label class="f"><span>Anything else</span><textarea id="onb-ht" data-k="ht" rows="2" dir="auto" maxlength="160" placeholder="Allergy, medicine, old injury">' + esc(F.ht) + '</textarea></label></div>';
    var C = window.__coach, w = C ? C.week() : [];
    return '<div class="body"><h1>Your gym days</h1><p>' + TR1 + ' plans the workouts. You can change the days any time.</p><div class="ds">' + [6, 0, 1, 2, 3, 4, 5].map(function (d) { var o = F.d.indexOf(d) > -1; return '<button type="button" role="checkbox" data-a="day" data-i="' + d + '" aria-checked="' + o + '"><span><b>' + DAY[d] + '</b><small>' + (w[d] ? TR1 + ', ' + C.hrsT(w[d]) : TR1 + ' is off') + '</small></span><i>' + CK + '</i></button>'; }).join('') + '</div></div>';
  }
  function draw(keep) {
    var b = box.querySelector('.body'), y = keep && b ? b.scrollTop : 0, n = F.d.length;
    box.innerHTML = '<div class="in"><div class="top"><button type="button" data-a="back" aria-label="' + (edit ? 'Close' : 'Back') + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (edit ? 'M6 6l12 12M18 6L6 18' : 'M15 6l-6 6 6 6') + '"/></svg></button>' + (step && !edit ? '<div class="pr" role="img" aria-label="Step ' + step + ' of 3">' + [1, 2, 3].map(function (i) { return '<i' + (i <= step ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' : '<div class="pr"></div>') + '<s></s></div>' + page() + '<div class="ft"><button type="button" class="go" data-a="next">' + (edit ? 'Save' : step === 0 ? 'Log In' : step === 3 ? 'Continue With ' + n + (n === 1 ? ' Day' : ' Days') : 'Continue') + '</button></div></div>';
    if (y) box.querySelector('.body').scrollTop = y;
  }
  function check() { bad = {}; F.n = clean(F.n); if (!F.n) bad.n = 'Add your name'; Object.keys(LIM).forEach(function (k) { var v = num(F[k]); if (!(v >= LIM[k][0] && v <= LIM[k][1])) bad[k] = LIM[k][2]; }); return !Object.keys(bad).length; }
  function data() { var t = clean(F.ht); return { n: F.n, a: Math.round(num(F.a)), cm: Math.round(num(F.cm)), kg: Math.round(num(F.kg) * 10) / 10, g: F.g, hc: F.hc, ht: t, h: F.hc.map(function (x, i) { return i ? x.toLowerCase() : x; }).join(', ') + (F.hc.length && t ? '. ' : '') + t, d: F.d }; }
  function close() { box.hidden = true; box.innerHTML = ''; }
  function reload() { st.setItem('side', 'trainee'); if (location.hash) history.replaceState(null, '', location.pathname + location.search); location.reload(); }
  function next() {
    if (step === 1 && !check()) { draw(true); return; }
    if (edit) { Object.assign(window.__onb, data()); st.setItem('onb', JSON.stringify(window.__onb)); MEMBER = window.__onb.n; weighIns(); window.__coach.onb(); close(); if (window.__live) { var L = window.__live; L.setState(L.state.weighDate === 'today' ? {} : { weight: window.__onb.kg }); L.say('Saved.'); } return; }
    if (step < 3) { step++; draw(); return; }
    st.setItem('onb', JSON.stringify(data())); st.removeItem('gymDays'); st.setItem('onbHi', '1'); reload();
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var a = b.dataset.a, i = +b.dataset.i;
    if (a === 'next') return next();
    if (a === 'back') { bad = {}; if (edit || !step) close(); else { step--; draw(); } return; }
    if (a === 'goal') F.g = GOALS[i];
    if (a === 'health') { var h = HEALTH[i - 1], k = F.hc.indexOf(h); if (!i) F.hc = []; else if (k > -1) F.hc.splice(k, 1); else F.hc.push(h); }
    if (a === 'day') { var j = F.d.indexOf(i); if (j < 0) F.d.push(i); else if (F.d.length > 1) F.d.splice(j, 1); }
    draw(true);
  });
  box.addEventListener('input', function (e) { var k = e.target.dataset.k; if (!k) return; F[k] = e.target.value; if (bad[k]) { delete bad[k]; e.target.closest('.f').classList.remove('bad'); var m = box.querySelector('.er'), l = Object.keys(bad); if (m) { if (l.length) m.textContent = l.map(function (x) { return bad[x]; }).join('. '); else m.remove(); } } });
  box.addEventListener('keydown', function (e) { if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return; e.preventDefault(); var l = [].slice.call(box.querySelectorAll('input')), n = l[l.indexOf(e.target) + 1]; if (n) n.focus(); else e.target.blur(); });
  function open(s, ed) { F = fresh(); step = s; edit = !!ed; bad = {}; box.hidden = false; draw(); }
  window.__onbRows = function () { var o = window.__onb; return [{ l: 'Personal details', s: o.a + ' years · ' + o.cm + ' cm · ' + o.kg + ' kg · ' + o.g, tap: function () { open(1, true); } }, { l: 'Health', s: o.h || 'Nothing to mention', tap: function () { open(2, true); } }, { l: 'Settings', s: 'Units, notifications and language', tap: function () { window.__live.say('Settings open here.'); } }]; };
  window.__onbRole = function (r) { // true: the page is reloading into the ready demo
    draws(); if (r !== 'trainee' || !window.__onb || go) { go = 0; return false; }
    st.removeItem('onb'); st.removeItem('gymDays'); reload(); return true; };
  var go = 0;
  function draws() { links.innerHTML = '<button type="button" data-l="new">First-Time Login</button>' + (window.__onb ? '<button type="button" data-l="on">Continue as ' + esc(window.__onb.n.split(' ')[0]) + '</button>' : ''); }
  links.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.l === 'on') { go = 1; window.__role('trainee'); } else open(0); });
  draws();
  if (window.__onb && st.getItem('onbHi')) { st.removeItem('onbHi'); if (window.__live) window.__live.say('Welcome, ' + window.__onb.n.split(' ')[0] + '.'); }
})();
