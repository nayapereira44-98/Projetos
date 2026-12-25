/* Comprando na Planta — telas. A lógica e as perguntas ficam em core.js. */
(function () {
  'use strict';

  const C = window.CC;
  const app = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const KEY = { prog: 'cp1:progress', sent: 'cp1:sent', res: 'cp1:result', theme: 'cp1:theme', plan: 'cp1:plan:' };
  const STEPS = buildSteps();
  let state = null;          // progresso de quem está respondendo
  let justFinished = false;  // a pessoa B acabou de terminar
  let current = null;        // dados do link aberto (convite ou resultado)

  /* ---------- utilidades ---------- */
  const store = {
    get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem espaço ou modo privado */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignora */ } }
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function fill(text, partner) { return esc(text).split('{p}').join('<strong>' + esc(partner) + '</strong>'); }
  function plain(text) { return esc(text).split('{p}').join('o outro'); }

  function buildSteps() {
    const out = [];
    C.SECTIONS.forEach((sec, si) => {
      out.push({ kind: 'intro', si });
      C.Q.forEach((q, qi) => { if (q.s === sec.id) out.push({ kind: 'q', qi, si }); });
    });
    return out;
  }

  function baseUrl() { return location.href.split('#')[0]; }
  function linkFor(kind, payload) { return baseUrl() + '#' + kind + '=' + payload; }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) { /* ignora */ }
      ta.remove();
    }
    toast('Link copiado. Agora é só colar na conversa.');
  }

  async function shareLink(url, text) {
    if (navigator.share) {
      try { await navigator.share({ title: 'Comprando na Planta', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    copyText(url);
  }

  function waHref(text, url) { return 'https://wa.me/?text=' + encodeURIComponent(text + '\n' + url); }

  function show(html, focusSel) {
    app.innerHTML = html + footer();
    window.scrollTo(0, 0);
    const f = app.querySelector(focusSel || 'h1, h2');
    if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
  }

  function footer() {
    const t = store.get(KEY.theme) || 'auto';
    const label = { auto: 'automático', light: 'claro', dark: 'escuro' }[t];
    return '<p class="foot">Suas respostas não vão para nenhum servidor.<br>'
      + '<button type="button" data-act="theme">Tema: ' + label + '</button></p>';
  }

  function applyTheme() {
    const t = store.get(KEY.theme);
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
  }

  /* ---------- rotas ---------- */
  function parseHash() {
    const m = location.hash.slice(1).match(/^(c|r)=([A-Za-z0-9_-]+)$/);
    if (!m) return location.hash.length > 1 ? { kind: 'bad' } : null;
    const data = C.decode(m[2]);
    if (!data || (m[1] === 'r' && !data.rb)) return { kind: 'bad' };
    return { kind: m[1], payload: m[2], data };
  }

  function route() {
    const h = parseHash();
    if (h && h.kind === 'bad') return renderBadLink();
    if (h && h.kind === 'r') {
      store.set(KEY.res, { link: linkFor('r', h.payload), a: h.data.a, b: h.data.b });
      current = h;
      return renderResult(h.data, h.payload);
    }
    if (h && h.kind === 'c') {
      current = h;
      const prog = store.get(KEY.prog);
      if (prog && prog.role === 'B' && prog.invite === h.payload) { state = prog; return renderStep(); }
      const sent = store.get(KEY.sent);
      if (sent && sent.payload === h.payload) return renderSent();
      return renderInvite(h.data);
    }
    renderHome();
  }

  /* ---------- início ---------- */
  function renderHome() {
    const prog = store.get(KEY.prog);
    const sent = store.get(KEY.sent);
    const res = store.get(KEY.res);
    let resume = '';
    if (prog && prog.ans) {
      const done = prog.ans.filter(Boolean).length;
      resume = '<section class="card" aria-labelledby="h-resume"><h2 id="h-resume">Continuar de onde parou</h2>'
        + '<p>Você respondeu ' + done + ' de ' + C.N + ' perguntas.</p>'
        + '<div class="row"><button class="btn pri" data-act="resume">Continuar o teste</button>'
        + '<button class="btn" data-act="restart">Começar do zero</button></div></section>';
    }
    let sentCard = '';
    if (sent) {
      sentCard = '<section class="card soft"><h2>Você já respondeu</h2><p>Falta ' + esc(sent.b) + ' responder.</p>'
        + '<button class="btn full" data-act="sent">Enviar o link para ' + esc(sent.b) + ' de novo</button></section>';
    }
    const resCard = res ? '<p class="center"><a class="btn ghost" href="' + esc(res.link) + '">Ver o resultado de ' + esc(res.a) + ' e ' + esc(res.b) + '</a></p>' : '';

    show(
      '<header class="hero"><div class="emoji" aria-hidden="true">🏡</div><p class="pill">Para casais que querem ficar juntos</p><h1>Comprando na Planta</h1>'
      + '<p class="muted">Ninguém compra ninguém. Mas uma vida a dois, como um imóvel de alto valor, passa por etapas que quase ninguém vê. Cada um responde sozinho, e no fim vocês recebem a planta da obra de vocês.</p></header>'
      + resume + sentCard + resCard
      + '<section class="card soft" aria-labelledby="h-what"><h2 id="h-what">As etapas da obra</h2><ol class="obra">'
      + C.SECTIONS.map((s, i) => '<li><span class="n" aria-hidden="true">' + (i + 1) + '</span><span><small>' + esc(s.obra) + '</small><b>' + esc(s.title) + '</b></span></li>').join('')
      + '<li class="doc"><span class="n" aria-hidden="true">★</span><span><small>Memorial descritivo</small><b>O retrato do casal e o que construir nos próximos 15 dias</b></span></li>'
      + '</ol><p class="small muted" style="margin-top:12px">Cerca de 20 minutos, ' + C.N + ' perguntas.</p><p class="small muted" style="margin-top:12px">É um teste de autoconhecimento. Não substitui aconselhamento pastoral nem terapia de casal. Se existe violência, ameaça ou medo na relação, procure ajuda: Ligue 180 (Central de Atendimento à Mulher) ou 190.</p></section>'
      + '<section class="card" aria-labelledby="h-start"><h2 id="h-start">Vamos começar?</h2>'
      + '<form id="startForm" novalidate>'
      + '<div class="field"><label for="nameA">Seu nome</label><input type="text" id="nameA" autocomplete="given-name" maxlength="30" required></div>'
      + '<div class="field"><label for="nameB">Nome do seu par</label><input type="text" id="nameB" maxlength="30" required></div>'
      + '<p id="startErr" class="error" role="alert" hidden></p>'
      + '<button class="btn pri full" type="submit">Começar o teste</button></form></section>'
      + '<section class="card" aria-labelledby="h-how"><h2 id="h-how">Como funciona</h2><ol class="steps">'
      + '<li><span>Você responde no seu celular, com calma. Dá para parar e continuar depois.</span></li>'
      + '<li><span>No fim, você recebe um link para mandar ao seu par, pelo WhatsApp ou como preferir.</span></li>'
      + '<li><span>Seu par responde no celular dele(a), sem ver as suas respostas.</span></li>'
      + '<li><span>Quando terminar, aparece o resultado do casal: pontos fortes, conversas para ter e reflexões de fé.</span></li>'
      + '</ol></section>'
      + privacyCard()
    );
    const form = document.getElementById('startForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const a = C.cleanName(form.nameA.value);
      const b = C.cleanName(form.nameB.value);
      const err = document.getElementById('startErr');
      if (!a || !b) {
        err.textContent = !a ? 'Escreva o seu nome para começar.' : 'Escreva o nome do seu par para começar.';
        err.hidden = false;
        (!a ? form.nameA : form.nameB).focus();
        return;
      }
      state = { role: 'A', a, b, ans: new Array(C.N).fill(0), step: 0 };
      save();
      renderStep();
    });
  }

  function privacyCard() {
    return '<section class="card soft lock" aria-label="Privacidade"><span aria-hidden="true">🔒</span><div>'
      + '<h3>Suas respostas ficam só no link</h3>'
      + '<p class="small">Nada é enviado para servidor nenhum. Enquanto você responde, o progresso fica salvo só neste celular. '
      + 'No fim, as respostas vão codificadas dentro do link que você manda. Quem tiver o link consegue abrir, então envie só para o seu par.</p></div></section>';
  }

  /* ---------- convite (pessoa B) ---------- */
  function renderInvite(data) {
    show(
      '<header class="hero"><div class="emoji" aria-hidden="true">💌</div>'
      + '<h1>' + esc(data.a) + ' te convidou</h1>'
      + '<p class="muted">Para o Comprando na Planta, um teste para o casal se conhecer melhor. São ' + C.N + ' perguntas, cerca de 20 minutos.</p></header>'
      + '<section class="card"><p>' + esc(data.a) + ' já respondeu. Você não vai ver as respostas de ' + esc(data.a) + ' antes de terminar as suas.</p>'
      + '<p>No fim, aparece o resultado do casal, com pontos fortes, conversas para ter e reflexões de fé. Responda com sinceridade: não existe resposta certa.</p>'
      + '<form id="inviteForm" novalidate><div class="field"><label for="nameMe">Seu nome</label>'
      + '<input type="text" id="nameMe" maxlength="30" value="' + esc(data.b) + '" required></div>'
      + '<p id="invErr" class="error" role="alert" hidden></p>'
      + '<button class="btn pri full" type="submit">Começar o teste</button></form></section>'
      + privacyCard()
    );
    const form = document.getElementById('inviteForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const b = C.cleanName(form.nameMe.value);
      if (!b) {
        const err = document.getElementById('invErr');
        err.textContent = 'Escreva o seu nome para começar.';
        err.hidden = false;
        form.nameMe.focus();
        return;
      }
      state = { role: 'B', a: data.a, b, ra: data.ra, invite: current.payload, ans: new Array(C.N).fill(0), step: 0 };
      save();
      renderStep();
    });
  }

  /* ---------- perguntas ---------- */
  function save() { if (state) store.set(KEY.prog, state); }
  function partner() { return state.role === 'A' ? state.b : state.a; }

  function renderStep() {
    if (!state.ans || state.ans.length !== C.N) { store.del(KEY.prog); return renderHome(); }
    state.step = Math.max(0, Math.min(state.step || 0, STEPS.length - 1));
    const st = STEPS[state.step];
    if (st.kind === 'intro') renderIntro(st); else renderQuestion(st);
  }

  function topBar(si) {
    return '<div class="qtop"><button class="back" data-act="back" aria-label="Voltar para a anterior">‹ Voltar</button>'
      + '<span class="sec">Etapa ' + (si + 1) + ' de ' + C.SECTIONS.length + ' · ' + esc(C.SECTIONS[si].obra) + '</span></div>';
  }

  function obraBar(si) {
    return '<div class="obrabar" aria-hidden="true">' + C.SECTIONS.map((s, i) => '<i class="' + (i < si ? 'ok' : i === si ? 'now' : '') + '"></i>').join('') + '</div>';
  }

  function renderIntro(st) {
    const sec = C.SECTIONS[st.si];
    const count = C.Q.filter((q) => q.s === sec.id).length;
    show(
      topBar(st.si)
      + '<section class="secintro"><div class="big" aria-hidden="true">' + sec.icon + '</div>'
      + '<span class="pill">Etapa ' + (st.si + 1) + ' de ' + C.SECTIONS.length + ' · ' + esc(sec.obra) + '</span>'
      + obraBar(st.si)
      + '<h2>' + esc(sec.title) + '</h2><p>' + fill(sec.intro, partner()) + '</p>'
      + '<p class="muted small">' + count + ' perguntas · uns ' + sec.minutes + ' minutos</p>'
      + '<button class="btn pri full" data-act="next">' + (st.si === 0 ? 'Começar' : 'Continuar') + '</button></section>'
    );
  }

  function renderQuestion(st) {
    const q = C.Q[st.qi];
    const n = st.qi + 1;
    const pct = Math.round((st.qi / C.N) * 100);
    const cur = state.ans[st.qi];
    let opts;
    if (q.type === 'choice') {
      opts = '<div class="opts" role="group" aria-labelledby="qtext">'
        + choiceBtn(1, 'A', q.a, cur) + '<p class="or" aria-hidden="true">ou</p>' + choiceBtn(2, 'B', q.b, cur) + '</div>';
    } else {
      opts = '<div class="opts" role="group" aria-labelledby="qtext">'
        + C.LIKERT.map((label, i) => '<button type="button" class="opt" data-act="answer" data-v="' + (i + 1) + '" aria-pressed="' + (cur === i + 1) + '">'
          + '<span class="dot" aria-hidden="true"></span><span>' + label + '</span></button>').join('')
        + '</div>';
    }
    const title = q.type === 'choice' ? 'O que faz você se sentir mais amado(a)?' : fill(q.t, partner());
    show(
      topBar(st.si)
      + '<div class="bar" role="progressbar" aria-label="Progresso do teste" aria-valuemin="0" aria-valuemax="' + C.N + '" aria-valuenow="' + st.qi + '"><i style="width:' + pct + '%"></i></div>'
      + '<p class="count">Pergunta ' + n + ' de ' + C.N + '</p>'
      + '<h2 class="qtext" id="qtext">' + title + '</h2>'
      + opts
      + '<p class="hint">' + (cur ? 'Toque em outra opção para mudar, ou siga em frente.' : 'Seu progresso fica salvo neste celular.') + '</p>'
      + (cur ? '<button class="btn full" data-act="next" style="margin-top:8px">Próxima</button>' : ''),
      '#qtext'
    );
  }

  function choiceBtn(v, tag, text, cur) {
    return '<button type="button" class="opt choice" data-act="answer" data-v="' + v + '" aria-pressed="' + (cur === v) + '">'
      + '<span class="tag" aria-hidden="true">' + tag + '</span><span>' + fill(text, partner()) + '</span></button>';
  }

  function answer(btn) {
    const st = STEPS[state.step];
    if (!st || st.kind !== 'q' || answer.busy) return;
    state.ans[st.qi] = Number(btn.dataset.v);
    save();
    app.querySelectorAll('.opt').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    answer.busy = true;
    setTimeout(() => { answer.busy = false; next(); }, 220);
  }

  function next() {
    if (state.step < STEPS.length - 1) { state.step += 1; save(); renderStep(); } else finish();
  }

  function back() {
    if (state.step === 0) { renderHomeKeepingHash(); return; }
    state.step -= 1;
    save();
    renderStep();
  }

  function renderHomeKeepingHash() {
    if (state.role === 'B' && current) renderInvite(current.data); else renderHome();
  }

  function finish() {
    if (state.ans.some((v) => !v)) {
      const missing = state.ans.findIndex((v) => !v);
      state.step = STEPS.findIndex((s) => s.kind === 'q' && s.qi === missing);
      save();
      renderStep();
      toast('Faltou responder esta pergunta.');
      return;
    }
    if (state.role === 'A') {
      const payload = C.encode({ a: state.a, b: state.b, ra: state.ans });
      store.set(KEY.sent, { payload, a: state.a, b: state.b });
      store.del(KEY.prog);
      state = null;
      renderSent();
    } else {
      const payload = C.encode({ a: state.a, b: state.b, ra: state.ra, rb: state.ans });
      store.del(KEY.prog);
      state = null;
      justFinished = true;
      location.hash = 'r=' + payload;
    }
  }

  /* ---------- pessoa A terminou ---------- */
  function renderSent() {
    const sent = store.get(KEY.sent);
    if (!sent) return renderHome();
    const url = linkFor('c', sent.payload);
    const msg = sent.a + ' te convidou para o Comprando na Planta, um teste para a gente se conhecer melhor. Responde com calma? Leva uns 20 minutos.';
    show(
      '<header class="hero"><div class="emoji" aria-hidden="true">🎉</div><h1>Pronto, ' + esc(sent.a) + '!</h1>'
      + '<p>Agora é a vez de ' + esc(sent.b) + '. Mande o link abaixo: ' + esc(sent.b) + ' responde sem ver as suas respostas, e o resultado do casal aparece quando terminar.</p></header>'
      + '<section class="card stack">'
      + '<button class="btn pri full" data-act="shareInvite">Enviar para ' + esc(sent.b) + '</button>'
      + '<a class="btn wa full" href="' + esc(waHref(msg, url)) + '" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>'
      + '<button class="btn full" data-act="copyInvite">Copiar o link</button>'
      + '<label class="small muted" for="inviteLink" style="font-weight:600;margin:4px 0 0">Link do convite</label>'
      + '<input type="text" id="inviteLink" readonly value="' + esc(url) + '">'
      + '</section>'
      + '<section class="card soft"><h3>E depois?</h3><p class="small">Quando ' + esc(sent.b) + ' terminar, o resultado aparece no celular dele(a), com um botão para te mandar o link do resultado. Combine de verem juntos, com calma.</p></section>'
      + privacyCard()
      + '<p class="center"><button class="btn ghost" data-act="home">Voltar ao início</button></p>'
    );
    const input = document.getElementById('inviteLink');
    input.addEventListener('focus', () => input.select());
  }

  function renderBadLink() {
    show(
      '<header class="hero"><div class="emoji" aria-hidden="true">🔗</div><h1>Esse link não abriu</h1>'
      + '<p>Parece que ele chegou incompleto. Peça para a pessoa enviar de novo, de preferência pelo botão "Copiar o link".</p></header>'
      + '<p class="center"><button class="btn pri" data-act="home">Ir para o início</button></p>'
    );
  }

  /* ---------- resultado ---------- */
  function track(cls, name, v, max) {
    const pct = Math.round((v / max) * 100);
    return '<div class="track ' + cls + '"><div class="t" role="img" aria-label="' + esc(name) + ': ' + v + ' de ' + max + '"><i style="width:' + pct + '%"></i></div><span>' + v + '</span></div>';
  }
  function pairBars(label, va, vb, d, max, extra) {
    return '<div><div class="lbl"><span>' + esc(label) + '</span>' + (extra || '') + '</div>'
      + track('a', d.a, va, max) + track('b', d.b, vb, max) + '</div>';
  }

  function initials(d) {
    let ia = d.a.charAt(0).toUpperCase();
    let ib = d.b.charAt(0).toUpperCase();
    if (ia === ib) { ia = d.a.slice(0, 2); ib = d.b.slice(0, 2); }
    return { a: ia, b: ib };
  }

  function ruler(va, vb, d) {
    const ini = initials(d);
    const pos = (v) => ((v - 1) / 4) * 100;
    const ticks = [1, 2, 3, 4, 5].map((v) => '<span class="tick" style="left:' + pos(v) + '%"></span>').join('');
    const marks = va === vb
      ? '<span class="m both" style="left:' + pos(va) + '%" aria-hidden="true"></span>'
      : '<span class="m a" style="left:' + pos(va) + '%" aria-hidden="true">' + esc(ini.a) + '</span><span class="m b" style="left:' + pos(vb) + '%" aria-hidden="true">' + esc(ini.b) + '</span>';
    return '<div class="ruler" role="img" aria-label="' + esc(d.a) + ': ' + C.LIKERT[va - 1] + '. ' + esc(d.b) + ': ' + C.LIKERT[vb - 1] + '.">' + ticks + marks + '</div>'
      + '<div class="ruler-ends" aria-hidden="true"><span>Discordo</span><span>Concordo</span></div>';
  }

  function statusChip(dist) {
    if (dist <= 1) return '<span class="chip ok">Em sintonia</span>';
    if (dist === 2) return '<span class="chip warn">Vale conversar</span>';
    return '<span class="chip warn">Conversa importante</span>';
  }

  function sectionHead(i, extra) {
    const s = C.SECTIONS[i];
    return '<div class="sechead"><span class="ic" aria-hidden="true">' + s.icon + '</span><h2>' + esc(s.title) + '</h2></div>' + (extra || '');
  }

  function attachPlot(r, d) {
    const px = (v) => 30 + ((v - 1) / 4) * 220;
    const py = (v) => 250 - ((v - 1) / 4) * 220;
    const t = px(3.25);
    const ty = py(3.25);
    const dot = (p, cls, name) => '<circle cx="' + px(p.avo).toFixed(1) + '" cy="' + py(p.anx).toFixed(1) + '" r="10" style="fill:var(--' + cls + ');stroke:var(--surface);stroke-width:3"><title>' + esc(name) + '</title></circle>';
    return '<svg class="plot" viewBox="0 0 270 280" role="img" aria-label="Mapa do vínculo: ' + esc(d.a) + ' ' + C.ATTACH[r.a.style].name + ', ' + esc(d.b) + ' ' + C.ATTACH[r.b.style].name + '">'
      + '<rect x="30" y="30" width="220" height="220" rx="12" style="fill:var(--soft)"/>'
      + '<line x1="' + t + '" y1="30" x2="' + t + '" y2="250" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/>'
      + '<line x1="30" y1="' + ty + '" x2="250" y2="' + ty + '" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/>'
      + '<text x="38" y="244">Seguro</text><text x="38" y="48">Ansioso</text><text x="242" y="244" text-anchor="end">Evitativo</text><text x="242" y="48" text-anchor="end">Misto</text>'
      + '<text x="140" y="272" text-anchor="middle">precisa de espaço →</text>'
      + '<text x="14" y="140" text-anchor="middle" transform="rotate(-90 14 140)">medo de perder →</text>'
      + dot(r.a, 'a', d.a) + dot(r.b, 'b', d.b) + '</svg>';
  }

  function renderResult(d) {
    const r = C.computeResult(d.ra, d.rb);
    const plan = C.buildPlan(r, { a: d.a, b: d.b });
    const url = linkFor('r', current.payload);
    const shareMsg = C.shareText(r);
    current.shareMsg = shareMsg;
    const hello = justFinished
      ? '<section class="card soft"><h2>Pronto, ' + esc(d.b) + '!</h2><p>Mande este resultado para ' + esc(d.a) + ' e combinem um momento tranquilo para lerem juntos.</p>'
        + '<div class="row"><a class="btn wa" href="' + esc(waHref(shareMsg, url)) + '" target="_blank" rel="noopener">Mandar pelo WhatsApp</a>'
        + '<button class="btn" data-act="shareResult">Outras opções</button></div></section>'
      : '';
    justFinished = false;

    const html = '<header class="hero"><div class="emoji" aria-hidden="true">🏡</div><p class="pill">A planta de vocês</p>'
      + '<h1>' + esc(d.a) + ' e ' + esc(d.b) + '</h1>'
      + '<div class="legend" aria-label="Cores"><span><i class="sw a"></i>' + esc(d.a) + '</span><span><i class="sw b"></i>' + esc(d.b) + '</span></div></header>'
      + hello
      + summaryCard(r, d)
      + planCard(plan, d)
      + strengthsCard(r)
      + talksCard(r, d)
      + big5Card(r, d)
      + attachCard(r, d)
      + commCard(r, d)
      + loveCard(r, d)
      + valuesCard(r, d)
      + faithCard(r, d)
      + sourcesCard()
      + '<section class="card stack" aria-label="O que fazer agora"><h2>Guardar e compartilhar</h2>'
      + '<p class="small muted">O resultado fica todo dentro do link. Guarde-o para ver de novo quando quiserem.</p>'
      + '<button class="btn pri full" data-act="shareResult">Compartilhar o link do resultado</button>'
      + '<a class="btn wa full" href="' + esc(waHref(shareMsg, url)) + '" target="_blank" rel="noopener">Mandar pelo WhatsApp</a>'
      + '<button class="btn full" data-act="copyResult">Copiar o link</button>'
      + '<button class="btn ghost full" data-act="redo">Fazer o teste de novo</button></section>';
    show(html);
    bindPlan(current.payload);
  }

  function summaryCard(r, d) {
    const weights = r.parts.map((p) => esc(p.name.toLowerCase()) + ' ' + p.weight + '%').join(', ');
    return '<section class="card" aria-labelledby="h-sum"><h2 id="h-sum" class="center">Um retrato de vocês hoje</h2>'
      + '<div class="ring" style="--v:' + r.overall + '" role="img" aria-label="Compatibilidade do casal hoje: ' + r.overall + '%. Meta: 90%.">'
      + '<i class="goal" aria-hidden="true"></i><div><span><b>' + r.overall + '%</b><small>compatibilidade do casal hoje</small></span></div></div>'
      + '<p class="center small muted goal-note"><i class="goal-dot" aria-hidden="true"></i>A marca no anel é a meta de 90%</p>'
      + '<p class="center"><strong>' + C.overallLabel(r.overall) + '</strong></p>'
      + '<p>' + esc(d.a) + ' e ' + esc(d.b) + ', vocês acabaram de fazer algo bonito: parar para se conhecer melhor. '
      + 'Apareceram <strong>' + r.strengths.length + ' pontos fortes</strong> e <strong>' + r.talks.length + ' conversas</strong> que merecem um momento calmo.</p>'
      + '<div class="bars">' + r.parts.map((p) => '<div><div class="lbl"><span>' + p.icon + ' ' + esc(p.name) + ' <span class="muted small">(peso ' + p.weight + '%)</span></span><b>' + p.score + '%</b></div>'
        + '<div class="track goalbar"><div class="t" role="img" aria-label="' + esc(p.name) + ': ' + p.score + '%"><i style="width:' + p.score + '%;background:var(--brand)"></i></div></div></div>').join('') + '</div>'
      + '<p class="small how"><strong>Como calculamos:</strong> a porcentagem geral é a média ponderada das partes, com estes pesos: ' + weights + '. A linha fina em cada barra marca 90%.</p>'
      + '<p class="small muted">É um retrato de hoje, não uma nota nem uma previsão, e ele muda quando vocês cuidam da relação. Nenhum casal pensa igual em tudo; o que faz diferença é conversar sobre o que apareceu aqui.</p>'
      + '</section>';
  }

  /* ---------- plano para chegar a 90% ---------- */
  function planKey(payload) {
    let h = 5381;
    for (let i = 0; i < payload.length; i++) h = ((h * 33) ^ payload.charCodeAt(i)) >>> 0;
    return KEY.plan + h.toString(36);
  }

  function planCard(plan, d) {
    const head = plan.reached
      ? '<p class="plan-big">Vocês já passaram de 90%</p><p>Que alegria! Agora o plano é para manter o que está bom e cuidar das partes um pouco mais baixas.</p>'
      : '<p class="plan-big">Faltam ' + plan.missing + ' ' + (plan.missing === 1 ? 'ponto' : 'pontos') + ' para 90%</p>'
        + '<p>Juntando as ações abaixo, vocês podem sair de <strong>' + plan.current + '%</strong> para <strong>' + plan.projected + '%</strong>. As ações estão na ordem do quanto cada uma pode somar.</p>'
        + '<div class="planbar" role="img" aria-label="Hoje ' + plan.current + '%. Com o plano, ' + plan.projected + '%. Meta 90%.">'
        + '<i class="now" style="width:' + plan.current + '%"></i><i class="add" style="left:' + plan.current + '%;width:' + (plan.projected - plan.current) + '%"></i><span class="mark" style="left:90%"></span></div>'
        + '<div class="planbar-legend" aria-hidden="true"><span><i class="sw now"></i>Hoje ' + plan.current + '%</span><span><i class="sw add"></i>Com o plano ' + plan.projected + '%</span><span>| meta 90%</span></div>';

    const actions = plan.actions.map((a, i) => '<div class="action">'
      + '<div class="action-top"><span class="from">' + a.icon + ' ' + esc(a.name) + '</span>'
      + (plan.reached ? '<span class="chip ok">Para manter</span>' : '<span class="chip gain">+' + a.gain + ' ' + (a.gain === 1 ? 'ponto' : 'pontos') + '</span>') + '</div>'
      + '<h3>' + (i + 1) + '. ' + esc(a.title) + '</h3>'
      + (plan.reached
        ? '<p class="small muted">Hoje: ' + a.score + '%.</p>'
        : '<p class="small gain-text">+' + a.gain + ' ' + (a.gain === 1 ? 'ponto' : 'pontos') + ' se vocês levarem ' + esc(a.name) + ' de ' + a.score + '% para ' + a.target + '%.</p>')
      + '<p class="note"><strong>Por que importa:</strong> ' + esc(a.why) + '</p>'
      + (a.verse ? '<blockquote>' + esc(a.verse.text) + '<cite>' + esc(a.verse.ref) + '</cite></blockquote>' : '')
      + '<p class="tip"><b>Frequência:</b> ' + esc(a.freq) + '</p></div>').join('');

    const weeks = [0, 1, 2, 3].map((w) => '<fieldset class="week"><legend>Semana ' + (w + 1) + '</legend>'
      + plan.actions.map((a) => {
        const id = 'pl-' + a.part + '-' + w;
        return '<div class="check"><input type="checkbox" id="' + id + '" data-plan="' + a.part + '-' + w + '">'
          + '<label for="' + id + '"><span class="from">' + a.icon + ' ' + esc(a.name) + '</span>' + esc(a.steps[w]) + '</label></div>';
      }).join('') + '</fieldset>').join('');

    return '<section class="card plan" aria-labelledby="h-plan"><h2 id="h-plan">🎯 ' + (plan.reached ? 'Plano para manter acima de 90%' : 'Plano para chegar a 90%') + '</h2>'
      + head
      + '<p class="small muted">' + (plan.reached ? '' : 'Os pontos são uma estimativa para orientar vocês, não uma promessa. ')
      + 'Personalidade muda pouco; comunicação, valores e fé são onde o casal mais consegue evoluir.</p>'
      + actions
      + '<h3 class="weeks-title">Plano de 4 semanas</h3>'
      + '<p class="small muted">Marquem o que já fizeram. As marcações ficam salvas neste celular.</p>'
      + '<p class="small plan-count" id="planCount" aria-live="polite"></p>'
      + weeks
      + '<div class="redo-box"><p><strong>Refaçam o teste em 30 dias para ver a evolução.</strong></p>'
      + '<button class="btn pri full" data-act="redo">Refazer o teste</button></div>'
      + '</section>';
  }

  function bindPlan(payload) {
    const key = planKey(payload);
    const boxes = Array.from(app.querySelectorAll('input[data-plan]'));
    if (!boxes.length) return;
    const saved = store.get(key);
    const done = new Set(Array.isArray(saved) ? saved : []);
    const count = document.getElementById('planCount');
    const update = () => { count.textContent = done.size + ' de ' + boxes.length + ' passos feitos'; };
    boxes.forEach((b) => {
      b.checked = done.has(b.dataset.plan);
      b.addEventListener('change', () => {
        if (b.checked) done.add(b.dataset.plan); else done.delete(b.dataset.plan);
        store.set(key, Array.from(done));
        update();
      });
    });
    update();
  }

  function strengthsCard(r) {
    return '<section class="card" aria-labelledby="h-str"><h2 id="h-str">✨ Pontos fortes do casal</h2>'
      + r.strengths.map((s) => '<div class="strength"><span class="ic" aria-hidden="true">💚</span><div><h3>' + esc(s.title) + '</h3><p class="note">' + esc(s.text) + '</p></div></div>').join('')
      + '</section>';
  }

  function talksCard(r, d) {
    if (!r.talks.length) {
      return '<section class="card" aria-labelledby="h-talk"><h2 id="h-talk">💬 Conversas para ter</h2><p>Vocês responderam de forma muito parecida em quase tudo. Mesmo assim, vale escolher um tema da parte de Valores e conversar: sempre há algo novo para descobrir.</p></section>';
    }
    return '<section class="card" aria-labelledby="h-talk"><h2 id="h-talk">💬 Conversas para ter</h2>'
      + '<p class="small">Diferença não é problema: é um convite para conhecer melhor o outro. Escolham um tema por vez, num momento tranquilo, e ouçam antes de responder.</p>'
      + r.talks.map((t) => '<div class="talk"><p class="from">' + esc(t.section) + '</p><h3>' + esc(t.title) + '</h3>'
        + (t.a ? ruler(t.a, t.b, d) : '')
        + '<ul class="list">' + t.ask.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>').join('')
      + '</section>';
  }

  function big5Card(r, d) {
    return '<section class="card" aria-labelledby="h-b5">' + sectionHead(0).replace('<h2>', '<h2 id="h-b5">')
      + '<p class="small muted">Os cinco grandes traços de personalidade. Nenhum lado é melhor: cada jeito tem forças.</p>'
      + '<div class="bars">' + r.big5.map((t) => {
        const T = C.TRAITS[t.k];
        return '<div>' + pairBars(T.name, t.a, t.b, d, 100).replace(/^<div>/, '').replace(/<\/div>$/, '')
          + '<p class="note small muted">' + esc(T.desc) + '</p>'
          + '<p class="note">' + esc(T[t.band]) + '</p>'
          + (t.band === 'diff' ? '<p class="tip"><b>Dica:</b> ' + esc(T.tip) + '</p>' : '') + '</div>';
      }).join('') + '</div></section>';
  }

  function attachCard(r, d) {
    const A = C.ATTACH;
    return '<section class="card" aria-labelledby="h-ap">' + sectionHead(1).replace('<h2>', '<h2 id="h-ap">')
      + '<div class="people"><div class="person a"><span class="who">' + esc(d.a) + '</span><b>' + A[r.attach.a.style].name + '</b></div>'
      + '<div class="person b"><span class="who">' + esc(d.b) + '</span><b>' + A[r.attach.b.style].name + '</b></div></div>'
      + attachPlot(r.attach, d)
      + '<p class="small muted center">Para cima: mais medo de perder o outro. Para a direita: mais necessidade de espaço.</p>'
      + '<p>' + esc(r.attach.text) + '</p>'
      + '<details class="item"><summary><h3>O que significa cada jeito</h3></summary>'
      + ['seguro', 'ansioso', 'evitativo', 'misto'].map((k) => '<p class="small"><strong>' + A[k].name + ':</strong> ' + esc(A[k].desc) + '</p>').join('')
      + '<p class="small muted">Esse jeito não é destino: ele muda com o tempo, com relações seguras e com cuidado.</p></details>'
      + '</section>';
  }

  function commCard(r, d) {
    const weak = r.comm.filter((c) => Math.min(c.a, c.b) <= 60);
    return '<section class="card" aria-labelledby="h-co">' + sectionHead(2).replace('<h2>', '<h2 id="h-co">')
      + '<p class="small muted">Barras maiores são hábitos que protegem a relação. Os quatro primeiros são o contrário dos "quatro cavaleiros" descritos por John Gottman: crítica, desprezo, defensividade e retraimento.</p>'
      + '<div class="bars">' + r.comm.map((c) => pairBars(C.COMM[c.k].name, c.a, c.b, d, 100)).join('') + '</div>'
      + (weak.length
        ? '<h3>Para cuidar</h3>' + weak.map((c) => '<p class="tip"><b>' + esc(C.COMM[c.k].name) + ':</b> ' + esc(C.COMM[c.k].tip) + '</p>').join('')
        : '<p class="tip"><b>Muito bom:</b> os dois vão bem em todos esses hábitos. Continuem cuidando disso.</p>')
      + '</section>';
  }

  function loveCard(r, d) {
    const L = C.LOVE;
    const names = (keys) => keys.map((k) => L[k].name).join(' e ');
    const how = (keys, n) => keys.map((k) => '<p class="note">' + esc(L[k].how.split('{n}').join(n)) + '</p>').join('');
    return '<section class="card" aria-labelledby="h-lo">' + sectionHead(3).replace('<h2>', '<h2 id="h-lo">')
      + '<p class="small muted">Inspirado no livro de Gary Chapman. É uma ferramenta popular de conversa, não um teste científico.</p>'
      + '<div class="people"><div class="person a"><span class="who">' + esc(d.a) + '</span><b>' + names(r.love.topA) + '</b></div>'
      + '<div class="person b"><span class="who">' + esc(d.b) + '</span><b>' + names(r.love.topB) + '</b></div></div>'
      + '<div class="bars">' + C.LOVE_ORDER.map((k) => pairBars(L[k].name, r.love.a[k], r.love.b[k], d, 4)).join('') + '</div>'
      + '<h3>Como ' + esc(d.b) + ' pode amar ' + esc(d.a) + '</h3>' + how(r.love.topA, d.a)
      + '<h3 style="margin-top:12px">Como ' + esc(d.a) + ' pode amar ' + esc(d.b) + '</h3>' + how(r.love.topB, d.b)
      + '<p class="tip"><b>Dica:</b> a tendência é amar do jeito que a gente gosta de receber. Experimentem por uma semana amar na linguagem do outro.</p>'
      + '</section>';
  }

  function valuesCard(r, d) {
    const items = r.values.slice().sort((x, y) => y.dist - x.dist);
    return '<section class="card" aria-labelledby="h-va">' + sectionHead(4, '<span class="chip">Sintonia ' + r.valuesScore + '</span>').replace('<h2>', '<h2 id="h-va">')
      + '<p class="small muted">Aqui não existe certo ou errado. A régua mostra onde cada um respondeu; quanto mais longe, mais vale conversar. Os temas com mais diferença aparecem primeiro.</p>'
      + items.map((v) => '<div class="item"><h3><span>' + esc(C.VALUES[v.k].topic) + '</span>' + statusChip(v.dist) + '</h3>'
        + '<p class="small muted">"' + plain(v.t) + '"</p>' + ruler(v.a, v.b, d) + '</div>').join('')
      + '</section>';
  }

  function faithCard(r, d) {
    return '<section class="card" aria-labelledby="h-fe">' + sectionHead(5, '<span class="chip">Sintonia ' + r.faithScore + '</span>').replace('<h2>', '<h2 id="h-fe">')
      + '<p class="small muted">Cada tema traz um versículo, uma reflexão curta e uma sugestão prática. Os textos bíblicos estão adaptados; leiam a passagem completa na tradução de vocês. Os temas com mais diferença já aparecem abertos.</p>'
      + r.faith.map((f) => {
        const F = C.FAITH[f.k];
        return '<details class="item"' + (f.dist >= 2 ? ' open' : '') + '><summary><h3><span>' + esc(F.topic) + '</span></h3>' + statusChip(f.dist) + '</summary>'
          + '<p class="small muted" style="margin-top:8px">"' + plain(f.t) + '"</p>' + ruler(f.a, f.b, d)
          + '<blockquote>' + esc(F.verse) + '<cite>' + esc(F.ref) + '</cite></blockquote>'
          + '<p class="note">' + esc(F.reflection) + '</p>'
          + '<p class="tip"><b>Para praticar:</b> ' + esc(F.practice) + '</p></details>';
      }).join('')
      + '</section>';
  }

  function sourcesCard() {
    return '<section class="card soft" aria-labelledby="h-src"><h2 id="h-src">Bases e aviso</h2>'
      + '<p class="small"><strong>Este teste é para autoconhecimento.</strong> Ele não é um diagnóstico e não substitui aconselhamento pastoral nem terapia de casal. Se vocês estão passando por um momento difícil, procurem ajuda: um pastor ou padre de confiança, um casal mentor ou um psicólogo.</p>'
      + '<ul class="list small sources">'
      + '<li><strong>Personalidade:</strong> modelo dos Cinco Grandes Fatores (Big Five), com itens próprios inspirados no International Personality Item Pool (IPIP, domínio público).</li>'
      + '<li><strong>Jeito de se vincular:</strong> inspirado nas duas dimensões do ECR-R (ansiedade e evitação), de Fraley, Waller e Brennan (2000). Perguntas próprias, versão curta.</li>'
      + '<li><strong>Comunicação:</strong> conceitos de John Gottman (os quatro cavaleiros, tentativas de reparo, mapas do amor, admiração). Perguntas próprias, não são os questionários oficiais.</li>'
      + '<li><strong>Linguagens do amor:</strong> conceito de Gary Chapman (As Cinco Linguagens do Amor). Ferramenta de conversa, não científica.</li>'
      + '<li><strong>Fé:</strong> Eclesiastes 4:12, Mateus 18:20, Salmos 119:105, Hebreus 10:24-25, Efésios 4:2-3, Colossenses 3:13, Tiago 5:16, 1 Coríntios 13:4-7, Gálatas 5:13, Efésios 5:21-33, 1 Coríntios 6:19-20, 2 Coríntios 9:7, Provérbios 22:6 e Provérbios 15:22 (textos adaptados).</li>'
      + '</ul></section>';
  }

  /* ---------- ações ---------- */
  const actions = {
    next: () => next(),
    back: () => back(),
    answer: (el) => answer(el),
    resume: () => {
      state = store.get(KEY.prog);
      if (!state) return renderHome();
      if (state.role === 'B' && state.invite && location.hash !== '#c=' + state.invite) { location.hash = 'c=' + state.invite; return; }
      if (state.role === 'B') current = parseHash();
      renderStep();
    },
    restart: () => { store.del(KEY.prog); state = null; renderHome(); },
    sent: () => renderSent(),
    home: () => { state = null; if (location.hash) { history.pushState('', document.title, baseUrl()); } renderHome(); },
    shareInvite: () => {
      const s = store.get(KEY.sent);
      if (s) shareLink(linkFor('c', s.payload), s.a + ' te convidou para o Comprando na Planta, um teste para a gente se conhecer melhor.');
    },
    copyInvite: () => { const s = store.get(KEY.sent); if (s) copyText(linkFor('c', s.payload)); },
    shareResult: () => shareLink(linkFor('r', current.payload), current.shareMsg || 'A planta da nossa obra no Comprando na Planta 🏡'),
    copyResult: () => copyText(linkFor('r', current.payload)),
    redo: () => {
      store.del(KEY.prog);
      store.del(KEY.sent);
      state = null;
      history.pushState('', document.title, baseUrl());
      renderHome();
    },
    theme: () => {
      const order = ['auto', 'light', 'dark'];
      const t = store.get(KEY.theme) || 'auto';
      store.set(KEY.theme, order[(order.indexOf(t) + 1) % 3]);
      applyTheme();
      const btn = app.querySelector('[data-act="theme"]');
      if (btn) btn.textContent = 'Tema: ' + { auto: 'automático', light: 'claro', dark: 'escuro' }[store.get(KEY.theme) || 'auto'];
    }
  };

  app.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || !app.contains(el)) return;
    const fn = actions[el.dataset.act];
    if (fn) fn(el);
  });

  document.addEventListener('keydown', (e) => {
    if (!state || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    const st = STEPS[state.step];
    if (!st || st.kind !== 'q' || !app.querySelector('.qtext')) return;
    const q = C.Q[st.qi];
    let v = null;
    if (q.type === 'choice') { if (/^[aA1]$/.test(e.key)) v = 1; else if (/^[bB2]$/.test(e.key)) v = 2; } else if (/^[1-5]$/.test(e.key)) v = Number(e.key);
    if (v) {
      const btn = app.querySelector('.opt[data-v="' + v + '"]');
      if (btn) { e.preventDefault(); answer(btn); }
    }
  });

  window.addEventListener('hashchange', () => { state = null; route(); });

  applyTheme();
  route();
})();
