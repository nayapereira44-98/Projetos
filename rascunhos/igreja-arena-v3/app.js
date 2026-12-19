/* Comportamento do link da cadeira (v3, identidade oficial ARENA). A lógica pura está em core.js. */
(function () {
  'use strict';

  const core = window.ArenaCore;
  const $ = (sel, raiz) => (raiz || document).querySelector(sel);
  const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));

  /* ---------- Dados de exemplo ---------- */
  const WHATSAPP_FICTICIO = '5500000000000';
  const CHAVE_PIX = 'pix@igreja-arena.exemplo';
  const URL_APP = 'https://nayapereira44-98.github.io/Projetos/rascunhos/igreja-arena-v3/';

  /* "Hoje" pode ser trocado no endereço (?hoje=2026-12-13) para testar. */
  const parametro = new URLSearchParams(location.search).get('hoje');
  const HOJE = /^\d{4}-\d{2}-\d{2}$/.test(parametro || '') ? parametro : core.paraISO(new Date());

  const ESPECIAIS = [
    { dias: 2, hora: '20:00', titulo: 'Noite de Louvor', local: 'Sede Sumaré', tag: 'Especial', img: '[Foto do louvor]' },
    { dias: 5, hora: '19:30', titulo: 'Reunião de membros', local: 'Sede Sumaré', tag: 'Membros', soMembros: true },
    { dias: 9, hora: '09:00', titulo: 'Batismo nas águas', local: 'Sede Campinas', tag: 'Batismo', img: '[Foto de batismo]' },
    { dias: 16, hora: '19:00', titulo: 'Conferência de Jovens', local: 'Sede Campinas', tag: 'Conferência', img: '[Arte da conferência]' },
    { dias: 23, hora: '18:00', titulo: 'Culto de Missões', local: 'Sede Sumaré', tag: 'Missões', img: '[Foto missionária]' },
  ].map((e) => ({ ...e, data: core.somarDias(HOJE, e.dias) }));

  const TIPOS = {
    dizimo: {
      rotulo: 'Dízimo',
      texto: 'O dízimo sustenta a casa: o cuidado com as pessoas, o templo e quem serve todos os dias.',
      versiculo: '"Tragam o dízimo todo ao depósito do templo, para que haja alimento em minha casa." Malaquias 3:10',
      contexto: 'Na Bíblia, o dízimo é a décima parte do que se recebe, entregue como reconhecimento de que tudo vem de Deus. [Texto do pastor, a igreja escreve]',
      video: '[Vídeo do pastor explicando o dízimo]',
      msg: 'Oi, irmão(ã)! Segue o Pix do dízimo da Igreja de Cristo Arena. É só copiar o código abaixo e colar no app do banco, em "Pix Copia e Cola":',
    },
    oferta: {
      rotulo: 'Oferta',
      texto: 'Sua oferta sustenta o que Deus está fazendo aqui e além destas paredes.',
      versiculo: '"Cada um dê conforme determinou em seu coração, não com pesar nem por obrigação, pois Deus ama quem dá com alegria." 2 Coríntios 9:7',
      contexto: 'A oferta é voluntária: o valor é você quem decide, com alegria. [Texto do pastor, a igreja escreve]',
      video: '[Vídeo do pastor explicando a oferta]',
      msg: 'Oi, irmão(ã)! Quer ofertar junto comigo na Igreja de Cristo Arena? É só copiar o código abaixo e colar no app do banco, em "Pix Copia e Cola":',
    },
    missoes: {
      rotulo: 'Missões',
      texto: 'Missões leva a mensagem para onde a igreja ainda não chegou.',
      versiculo: '"Como ouvirão, se não houver quem pregue?" Romanos 10:14',
      contexto: 'Cada missão tem um destino e uma prestação de contas própria. [Texto do pastor, a igreja escreve]',
      video: '[Vídeo do pastor explicando missões]',
      msg: '',
    },
  };
  const MISSOES = [
    { id: 'sertao', nome: 'Missão Sertão' },
    { id: 'urbana', nome: 'Missões Urbanas' },
    { id: 'mocambique', nome: 'Missionários em Moçambique' },
  ];

  const MINISTERIOS = [
    { nome: 'Louvor', desc: 'Música e adoração nos cultos' },
    { nome: 'Mídia', desc: 'Fotos, vídeos, telão e redes' },
    { nome: 'Infantil', desc: 'Cuidar e ensinar as crianças' },
    { nome: 'Recepção e acolhimento', desc: 'Receber quem chega' },
    { nome: 'Intercessão', desc: 'Orar pelos pedidos da igreja' },
    { nome: 'Ação social', desc: 'Servir a cidade' },
  ];
  const SALAS = [
    { nome: 'Jovens', onde: 'Grupo no WhatsApp', hora: '6h30' },
    { nome: 'Mulheres', onde: 'Grupo no WhatsApp', hora: '6h' },
    { nome: 'Homens', onde: 'Grupo no Telegram', hora: '5h30' },
    { nome: 'Casais', onde: 'Ao vivo no YouTube', hora: '21h' },
  ];
  const SEDES = [
    { nome: 'Sede Sumaré', end: '[Endereço da sede de Sumaré]', horarios: 'Dom 10h e 18h · Qua 20h' },
    { nome: 'Sede Campinas', end: '[Endereço da sede de Campinas]', horarios: 'Sáb 19h30 (Jovens) · Dom 18h' },
    { nome: '[Outras sedes]', end: '[Endereço]', horarios: '[Horários]' },
  ];
  /* Frase do dia: a Mídia publica uma por dia ou por semana. Estas são exemplo. */
  const FRASES = [
    'Se você tem o sim do céu, não importa o não da terra.',
    'O limite de Moisés era o mar. Deus abriu o mar.',
  ];
  const PEDIDOS_EXEMPLO = { familia: 5, saude: 3, financas: 2, libertacao: 1, gratidao: 2, outro: 0 };
  const VISITANTES_EXEMPLO = [
    { nome: 'Carla Mendes', visitas: [-21, -14, -7, 0] },
    { nome: 'Família Souza', visitas: [-3] },
    { nome: 'Rafael Lima', visitas: [-28, -10] },
    { nome: 'João Pereira', visitas: [-35] },
  ];
  const VOLTAREI_EXEMPLO = [
    { nome: 'Patrícia Alves', dias: 3, culto: 'Culto de Oração', hora: '20:00' },
    { nome: 'Marcos Silva', dias: 6, culto: 'Culto da Família', hora: '10:00' },
  ];

  /* ---------- Armazenamento ---------- */
  const CHAVE_DADOS = 'arena3-dados';
  const CHAVE_SESSAO = 'arena3-sessao';

  function lerJSON(arm, chave, padrao) {
    try {
      const v = arm.getItem(chave);
      return v === null ? padrao : JSON.parse(v);
    } catch (e) {
      return padrao;
    }
  }
  function gravarJSON(arm, chave, valor) {
    try { arm.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue sem salvar */ }
  }
  function apagar(arm, chave) {
    try { arm.removeItem(chave); } catch (e) { /* nada */ }
  }

  const VAZIO = () => ({ contas: {}, passagens: {}, vou: {}, levar: {}, pedidos: {}, voltarei: [], carona: [], recados: [] });
  let dados = Object.assign(VAZIO(), lerJSON(localStorage, CHAVE_DADOS, {}));
  const salvar = () => gravarJSON(localStorage, CHAVE_DADOS, dados);

  function emailSessao() {
    return lerJSON(localStorage, CHAVE_SESSAO, null) || lerJSON(sessionStorage, CHAVE_SESSAO, null);
  }
  function usuario() {
    const email = emailSessao();
    return email && dados.contas[email] ? dados.contas[email] : null;
  }
  const ehMembro = () => (usuario() || {}).perfil === 'membro';
  const minhasPassagens = () => dados.passagens[(usuario() || {}).email] || [];
  const meusVou = () => dados.vou[(usuario() || {}).email] || {};
  const meusLevar = () => dados.levar[(usuario() || {}).email] || {};

  /* ---------- Utilidades ---------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  let timerToast;
  function avisar(msg) {
    const t = $('#toast');
    /* Com uma folha aberta, o aviso vai junto para aparecer por cima dela. */
    const aberto = $$('dialog[open]').pop();
    const lugar = aberto || document.body;
    if (t.parentElement !== lugar) lugar.appendChild(t);
    t.textContent = msg;
    t.classList.add('visivel');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => t.classList.remove('visivel'), 3400);
  }
  async function copiarTexto(texto) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(texto);
        return true;
      }
    } catch (e) { /* tenta o jeito antigo abaixo */ }
    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    return ok;
  }
  /* Abre o menu de compartilhar do celular; sem ele, abre o WhatsApp com o texto. */
  async function compartilhar(texto, titulo) {
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo || 'Igreja de Cristo Arena', text: texto });
        return true;
      } catch (e) {
        if (e && e.name === 'AbortError') return false;
      }
    }
    window.open(core.linkWhatsApp('', texto), '_blank', 'noopener');
    return true;
  }
  function baixarArquivo(nome, conteudo, tipo) {
    const blob = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nome;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  function linkWa(msg) {
    return core.linkWhatsApp(WHATSAPP_FICTICIO, msg);
  }

  /* ---------- Diálogos ---------- */
  function abrirDialogo(id) {
    const d = document.getElementById(id);
    if (!d.open) d.showModal();
  }
  function fecharDialogos() {
    $$('dialog[open]').forEach((d) => d.close());
  }
  /* Painéis que sobem de baixo: alça no topo; arrastar a alça para baixo fecha. */
  function iniciarPaineis() {
    $$('dialog.folha').forEach((d) => {
      d.insertAdjacentHTML('afterbegin', '<span class="alca" aria-hidden="true"></span>');
      const pega = [$('.alca', d), $('.folha-topo', d)].filter(Boolean);
      let inicioY = null;
      let dy = 0;
      const soltar = () => {
        if (inicioY === null) return;
        d.style.transform = '';
        d.style.transition = '';
        if (dy > 80) d.close();
        inicioY = null;
        dy = 0;
      };
      pega.forEach((el) => {
        el.addEventListener('pointerdown', (ev) => {
          if (ev.target.closest('button, a')) return;
          inicioY = ev.clientY;
          dy = 0;
          d.style.transition = 'none';
          el.setPointerCapture(ev.pointerId);
        });
        el.addEventListener('pointermove', (ev) => {
          if (inicioY === null) return;
          dy = Math.max(0, ev.clientY - inicioY);
          d.style.transform = `translateY(${dy}px)`;
        });
        el.addEventListener('pointerup', soltar);
        el.addEventListener('pointercancel', soltar);
      });
    });
  }

  /* ---------- Eventos da agenda ---------- */
  const cacheMeses = {};
  function eventosMes(ano, mes) {
    const k = `${ano}-${mes}`;
    if (!cacheMeses[k]) cacheMeses[k] = core.eventosDoMes(ano, mes, ESPECIAIS);
    return cacheMeses[k];
  }
  function eventosDesde(iso, meses) {
    const d = core.deISO(iso);
    let lista = [];
    for (let i = 0; i < meses; i += 1) {
      const m = new Date(d.getFullYear(), d.getMonth() + i, 1);
      lista = lista.concat(eventosMes(m.getFullYear(), m.getMonth()));
    }
    return lista.filter((e) => e.data >= iso);
  }
  function buscarEvento(id) {
    const iso = id.slice(0, 10);
    const d = core.deISO(iso);
    return eventosMes(d.getFullYear(), d.getMonth()).find((e) => e.id === id);
  }
  function contagem(ev) {
    const base = core.contagemBase(ev.id);
    return { vou: base.vou + (meusVou()[ev.id] ? 1 : 0), levar: base.levar + (meusLevar()[ev.id] ? 1 : 0) };
  }

  function htmlBloqueioCurto(texto) {
    return `<p class="contagem bloq"><span class="cadeado" aria-hidden="true"></span>${esc(texto)}</p>`;
  }
  function htmlAcoesEvento(ev) {
    if (ev.soMembros && !ehMembro()) {
      return `<div class="bloqueio"><span class="cadeado" aria-hidden="true"></span><div><b>Disponível para membros</b><span>Você vê o evento, mas só membros participam.</span></div>` +
        '<button type="button" class="btn btn-p js-quero-membro">Quero ser membro</button></div>';
    }
    const vou = Boolean(meusVou()[ev.id]);
    const c = contagem(ev);
    const linhaContagem = ehMembro()
      ? `<p class="contagem"><span><b>${c.vou}</b> vão</span> · <span><b>${c.levar}</b> vão levar alguém</span></p>`
      : htmlBloqueioCurto('Quantos vão: disponível para membros');
    return `${linhaContagem}<div class="acoes-evento">` +
      `<button type="button" class="btn ${vou ? '' : 'btn-sec'}" data-acao="vou" data-ev="${ev.id}" aria-pressed="${vou}">${vou ? 'Vou!' : 'Vou'}</button>` +
      `<button type="button" class="btn btn-sec" data-acao="agenda" data-ev="${ev.id}">Agenda</button>` +
      `<button type="button" class="btn btn-sec" data-acao="levar" data-ev="${ev.id}">Levar alguém</button></div>`;
  }
  function htmlEvento(ev) {
    const d = core.deISO(ev.data);
    return `<li class="evento${ev.especial ? ' especial' : ''}">` +
      `<div class="evento-topo"><span class="evento-data">${core.DIAS_CURTOS[d.getDay()]}<b>${d.getDate()}</b></span>` +
      `<div class="evento-info"><h3>${esc(ev.titulo)}</h3><p class="suave pequeno">${core.horaBonita(ev.hora)} · ${esc(ev.local)}</p>` +
      `${ev.soMembros ? '<span class="so-membros-tag">Só membros</span>' : ''}</div></div>` +
      `${htmlAcoesEvento(ev)}</li>`;
  }
  function htmlNoticia(ev) {
    return `<li><article class="card-noticia">` +
      `<div class="ph ph-card" role="img" aria-label="Espaço para imagem"><span>${esc(ev.img || '[Imagem]')}</span></div>` +
      `<div class="corpo"><span class="tag">${esc(ev.tag)}</span>` +
      `<p class="suave pequeno">${core.dataCurta(ev.data)} · ${core.horaBonita(ev.hora)} <span class="exemplo">exemplo</span></p>` +
      `<h3>${esc(ev.titulo)}</h3>${htmlAcoesEvento(ev)}</div></article></li>`;
  }

  /* ---------- Bilhete (passagem) ---------- */
  function htmlBilhete(p, nome, novo, semMidias) {
    const barras = core.barras(p.numero).map((w) => `<i style="width:${w * 2}px"></i>`).join('');
    return `<article class="bilhete${novo ? ' novo-bilhete' : ''}" aria-label="Passagem ${esc(p.numero)}">` +
      '<i class="bilhete-grega" aria-hidden="true"></i>' +
      '<div class="bilhete-topo"><img class="bilhete-logo" src="marca/logo-escuro.webp" width="400" height="175" alt="">' +
      '<div><strong>Embarque confirmado</strong><span class="suave pequeno">Igreja de Cristo Arena</span></div>' +
      '<svg class="ico-aviao" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><use href="#svg-aviao"/></svg></div>' +
      '<div class="picote" aria-hidden="true"></div>' +
      '<dl class="campos-bilhete">' +
      '<div class="largo destino-linha"><div><dt>Destino</dt><dd class="destino">Eternidade</dd></div>' +
      '<img class="bilhete-louros" src="marca/louros.webp" width="320" height="261" alt=""></div>' +
      `<div><dt>Passageiro</dt><dd>${esc(nome)}</dd></div>` +
      `<div><dt>Culto</dt><dd>${esc(p.culto)}</dd></div>` +
      `<div><dt>Data e hora</dt><dd>${core.dataCurta(p.data)} · ${core.horaBonita(p.hora)}</dd></div>` +
      `<div><dt>Nº do bilhete</dt><dd>${esc(p.numero)}</dd></div>` +
      '</dl><div class="picote" aria-hidden="true"></div>' +
      `<div class="codigo-barras" aria-hidden="true">${barras}</div>` +
      `<p class="num-barras" aria-hidden="true">${esc(p.numero.replace(/\D/g, ''))}</p>` +
      `${semMidias ? '' : htmlMidiasDoBilhete(p)}</article>`;
  }
  function checkinHoje() {
    return minhasPassagens().find((p) => p.data === HOJE);
  }
  function fazerCheckin() {
    const u = usuario();
    if (!u) return;
    const ja = checkinHoje();
    if (ja) {
      bilheteAtual = ja;
      $('#bilhete-novo').innerHTML = htmlBilhete(ja, `${u.nome} ${u.sobrenome}`.trim(), false, true);
      $('#bilhete-midia').innerHTML = htmlBlocoMidia(ja.data, { agoraNao: true });
      abrirDialogo('dlg-bilhete');
      avisar('Seu embarque de hoje já está confirmado.');
      return;
    }
    const agora = new Date();
    const lista = minhasPassagens().slice();
    const p = {
      data: HOJE,
      hora: `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`,
      culto: core.cultoDoMomento(parametro ? core.deISO(HOJE) : agora),
      numero: core.numeroBilhete(HOJE, lista.length + 1),
    };
    lista.push(p);
    dados.passagens[u.email] = lista;
    salvar();
    bilheteAtual = p;
    $('#bilhete-novo').innerHTML = htmlBilhete(p, `${u.nome} ${u.sobrenome}`.trim(), true, true);
    $('#bilhete-midia').innerHTML = htmlBlocoMidia(p.data, { agoraNao: true });
    abrirDialogo('dlg-bilhete');
    renderizarAtual();
  }

  /* ---------- Mídias do culto: guardadas só neste aparelho (IndexedDB) ---------- */
  /* localStorage guarda só uns 5 MB; foto e vídeo precisam do IndexedDB. Tudo em try/catch:
     se o navegador não deixar guardar, as mídias ficam só até fechar a página. */
  const LIM = core.LIMITES_MIDIA;
  const ICO_CAMERA = '<svg class="ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><use href="#svg-camera"/></svg>';
  const ICO_PLAY = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><use href="#svg-play"/></svg>';
  const ICO_CADEADO = '<svg class="ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><use href="#svg-cadeado"/></svg>';

  let bilheteAtual = null;
  let midias = [];
  let midiasDe = null;
  let carregandoMidias = false;
  let soMemoria = false;
  const urls = new Map();
  const processando = {};
  const avisosBloco = {};

  let bancoPromessa = null;
  function abrirBanco() {
    if (!bancoPromessa) {
      bancoPromessa = new Promise((resolve, reject) => {
        try {
          const req = indexedDB.open('arena3-midias', 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('midias')) {
              db.createObjectStore('midias', { keyPath: 'id' }).createIndex('email', 'email');
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
          req.onblocked = () => reject(new Error('bloqueado'));
        } catch (e) {
          reject(e);
        }
      });
    }
    return bancoPromessa;
  }
  async function noBanco(modo, fazer) {
    const db = await abrirBanco();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('midias', modo);
      const req = fazer(tx.objectStore('midias'));
      let resultado;
      if (req) req.onsuccess = () => { resultado = req.result; };
      tx.oncomplete = () => resolve(resultado);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('cancelado'));
    });
  }
  const bancoListar = (email) => noBanco('readonly', (st) => st.index('email').getAll(email));
  const bancoGuardar = (m) => noBanco('readwrite', (st) => st.put(m));
  const bancoApagar = (id) => noBanco('readwrite', (st) => st.delete(id));
  const bancoLimpar = () => noBanco('readwrite', (st) => st.clear());

  function soltarUrls(id) {
    const u = urls.get(id);
    if (u) Object.values(u).forEach((x) => { try { URL.revokeObjectURL(x); } catch (e) { /* nada */ } });
    urls.delete(id);
  }
  function urlDe(m, qual) {
    const blob = qual === 'mini' ? m.miniatura : m.blob;
    if (!blob) return null;
    const u = urls.get(m.id) || {};
    if (!u[qual]) {
      u[qual] = URL.createObjectURL(blob);
      urls.set(m.id, u);
    }
    return u[qual];
  }

  async function carregarMidias() {
    const u = usuario();
    const email = u ? u.email : null;
    if (email === midiasDe) return;
    midiasDe = email;
    Array.from(urls.keys()).forEach(soltarUrls);
    midias = [];
    if (!email) return;
    carregandoMidias = true;
    let lista = [];
    try {
      lista = (await bancoListar(email)) || [];
    } catch (e) {
      soMemoria = true;
    }
    if (midiasDe !== email) return;
    midias = lista;
    carregandoMidias = false;
    atualizarMidiasNaTela();
  }

  const midiasDoDia = (iso) => midias.filter((m) => m.data === iso)
    .sort((a, b) => String(a.criadoEm).localeCompare(String(b.criadoEm)));
  const nomeTipo = (m) => (m.tipo === 'video' ? 'vídeo' : 'foto');
  const novoId = () => `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  /* Foto: lê, reduz para 1600 px no lado maior e faz a miniatura. */
  async function lerImagem(arquivo) {
    if (window.createImageBitmap) {
      try { return await createImageBitmap(arquivo, { imageOrientation: 'from-image' }); } catch (e) { /* tenta pelo <img> */ }
    }
    const url = URL.createObjectURL(arquivo);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
  function canvasParaBlob(canvas, qualidade) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('sem-imagem'))), 'image/jpeg', qualidade);
    });
  }
  async function reduzir(fonte, largura, altura, max, qualidade) {
    const med = core.medidasReduzidas(largura, altura, max);
    const canvas = document.createElement('canvas');
    canvas.width = med.largura;
    canvas.height = med.altura;
    canvas.getContext('2d').drawImage(fonte, 0, 0, med.largura, med.altura);
    return { blob: await canvasParaBlob(canvas, qualidade), largura: med.largura, altura: med.altura };
  }
  async function prepararFoto(arquivo) {
    const img = await lerImagem(arquivo);
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const cheio = await reduzir(img, w, h, LIM.ladoFoto, 0.85);
    const mini = await reduzir(img, w, h, LIM.ladoMini, 0.7);
    if (img.close) img.close();
    return { blob: cheio.blob, mime: 'image/jpeg', largura: cheio.largura, altura: cheio.altura, miniatura: mini.blob };
  }

  /* Vídeo: lê a duração e tenta tirar o primeiro quadro para a miniatura. */
  function esperar(el, evento, ms) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('demorou')), ms);
      el.addEventListener(evento, () => { clearTimeout(t); resolve(); }, { once: true });
      el.addEventListener('error', () => { clearTimeout(t); reject(new Error('erro')); }, { once: true });
    });
  }
  async function lerVideo(arquivo) {
    const url = URL.createObjectURL(arquivo);
    const v = document.createElement('video');
    v.muted = true;
    v.playsInline = true;
    v.preload = 'auto';
    try {
      v.src = url;
      await esperar(v, 'loadedmetadata', 10000);
      const duracao = Number.isFinite(v.duration) ? v.duration : null;
      const info = { duracao, largura: v.videoWidth, altura: v.videoHeight, miniatura: null };
      if (duracao !== null && duracao > LIM.videoSegundos + 0.5) return info;
      try {
        v.currentTime = Math.min(0.1, (duracao || 1) / 2);
        await esperar(v, 'seeked', 4000);
        if (v.videoWidth) info.miniatura = (await reduzir(v, v.videoWidth, v.videoHeight, LIM.ladoMini, 0.7)).blob;
      } catch (e) { /* sem quadro: a miniatura vira um bloco cinza com play */ }
      return info;
    } finally {
      v.removeAttribute('src');
      v.load();
      URL.revokeObjectURL(url);
    }
  }

  async function guardarMidia(m) {
    if (!soMemoria) {
      try {
        await bancoGuardar(m);
      } catch (e) {
        if (e && e.name === 'QuotaExceededError') throw new Error('cheio');
        soMemoria = true;
      }
    }
    midias.push(m);
  }
  async function apagarMidia(id) {
    if (!soMemoria) {
      try { await bancoApagar(id); } catch (e) { /* segue: some da tela mesmo assim */ }
    }
    midias = midias.filter((m) => m.id !== id);
    soltarUrls(id);
  }

  async function adicionarArquivos(arquivos, iso) {
    const u = usuario();
    const p = minhasPassagens().find((x) => x.data === iso);
    if (!u || !p || !arquivos.length) return;
    const erros = [];
    let guardados = 0;
    processando[iso] = arquivos.length;
    delete avisosBloco[iso];
    atualizarMidiasNaTela();
    for (const arq of arquivos) {
      const nome = `"${String(arq.name || 'arquivo').slice(0, 40)}"`;
      const v = core.validarMidia({ mime: arq.type, tamanho: arq.size });
      if (!v.ok) { erros.push(`${nome}: ${v.erro}`); continue; }
      try {
        let conteudo;
        if (v.tipo === 'foto') {
          conteudo = await prepararFoto(arq);
        } else {
          const info = await lerVideo(arq);
          const v2 = core.validarMidia({ mime: arq.type, tamanho: arq.size, duracao: info.duracao });
          if (!v2.ok) { erros.push(`${nome}: ${v2.erro}`); continue; }
          conteudo = { blob: arq, mime: arq.type, ...info };
        }
        await guardarMidia({
          id: novoId(), email: u.email, data: p.data, culto: p.culto, numero: p.numero, hora: p.hora,
          tipo: v.tipo, nome: String(arq.name || '').slice(0, 80), tamanho: conteudo.blob.size,
          criadoEm: new Date().toISOString(), ...conteudo,
        });
        guardados += 1;
      } catch (e) {
        erros.push(e && e.message === 'cheio'
          ? `${nome}: não coube no espaço do aparelho. Apague algumas mídias e tente de novo.`
          : `${nome}: não deu para abrir este arquivo aqui. Tente outro ou tire a foto de novo.`);
      }
    }
    delete processando[iso];
    if (erros.length) avisosBloco[iso] = erros.join(' ');
    atualizarMidiasNaTela();
    if (guardados) avisar(guardados === 1 ? 'Guardado neste culto.' : `${guardados} arquivos guardados neste culto.`);
  }

  function htmlMini(m, rotulo) {
    const mini = urlDe(m, 'mini');
    const fig = mini
      ? `<img src="${mini}" alt="" width="120" height="120" loading="lazy">`
      : '<span class="mini-vazio" aria-hidden="true"></span>';
    const play = m.tipo === 'video'
      ? `<span class="mini-play" aria-hidden="true">${ICO_PLAY}${m.duracao ? `<span>${core.duracaoCurta(m.duracao)}</span>` : ''}</span>`
      : '';
    return `<button type="button" class="mini js-ver-midia" data-id="${m.id}" aria-label="Abrir ${esc(rotulo)}">${fig}${play}</button>`;
  }
  function htmlGradeMidia(itens, opcoes) {
    const o = opcoes || {};
    const lista = o.max ? itens.slice(0, o.max) : itens;
    const sobra = itens.length - lista.length;
    return `<ul class="grade-midia${o.classe ? ` ${o.classe}` : ''}">${lista.map((m, i) => {
      const rotulo = `${nomeTipo(m)} ${i + 1} de ${itens.length}`;
      const remover = o.remover
        ? `<button type="button" class="mini-remover js-remover-midia" data-id="${m.id}" aria-label="Remover ${esc(rotulo)}">&times;</button>`
        : '';
      return `<li>${htmlMini(m, rotulo)}${remover}</li>`;
    }).join('')}${sobra > 0 ? `<li><a class="mini mini-mais" href="#/midias" aria-label="Ver mais ${sobra} em Minhas mídias">+${sobra}</a></li>` : ''}</ul>`;
  }
  function htmlMidiasDoBilhete(p) {
    const itens = midiasDoDia(p.data);
    if (!itens.length) return '';
    return `<div class="bilhete-midias"><p class="pequeno"><b>${esc(core.resumoMidias(itens))}</b> deste culto</p>` +
      `${htmlGradeMidia(itens, { max: 4, classe: 'grade-4' })}</div>`;
  }
  function htmlPrivacidade() {
    return '<div class="privacidade">' +
      `<p class="pequeno">${ICO_CADEADO}<span>Suas fotos ficam só com você. Em breve você poderá escolher compartilhar no mural da igreja.</span></p>` +
      '<label class="chave"><input type="checkbox" role="switch" disabled>' +
      '<span class="chave-trilho" aria-hidden="true"></span><span>Compartilhar no mural da Arena <span class="exemplo">em breve</span></span></label>' +
      (soMemoria ? '<p class="pequeno aviso-midia">Neste navegador as fotos ficam só até você fechar a página.</p>' : '') +
      '</div>';
  }
  let seqArquivo = 0;
  function htmlBlocoMidia(iso, opcoes) {
    const o = opcoes || {};
    const itens = midiasDoDia(iso);
    const id = `arq-${seqArquivo += 1}`;
    const proc = processando[iso];
    return `<div class="bloco-midia" data-bloco="${iso}" data-agora-nao="${o.agoraNao ? '1' : ''}">` +
      (itens.length
        ? `<p class="pequeno"><b>${esc(core.resumoMidias(itens))}</b> guardados deste culto</p>${htmlGradeMidia(itens, { remover: true })}`
        : '<p class="pequeno">Guarde uma lembrança deste culto: fotos ou vídeos curtos.</p>') +
      (proc ? `<p class="pequeno status-midia" role="status">Preparando ${proc} ${proc === 1 ? 'arquivo' : 'arquivos'}...</p>` : '') +
      `<p class="aviso-midia" role="alert"${avisosBloco[iso] ? '' : ' hidden'}>${esc(avisosBloco[iso] || '')}</p>` +
      `<input type="file" id="${id}" class="arquivo-oculto js-arquivo" accept="image/*,video/*" multiple data-data="${iso}">` +
      `<label for="${id}" class="btn btn-bloco btn-grande">${ICO_CAMERA}${itens.length ? 'Adicionar mais fotos ou vídeos' : 'Adicionar foto ou vídeo deste culto'}</label>` +
      (o.agoraNao ? `<button type="button" class="btn btn-sec btn-bloco js-fechar">${itens.length ? 'Pronto' : 'Agora não'}</button>` : '') +
      `<p class="pequeno suave">Pode escolher várias de uma vez. Vídeos de até ${LIM.videoSegundos} segundos e ${core.tamanhoBonito(LIM.videoBytes)}.</p>` +
      `${htmlPrivacidade()}</div>`;
  }

  /* Redesenha tudo o que mostra mídias: a tela atual e os painéis abertos. */
  function atualizarMidiasNaTela() {
    const ativo = document.activeElement;
    const blocoAtivo = ativo && ativo.closest ? ativo.closest('.bloco-midia') : null;
    const dataAtiva = blocoAtivo ? blocoAtivo.dataset.bloco : null;
    $$('.bloco-midia').forEach((b) => {
      b.outerHTML = htmlBlocoMidia(b.dataset.bloco, { agoraNao: b.dataset.agoraNao === '1' });
    });
    if (bilheteAtual && $('#dlg-bilhete').open) {
      const u = usuario();
      if (u) $('#bilhete-novo').innerHTML = htmlBilhete(bilheteAtual, `${u.nome} ${u.sobrenome}`.trim(), false, true);
    }
    renderizarAtual();
    if (dataAtiva && (!document.activeElement || document.activeElement === document.body)) {
      const novo = $(`.bloco-midia[data-bloco="${dataAtiva}"] .js-arquivo`);
      if (novo) novo.focus({ preventScroll: true });
    }
  }

  /* Adicionar depois (a partir de Minhas passagens, Minhas mídias ou do Início). */
  function abrirAdicionar(iso) {
    const lista = minhasPassagens().slice().sort((a, b) => b.data.localeCompare(a.data));
    if (!lista.length) {
      avisar('Faça o check-in em um culto para guardar fotos dele.');
      location.hash = '#/passagens';
      return;
    }
    const alvo = lista.some((p) => p.data === iso) ? iso : lista[0].data;
    $('#add-culto').innerHTML = lista.map((p) =>
      `<option value="${p.data}"${p.data === alvo ? ' selected' : ''}>${core.dataCurta(p.data)} · ${esc(p.culto)}</option>`).join('');
    $('#add-midia-bloco').innerHTML = htmlBlocoMidia(alvo);
    abrirDialogo('dlg-add-midia');
  }

  /* Ver grande: anterior/próximo dentro do mesmo culto, baixar e apagar (dois toques). */
  const ver = { lista: [], i: 0, confirmar: false, timer: null };
  function abrirMidia(id) {
    const m = midias.find((x) => x.id === id);
    if (!m) return;
    ver.lista = midiasDoDia(m.data);
    ver.i = ver.lista.findIndex((x) => x.id === id);
    desenharMidia();
    abrirDialogo('dlg-ver-midia');
  }
  function resetarApagar() {
    clearTimeout(ver.timer);
    ver.confirmar = false;
    const b = $('#ver-apagar');
    b.textContent = 'Apagar';
    b.classList.remove('confirmar');
  }
  function desenharMidia() {
    const m = ver.lista[ver.i];
    if (!m) return;
    const p = minhasPassagens().find((x) => x.data === m.data) || m;
    const n = ver.lista.length;
    const rotulo = `${nomeTipo(m)} ${ver.i + 1} de ${n}`;
    $('#t-ver-midia').textContent = p.culto || 'Culto';
    $('#ver-info').innerHTML = `${core.dataCurta(m.data)} · ${rotulo.charAt(0).toUpperCase()}${rotulo.slice(1)}` +
      (m.exemplo ? ' <span class="exemplo">exemplo</span>' : '');
    const url = urlDe(m, 'cheio');
    $('#ver-palco').innerHTML = m.tipo === 'video'
      ? `<video src="${url}" controls playsinline preload="metadata"${m.largura ? ` width="${m.largura}" height="${m.altura}"` : ''}></video>`
      : `<img src="${url}" alt="Foto ${ver.i + 1} do ${esc(p.culto || 'culto')}, ${core.dataLonga(m.data)}" width="${m.largura || 1600}" height="${m.altura || 1200}">`;
    $('#ver-anterior').disabled = ver.i === 0;
    $('#ver-proximo').disabled = ver.i >= n - 1;
    const ext = m.tipo === 'video' ? ((String(m.nome).match(/\.(\w{2,4})$/) || [])[1] || 'mp4') : 'jpg';
    const baixar = $('#ver-baixar');
    baixar.href = url;
    baixar.download = `arena-${m.data}-${core.slug(p.culto || 'culto')}-${ver.i + 1}.${ext}`;
    baixar.setAttribute('aria-label', `Baixar ${rotulo}`);
    resetarApagar();
  }
  function passarMidia(n) {
    const i = ver.i + n;
    if (i < 0 || i >= ver.lista.length) return;
    ver.i = i;
    desenharMidia();
  }
  async function apagarAtual() {
    const btn = $('#ver-apagar');
    if (!ver.confirmar) {
      ver.confirmar = true;
      btn.textContent = 'Toque de novo para apagar';
      btn.classList.add('confirmar');
      clearTimeout(ver.timer);
      ver.timer = setTimeout(resetarApagar, 4000);
      return;
    }
    const m = ver.lista[ver.i];
    resetarApagar();
    await apagarMidia(m.id);
    ver.lista = midiasDoDia(m.data);
    const dlg = $('#dlg-ver-midia');
    if (!ver.lista.length) dlg.close();
    else {
      ver.i = Math.min(ver.i, ver.lista.length - 1);
      desenharMidia();
    }
    atualizarMidiasNaTela();
    avisar(m.tipo === 'video' ? 'Vídeo apagado.' : 'Foto apagada.');
    if (dlg.open) $('#ver-apagar').focus();
  }

  /* Fotos de exemplo (blocos cinza) para o "simular 3 cultos passados". */
  async function fotoExemplo(passagem, n) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 900;
    const c = canvas.getContext('2d');
    c.fillStyle = ['#d4d4d4', '#c6c6c6', '#bababa'][n % 3];
    c.fillRect(0, 0, 1200, 900);
    c.strokeStyle = '#a0a0a0';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(1200, 900); c.moveTo(1200, 0); c.lineTo(0, 900);
    c.stroke();
    c.fillStyle = '#e2e2e2';
    c.fillRect(250, 360, 700, 180);
    c.fillStyle = '#333';
    c.textAlign = 'center';
    c.font = 'bold 64px system-ui, sans-serif';
    c.fillText('[Foto do culto]', 600, 450);
    c.font = '34px system-ui, sans-serif';
    c.fillText(`${passagem.culto} · ${core.dataCurta(passagem.data)}`, 600, 510);
    const cheio = await reduzir(canvas, 1200, 900, LIM.ladoFoto, 0.8);
    const mini = await reduzir(canvas, 1200, 900, LIM.ladoMini, 0.7);
    return { blob: cheio.blob, mime: 'image/jpeg', largura: 1200, altura: 900, miniatura: mini.blob };
  }

  /* ---------- Renderização de cada tela ---------- */
  const render = {};

  function renderTopo() {
    const u = usuario();
    $$('[data-sem-conta]').forEach((el) => { el.hidden = Boolean(u); });
    $$('.js-voltar-inicio').forEach((a) => {
      a.href = u ? '#/inicio' : '#/entrada';
      a.textContent = u ? 'Início' : 'Voltar ao começo';
    });
    $('.barra-topo .marca').href = u ? '#/inicio' : '#/entrada';
    if (!u) {
      $('#quem').innerHTML = '<a class="btn btn-sec btn-p" href="#/entrada/login">Entrar</a>';
      return;
    }
    $('#quem').innerHTML = `<b>Olá, ${esc(u.nome)}</b><span class="selo-perfil">${u.perfil === 'membro' ? 'Membro' : 'Visitante'}</span>`;
    $('#menu-perfil').textContent = u.perfil === 'membro' ? 'membro' : 'visitante';
    $('#trocar-perfil').textContent = u.perfil === 'membro' ? 'Ver como visitante' : 'Ver como membro';
    $$('[data-so-membro]').forEach((el) => { el.hidden = u.perfil === 'membro'; });
  }

  render.inicio = function () {
    const n = minhasPassagens().length;
    const hoje = checkinHoje();
    $('#bloco-checkin').innerHTML = hoje
      ? `<div class="card-checkin"><span class="rotulo">Check-in do culto</span><strong>Embarque de hoje confirmado</strong>` +
        `<span class="pequeno">Bilhete ${esc(hoje.numero)} · ${esc(core.fraseEmbarques(n))}</span>` +
        `<button type="button" class="btn btn-bloco js-abrir-add" data-data="${hoje.data}">${ICO_CAMERA}${midiasDoDia(hoje.data).length ? `Fotos deste culto: ${esc(core.resumoMidias(midiasDoDia(hoje.data)))}` : 'Adicionar foto ou vídeo deste culto'}</button>` +
        '<a class="btn btn-sec btn-bloco" href="#/passagens">Ver minhas passagens</a></div>'
      : '<div class="card-checkin"><span class="rotulo">Check-in do culto</span><strong>Está no culto agora?</strong>' +
        '<span class="pequeno">Faça o check-in e ganhe sua passagem rumo à eternidade.</span>' +
        `<button type="button" class="btn btn-bloco btn-grande js-checkin">Estou no culto</button>` +
        `<span class="pequeno suave">${esc(core.fraseEmbarques(n))}</span></div>`;
    $('#bloco-primeira-vez').hidden = ehMembro();
    $('#frase-texto').textContent = core.fraseDoDia(FRASES, HOJE);
    const noticias = ESPECIAIS.filter((e) => !e.soMembros).slice(0, 4).map((e) => buscarEvento(`${e.data}-${core.slug(e.titulo)}`));
    $('#carrossel-jornal').innerHTML = noticias.map(htmlNoticia).join('');
    $('#sub-passagens').textContent = core.fraseEmbarques(n);
    $('#sub-ministerios').textContent = ehMembro() ? 'Encontre seu lugar para servir' : 'Disponível para membros';
  };

  render.noticias = function () {
    const lista = ESPECIAIS.map((e) => buscarEvento(`${e.data}-${core.slug(e.titulo)}`));
    $('#lista-noticias').innerHTML = lista.map(htmlNoticia).join('');
  };

  render.resumo = function () {
    const prox = eventosDesde(HOJE, 2).find((e) => !e.especial && !e.soMembros);
    $('#evento-proximo-resumo').innerHTML = prox ? htmlEvento(prox) : '';
  };

  /* Agenda: calendário do mês */
  const agendaEstado = { ano: core.deISO(HOJE).getFullYear(), mes: core.deISO(HOJE).getMonth(), dia: null };
  render.agenda = function () {
    const { ano, mes } = agendaEstado;
    const eventos = eventosMes(ano, mes);
    const porDia = {};
    eventos.forEach((e) => { (porDia[e.data] = porDia[e.data] || []).push(e); });
    const comMidia = new Set(core.diasComMidia(midias));
    if (!agendaEstado.dia || core.deISO(agendaEstado.dia).getMonth() !== mes) {
      const doMes = eventos.filter((e) => e.data >= HOJE);
      agendaEstado.dia = core.deISO(HOJE).getMonth() === mes && core.deISO(HOJE).getFullYear() === ano
        ? (porDia[HOJE] ? HOJE : (doMes[0] || {}).data || HOJE)
        : (eventos[0] || {}).data || core.paraISO(new Date(ano, mes, 1, 12));
    }
    const nomeMes = core.MESES[mes];
    $('#titulo-mes').textContent = `${nomeMes.charAt(0).toUpperCase()}${nomeMes.slice(1)} de ${ano}`;
    $('#cal-grade').innerHTML = core.gradeDoMes(ano, mes).map((semana) =>
      `<div class="cal-linha" role="row">${semana.map((d) => {
        const evs = porDia[d.data] || [];
        const midia = comMidia.has(d.data);
        const pontos = evs.slice(0, midia ? 2 : 3).map((e) => `<i class="ponto${e.especial ? ' ponto-esp' : ''}"></i>`).join('') +
          (midia ? '<i class="anel"></i>' : '');
        const rotulo = `${core.dataLonga(d.data)}${evs.length ? `, ${evs.length} ${evs.length === 1 ? 'evento' : 'eventos'}` : ', sem eventos'}` +
          (midia ? ', com suas fotos e vídeos' : '');
        const cls = ['dia-cal', d.doMes ? '' : 'fora', d.data === HOJE ? 'hoje' : '', midia ? 'tem-midia' : ''].join(' ').replace(/\s+/g, ' ').trim();
        return `<button type="button" role="gridcell" class="${cls}" data-dia="${d.data}" aria-selected="${d.data === agendaEstado.dia}" aria-label="${rotulo}">` +
          `<span>${d.dia}</span><span class="pontos-dia" aria-hidden="true">${pontos}</span></button>`;
      }).join('')}</div>`).join('');
    const doDia = porDia[agendaEstado.dia] || [];
    $('#titulo-dia').textContent = `Em ${core.dataLonga(agendaEstado.dia)}`;
    $('#eventos-dia').innerHTML = doDia.length ? doDia.map(htmlEvento).join('') : '<li class="vazio">Nenhum evento neste dia.</li>';
    const midiasDia = midiasDoDia(agendaEstado.dia);
    $('#midias-dia').hidden = !midiasDia.length;
    if (midiasDia.length) {
      const p = minhasPassagens().find((x) => x.data === agendaEstado.dia) || midiasDia[0];
      $('#midias-dia-resumo').textContent = `${p.culto} · ${core.resumoMidias(midiasDia)}`;
      $('#midias-dia-lista').outerHTML = htmlGradeMidia(midiasDia).replace('<ul class="grade-midia"', '<ul class="grade-midia" id="midias-dia-lista"');
    }
    $('#eventos-proximos').innerHTML = eventosDesde(HOJE, 2).filter((e) => e.data !== agendaEstado.dia).slice(0, 6).map(htmlEvento).join('');
  };

  /* Contribuir */
  const contribEstado = { tipo: 'oferta', missao: MISSOES[0].id };
  function codigoPixAtual() {
    const id = contribEstado.tipo === 'missoes' ? `missao${contribEstado.missao}` : contribEstado.tipo;
    return core.pixCopiaECola({ chave: CHAVE_PIX, nome: 'Igreja de Cristo Arena', cidade: 'Sumaré', identificador: id });
  }
  function nomeMissao() {
    return (MISSOES.find((m) => m.id === contribEstado.missao) || MISSOES[0]).nome;
  }
  render.contribuir = function () {
    const t = TIPOS[contribEstado.tipo];
    $$('input[name="tipo-oferta"]').forEach((r) => { r.checked = r.value === contribEstado.tipo; });
    $('#lista-missoes').hidden = contribEstado.tipo !== 'missoes';
    $('#chips-missoes').innerHTML = MISSOES.map((m) =>
      `<label><input type="radio" name="missao" value="${m.id}"${m.id === contribEstado.missao ? ' checked' : ''}><span>${esc(m.nome)}</span></label>`).join('');
    $('#texto-tipo').textContent = contribEstado.tipo === 'missoes' ? `${t.texto} Você escolheu: ${nomeMissao()}.` : t.texto;
    $('#versiculo-tipo').textContent = t.versiculo;
    $('#contexto-tipo').textContent = t.contexto;
    $('#video-tipo').textContent = t.video;
    $('#rotulo-pix').textContent = contribEstado.tipo === 'missoes' ? `Missões · ${nomeMissao()}` : t.rotulo;
    $('#codigo-pix').textContent = codigoPixAtual();
  };
  function mensagemPix() {
    const t = TIPOS[contribEstado.tipo];
    const intro = contribEstado.tipo === 'missoes'
      ? `Oi, irmão(ã)! Estou contribuindo com a ${nomeMissao()}, da Igreja de Cristo Arena. Quer somar comigo? É só copiar o código abaixo e colar no app do banco, em "Pix Copia e Cola":`
      : t.msg;
    return `${intro}\n\n${codigoPixAtual()}`;
  }

  /* Primeira vez */
  render['primeira-vez'] = function () {
    const opcoes = eventosDesde(core.somarDias(HOJE, 1), 2).filter((e) => !e.soMembros).slice(0, 6);
    const marcado = ($('input[name="voltarei"]:checked') || {}).value;
    $('#opcoes-voltarei').innerHTML = opcoes.map((e) =>
      `<label><input type="radio" name="voltarei" value="${e.id}"${e.id === marcado ? ' checked' : ''}>` +
      `<span>${core.dataCurta(e.data)} · ${core.horaBonita(e.hora)} · ${esc(e.titulo)}</span></label>`).join('');
  };

  /* Ministérios */
  render.ministerios = function () {
    const membro = ehMembro();
    $('#lista-ministerios').innerHTML = MINISTERIOS.map((m, i) =>
      `<li class="item-linha"><div class="topo-item"><span class="ico-estandarte" aria-hidden="true"><img src="marca/estandarte-${i % 2 ? 'preto' : 'vermelho'}.webp" width="${i % 2 ? 104 : 119}" height="180" alt="" loading="lazy"></span>` +
      `<div><h3>${esc(m.nome)}</h3><p class="suave pequeno">${esc(m.desc)}</p></div></div>` +
      (membro
        ? `<button type="button" class="btn btn-p btn-sec js-fazer-parte" data-i="${i}" aria-expanded="false" aria-controls="fazer-${i}">Quero fazer parte</button>` +
          `<div class="opcoes-fazer" id="fazer-${i}" hidden>` +
          `<a class="btn btn-p" href="${linkWa(`Olá! Quero fazer parte do ministério de ${m.nome}.`)}" target="_blank" rel="noopener">Entrar no grupo da comunidade (WhatsApp)</a>` +
          `<button type="button" class="btn btn-p btn-sec js-form-ministerio" data-i="${i}">Preencher formulário curto</button></div>`
        : `<button type="button" class="btn btn-p btn-bloq js-quero-membro"><span class="cadeado" aria-hidden="true"></span> Disponível para membros</button>`) +
      '</li>').join('');
  };
  function htmlFormMinisterio(i) {
    const m = MINISTERIOS[i];
    return `<form class="form-curto" data-ministerio="${i}" novalidate>` +
      `<fieldset><legend>Quando você pode servir?</legend><div class="chips-radio">` +
      '<label><input type="radio" name="quando-m" value="domingo" checked><span>Domingo</span></label>' +
      '<label><input type="radio" name="quando-m" value="semana"><span>Durante a semana</span></label>' +
      '<label><input type="radio" name="quando-m" value="ambos"><span>Os dois</span></label></div></fieldset>' +
      `<fieldset><legend>Já serviu em ${esc(m.nome)} antes?</legend><div class="chips-radio">` +
      '<label><input type="radio" name="ja-serviu" value="sim"><span>Sim</span></label>' +
      '<label><input type="radio" name="ja-serviu" value="nao" checked><span>Não, quero aprender</span></label></div></fieldset>' +
      `<div class="campo"><label for="obs-m-${i}">Algo que a liderança deve saber? <span class="suave">(opcional)</span></label>` +
      `<textarea id="obs-m-${i}" maxlength="300"></textarea></div>` +
      '<button type="submit" class="btn btn-p">Enviar</button></form>';
  }

  /* Devocional */
  render.devocional = function () {
    const membro = ehMembro();
    $('#lista-salas').innerHTML = SALAS.map((s) =>
      `<li class="item-linha"><div class="topo-item"><span class="ico-c ico-marca" aria-hidden="true"><img src="marca/ichthys.webp" width="200" height="74" alt="" loading="lazy"></span>` +
      `<div><h3>${esc(s.nome)}</h3><p class="suave pequeno">${esc(s.onde)} · ${esc(s.hora)}</p></div></div>` +
      (membro
        ? `<button type="button" class="btn btn-p js-sala" data-sala="${esc(s.nome)}">Entrar na sala</button>`
        : '<button type="button" class="btn btn-p btn-bloq js-quero-membro"><span class="cadeado" aria-hidden="true"></span> Disponível para membros</button>') +
      '</li>').join('');
  };

  /* Contatos */
  render.contatos = function () {
    $('#lista-sedes').innerHTML = SEDES.map((s) =>
      `<li class="item-linha"><h3>${esc(s.nome)}</h3><p class="pequeno">${esc(s.end)} <span class="exemplo">exemplo</span></p>` +
      `<p class="suave pequeno">${esc(s.horarios)}</p>` +
      `<button type="button" class="btn btn-p btn-sec js-como-chegar" data-sede="${esc(s.nome)}">Como chegar</button></li>`).join('');
  };

  /* Passagens: cada selo tem um elemento da marca. */
  const IMG_SELO = {
    primeira: ['tocha', 72, 160], domingos: ['escudo', 104, 160], dez: ['elmo', 134, 160],
    levou: ['ramo-dourado', 200, 132], quarta: ['chi-rho', 126, 160],
  };
  function htmlImgSelo(id) {
    const [nome, w, h] = IMG_SELO[id] || IMG_SELO.primeira;
    return `<img src="marca/${nome}.webp" width="${w}" height="${h}" alt="" loading="lazy">`;
  }
  render.passagens = function () {
    const u = usuario();
    const lista = minhasPassagens().slice().sort((a, b) => (b.data + b.hora).localeCompare(a.data + a.hora));
    const nome = `${u.nome} ${u.sobrenome}`.trim();
    $('#contador-embarques').textContent = core.fraseEmbarques(lista.length);
    $('#sub-atalho-midias').textContent = carregandoMidias ? 'Carregando...' : core.fraseMidias(midias);
    $('#checkin-info').textContent = checkinHoje()
      ? 'Check-in de hoje feito. Volte no próximo culto para a próxima passagem.'
      : 'Toque quando estiver no culto. Vale uma passagem por dia.';
    const extras = { levouAlguem: Object.keys(meusLevar()).length };
    $('#selos').innerHTML = core.selos(lista, extras, HOJE).map((s) =>
      `<li class="selo${s.conquistado ? ' ok' : ''}"><span class="medalha" aria-hidden="true">${htmlImgSelo(s.id)}` +
      `<span class="medalha-num">${s.conquistado ? '' : `${s.atual}/${s.meta}`}</span></span>` +
      `<b>${esc(s.nome)}</b><span class="pequeno">${s.conquistado ? 'Conquistado' : `Faltam ${s.meta - s.atual}`}</span></li>`).join('');
    if (!lista.length) {
      $('#pilha-bilhetes').innerHTML = '<p class="vazio">Sua primeira passagem aparece aqui depois do check-in.</p>';
      return;
    }
    const [ultimo, ...antigos] = lista;
    $('#pilha-bilhetes').innerHTML = htmlBilhete(ultimo, nome, false) +
      `<button type="button" class="btn btn-sec btn-bloco js-abrir-add add-depois" data-data="${ultimo.data}">${ICO_CAMERA}Adicionar foto ou vídeo deste culto</button>` +
      (antigos.length
        ? `<ul class="bilhetes-antigos" aria-label="Passagens anteriores">${antigos.map((p) => {
          const resumo = core.resumoMidias(midiasDoDia(p.data));
          return `<li class="canhoto"><span><b>${esc(p.culto)}</b>${core.dataCurta(p.data)} · ${core.horaBonita(p.hora)}` +
            `${resumo ? `<span class="canhoto-midia">${esc(resumo)}</span>` : ''}</span>` +
            `<span class="canhoto-dir"><code>${esc(p.numero)}</code>` +
            `<button type="button" class="btn btn-sec btn-p js-abrir-add" data-data="${p.data}" aria-label="Adicionar foto ou vídeo do ${esc(p.culto)}, ${core.dataLonga(p.data)}">${ICO_CAMERA}Foto</button></span></li>`;
        }).join('')}</ul>`
        : '');
  };

  /* Minhas mídias */
  render.midias = function () {
    $$('[data-privacidade]').forEach((el) => { el.innerHTML = htmlPrivacidade(); });
    if (carregandoMidias) {
      $('#contador-midias').textContent = 'Carregando suas fotos...';
      $('#midias-acao').innerHTML = '';
      $('#grupos-midia').innerHTML = '';
      return;
    }
    const passagens = minhasPassagens();
    const ultima = passagens.slice().sort((a, b) => b.data.localeCompare(a.data))[0];
    $('#contador-midias').textContent = core.fraseMidias(midias);
    $('#midias-acao').innerHTML = midias.length && ultima
      ? `<button type="button" class="btn btn-bloco js-abrir-add" data-data="${ultima.data}">${ICO_CAMERA}Adicionar foto ou vídeo</button>`
      : '';
    if (!midias.length) {
      $('#grupos-midia').innerHTML = '<div class="vazio-midia">' +
        '<svg viewBox="0 0 24 24" width="48" height="48" aria-hidden="true" focusable="false"><use href="#svg-camera"/></svg>' +
        '<p><b>Suas lembranças dos cultos aparecem aqui.</b></p>' +
        '<p class="pequeno suave">No próximo culto, toque em "Estou no culto" e adicione sua primeira foto. Também dá para guardar fotos dos cultos em que você já fez check-in.</p>' +
        (ultima
          ? `<button type="button" class="btn btn-bloco js-abrir-add" data-data="${ultima.data}">${ICO_CAMERA}Adicionar a primeira foto</button>`
          : '<a class="btn btn-bloco" href="#/passagens">Fazer check-in</a>') +
        '</div>';
      return;
    }
    $('#grupos-midia').innerHTML = core.agruparPorCulto(midias, passagens).map((g) =>
      `<section class="grupo-midia" aria-label="${esc(g.culto)}, ${core.dataLonga(g.data)}">` +
      `<div class="grupo-topo"><div><h2 class="h2-menor">${esc(g.culto)}</h2>` +
      `<p class="pequeno suave">${core.dataCurta(g.data)}${g.hora ? ` · ${core.horaBonita(g.hora)}` : ''}${g.numero ? ` · <code class="sem-quebra">${esc(g.numero)}</code>` : ''}</p></div>` +
      `<span class="status-v">${esc(g.resumo)}</span></div>` +
      `${htmlGradeMidia(g.itens)}` +
      `<button type="button" class="link-seta pequeno js-abrir-add" data-data="${g.data}">Adicionar mais deste culto</button></section>`).join('');
  };

  /* Visão da equipe */
  function visitantesTodos() {
    const exemplo = VISITANTES_EXEMPLO.map((v) => ({ nome: v.nome, visitas: v.visitas.map((d) => core.somarDias(HOJE, d)), exemplo: true }));
    const locais = Object.values(dados.contas).filter((c) => c.perfil === 'visitante').map((c) => {
      const datas = new Set([c.criadoEm, ...(dados.passagens[c.email] || []).map((p) => p.data)]);
      return { nome: `${c.nome} ${c.sobrenome}`.trim(), visitas: [...datas], voce: c.email === emailSessao() };
    });
    return locais.concat(exemplo).map((v) => ({ ...v, ...core.statusVisitante(v.visitas, HOJE) }));
  }
  render.equipe = function () {
    const liberado = lerJSON(sessionStorage, 'arena3-equipe', false);
    $('#equipe-portao').hidden = liberado;
    $('#equipe-conteudo').hidden = !liberado;
    if (!liberado) return;

    const vis = visitantesTodos();
    $('#eq-resumo-visitantes').innerHTML =
      `<li><b>${vis.length}</b>visitantes</li><li><b>${vis.filter((v) => v.status === 'voltou').length}</b>voltaram</li>` +
      `<li><b>${vis.filter((v) => v.status === 'sumiu').length}</b>sumiram</li>`;
    $('#eq-visitantes').innerHTML = vis.map((v) =>
      `<li class="pessoa"><div class="pessoa-topo"><b>${esc(v.nome)}${v.voce ? '<span class="voce">você</span>' : ''}</b>` +
      `<span class="status-v ${v.status}">${esc(v.rotulo)}</span></div>` +
      `<dl><dt>1ª visita</dt><dd>${core.dataCurta(v.primeira)}</dd><dt>Voltou</dt><dd>${v.voltas} ${v.voltas === 1 ? 'vez' : 'vezes'}</dd>` +
      `<dt>Último culto</dt><dd>${core.dataCurta(v.ultima)}</dd></dl>` +
      `<a class="btn btn-p btn-sec" target="_blank" rel="noopener" href="${linkWa(`Oi, ${core.primeiroNome(v.nome)}! Aqui é da Igreja de Cristo Arena. Que alegria ter você com a gente. Podemos te ajudar em algo?`)}">Chamar no WhatsApp</a></li>`).join('');

    const voltarei = VOLTAREI_EXEMPLO.map((v) => ({ nome: v.nome, data: core.somarDias(HOJE, v.dias), culto: v.culto, hora: v.hora }))
      .concat(dados.voltarei.map((v) => ({ ...v, voce: true })))
      .sort((a, b) => a.data.localeCompare(b.data));
    $('#eq-voltarei').innerHTML = voltarei.map((v) =>
      `<li class="pessoa"><div class="pessoa-topo"><b>${esc(v.nome)}${v.voce ? '<span class="voce">teste</span>' : ''}</b>` +
      `<span class="status-v">${core.dataCurta(v.data)}</span></div><p class="pequeno">${esc(v.culto)} · ${core.horaBonita(v.hora)}</p>` +
      `<a class="btn btn-p btn-sec" target="_blank" rel="noopener" href="${linkWa(`Oi, ${core.primeiroNome(v.nome)}! Aqui é o Pr. Leandro, da Arena. Lembrei de você: ${core.dataLonga(v.data)} tem ${v.culto}, às ${core.horaBonita(v.hora)}. Te esperamos!`)}">Reconvidar</a></li>`).join('');

    $('#eq-eventos tbody').innerHTML = eventosDesde(HOJE, 2).slice(0, 8).map((e) => {
      const c = contagem(e);
      return `<tr><td><b>${esc(e.titulo)}</b><br><span class="suave">${core.dataCurta(e.data)} · ${core.horaBonita(e.hora)}</span></td><td>${c.vou}</td><td>${c.levar}</td></tr>`;
    }).join('');

    const total = core.somarContagens(PEDIDOS_EXEMPLO, dados.pedidos);
    $('#contadores').innerHTML = core.TEMAS.map((t) => `<li><b>${total[t.id]}</b>${esc(t.rotulo)}</li>`).join('');
    $('#frase-pulpito').textContent = `"${core.fraseDoPulpito(total)}"`;

    const itens = dados.carona.map((c) => `<li class="pessoa"><div class="pessoa-topo"><b>${esc(c.nome)}</b><span class="status-v">Carona</span></div>` +
      `<p class="pequeno">Bairro: ${esc(c.bairro)} · ${esc(c.sede)}</p></li>`)
      .concat(dados.recados.map((r) => `<li class="pessoa"><div class="pessoa-topo"><b>${esc(r.nome)}</b><span class="status-v">Recado</span></div>` +
        `<p class="pequeno">${esc(r.texto)}</p></li>`));
    $('#eq-carona').innerHTML = itens.length ? itens.join('') : '<li class="vazio">Nenhum pedido de carona ou recado neste aparelho ainda. (Teste em "Primeira vez aqui".)</li>';
  };

  render.oracao = function () {
    if (!$('#temas-oracao').children.length) {
      $('#temas-oracao').innerHTML = core.TEMAS.map((t) =>
        `<label><input type="radio" name="tema" value="${t.id}"><span>${esc(t.rotulo)}</span></label>`).join('');
    }
  };

  /* ---------- Navegação (rotas com #/) ---------- */
  const TELAS = $$('[data-tela]').map((s) => s.dataset.tela);
  let telaAtual = null;
  let primeiraCarga = true;

  function renderizarAtual() {
    renderTopo();
    if (telaAtual && render[telaAtual]) render[telaAtual]();
  }

  function mostrarPasso(passo) {
    const painel = $('#painel-entrada');
    $$('[data-passo]', painel).forEach((p) => { p.hidden = p.dataset.passo !== passo; });
    painel.classList.toggle('formulario', passo !== 'botoes');
  }

  function rotear() {
    const partes = location.hash.replace(/^#\/?/, '').split('/');
    let tela = partes[0] || '';
    const sub = partes[1] || '';
    const u = usuario();

    /* Contribuir e Primeira vez abrem sem conta; o resto pede conta (regra em core.destinoRota). */
    const destino = core.destinoRota(tela, Boolean(u), TELAS);
    if (destino.redirecionar) {
      if (destino.guardar) gravarJSON(sessionStorage, 'arena3-depois', destino.guardar);
      location.replace(destino.redirecionar);
      return;
    }

    fecharDialogos();
    telaAtual = tela;
    $$('[data-tela]').forEach((s) => { s.hidden = s.dataset.tela !== tela; });
    const logado = Boolean(u);
    document.body.classList.toggle('na-entrada', tela === 'entrada');
    document.body.classList.toggle('sem-nav', !logado);
    $('#barra-topo').hidden = tela === 'entrada';
    $('#nav-inferior').hidden = !logado;
    $$('.nav-inferior [data-nav]').forEach((a) => {
      if (a.dataset.nav === tela) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });

    if (tela === 'entrada') mostrarPasso(['cadastro', 'login'].includes(sub) ? sub : 'botoes');
    carregarMidias();
    renderizarAtual();

    window.scrollTo(0, 0);
    if (!primeiraCarga) {
      const alvo = tela === 'entrada' && sub ? $(`[data-passo="${sub}"] h2`) : $(`[data-tela="${tela}"] h1`);
      if (alvo) alvo.focus({ preventScroll: true });
    }
    primeiraCarga = false;
  }

  function entrar(email, lembrar) {
    apagar(localStorage, CHAVE_SESSAO);
    apagar(sessionStorage, CHAVE_SESSAO);
    gravarJSON(lembrar ? localStorage : sessionStorage, CHAVE_SESSAO, email);
    const depois = lerJSON(sessionStorage, 'arena3-depois', null);
    apagar(sessionStorage, 'arena3-depois');
    location.hash = depois || '#/inicio';
    const u = usuario();
    avisar(u.perfil === 'membro' ? `Bem-vindo, ${u.nome}!` : `Bem-vindo, ${u.nome}! Que bom ter você aqui.`);
  }

  /* ---------- Cadastro e login (simulados) ---------- */
  function mostrarErros(form, erros) {
    ['nome', 'sobrenome', 'email', 'senha', 'perfil', 'termos'].forEach((campo) => {
      const p = document.getElementById(`erro-${campo}`);
      if (!p) return;
      p.hidden = !erros[campo];
      p.textContent = erros[campo] || '';
      $$(`[name="${campo}"]`, form).forEach((el) => {
        if (erros[campo]) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      });
    });
    const primeiro = ['nome', 'sobrenome', 'email', 'senha', 'perfil', 'termos'].find((c) => erros[c]);
    if (primeiro) $(`[name="${primeiro}"]`, form).focus();
  }

  function iniciarEntrada() {
    const formCad = $('#form-cadastro');
    let viaGoogle = false;

    /* O aviso de erro some assim que a pessoa corrige o campo. */
    formCad.addEventListener('input', (ev) => {
      const campo = ev.target.name;
      const p = document.getElementById(`erro-${campo}`);
      if (!p || p.hidden) return;
      p.hidden = true;
      $$(`[name="${campo}"]`, formCad).forEach((el) => el.removeAttribute('aria-invalid'));
    });

    $('#cad-google').addEventListener('click', () => {
      viaGoogle = true;
      formCad.nome.value = formCad.nome.value || 'Maria';
      formCad.sobrenome.value = formCad.sobrenome.value || 'Exemplo';
      formCad.email.value = 'maria.exemplo@gmail.com';
      $('#campo-senha').hidden = true;
      $('#cad-google-ok').hidden = false;
      $('input[name="perfil"]', formCad).focus();
    });

    formCad.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const d = {
        nome: formCad.nome.value.trim(),
        sobrenome: formCad.sobrenome.value.trim(),
        email: formCad.email.value.trim().toLowerCase(),
        senha: formCad.senha.value,
        perfil: (formCad.querySelector('input[name="perfil"]:checked') || {}).value,
        termos: formCad.termos.checked,
        google: viaGoogle,
      };
      const erros = core.validarCadastro(d);
      if (!erros.email && dados.contas[d.email]) erros.email = 'Este e-mail já tem conta. Toque em "Já tenho conta" lá embaixo.';
      mostrarErros(formCad, erros);
      if (Object.keys(erros).length) return;
      /* A senha nunca é guardada no protótipo. */
      dados.contas[d.email] = { nome: d.nome, sobrenome: d.sobrenome, email: d.email, perfil: d.perfil, google: viaGoogle, criadoEm: HOJE };
      salvar();
      const lembrar = formCad.lembrar.checked;
      formCad.reset();
      entrar(d.email, lembrar);
    });

    const formLogin = $('#form-login');
    function entrarComo(email, nome, sobrenome, lembrar) {
      if (!dados.contas[email]) {
        dados.contas[email] = { nome, sobrenome, email, perfil: 'membro', google: false, criadoEm: core.somarDias(HOJE, -120) };
        salvar();
      }
      entrar(email, lembrar);
    }
    $('#login-google').addEventListener('click', () => {
      entrarComo('maria.exemplo@gmail.com', 'Maria', 'Exemplo', formLogin.lembrar.checked);
    });
    formLogin.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const email = formLogin.email.value.trim().toLowerCase();
      const erro = $('#erro-login');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !formLogin.senha.value) {
        erro.textContent = 'Preencha o e-mail e a senha para entrar.';
        erro.hidden = false;
        formLogin.email.setAttribute('aria-invalid', 'true');
        formLogin.email.focus();
        return;
      }
      erro.hidden = true;
      formLogin.email.removeAttribute('aria-invalid');
      const prefixo = email.split('@')[0].split(/[._-]/)[0];
      entrarComo(email, prefixo.charAt(0).toUpperCase() + prefixo.slice(1), '', formLogin.lembrar.checked);
      formLogin.reset();
    });
  }

  /* ---------- Ligações de botões ---------- */
  let eventoDialogo = null;

  function iniciarCliques() {
    document.addEventListener('click', async (ev) => {
      const alvo = ev.target.closest('button, a');
      if (!alvo) {
        if (ev.target.tagName === 'DIALOG') {
          /* toque fora da folha (no fundo escuro) fecha */
          const r = ev.target.getBoundingClientRect();
          const fora = ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
          if (fora) ev.target.close();
        }
        return;
      }

      if (alvo.classList.contains('js-fechar')) { alvo.closest('dialog').close(); return; }
      if (alvo.classList.contains('js-olho')) {
        const campo = document.getElementById(alvo.getAttribute('aria-controls'));
        const mostrar = campo.type === 'password';
        campo.type = mostrar ? 'text' : 'password';
        alvo.textContent = mostrar ? 'Ocultar' : 'Mostrar';
        alvo.setAttribute('aria-pressed', String(mostrar));
        alvo.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
        return;
      }
      if (alvo.classList.contains('js-termos')) { abrirDialogo('dlg-termos'); return; }
      if (alvo.classList.contains('js-quero-membro')) { abrirDialogo('dlg-membro'); return; }
      if (alvo.classList.contains('js-checkin')) { fazerCheckin(); return; }
      if (alvo.classList.contains('js-ver-midia')) { abrirMidia(alvo.dataset.id); return; }
      if (alvo.classList.contains('js-abrir-add')) { abrirAdicionar(alvo.dataset.data); return; }
      if (alvo.classList.contains('js-remover-midia')) {
        const m = midias.find((x) => x.id === alvo.dataset.id);
        if (!m) return;
        await apagarMidia(m.id);
        atualizarMidiasNaTela();
        avisar(m.tipo === 'video' ? 'Vídeo removido.' : 'Foto removida.');
        return;
      }
      if (alvo.classList.contains('js-esqueci')) { avisar('Na versão real, chega um e-mail para criar uma senha nova.'); return; }
      if (alvo.classList.contains('js-em-breve')) { ev.preventDefault(); avisar('Link a definir: a Mídia informa o endereço certo.'); return; }
      if (alvo.classList.contains('js-sala')) { avisar(`Sala ${alvo.dataset.sala}: na versão real abre o link do grupo.`); return; }
      if (alvo.classList.contains('js-como-chegar')) { avisar(`${alvo.dataset.sede}: na versão real abre o Google Maps ou o Waze com o endereço.`); return; }

      const acao = alvo.dataset.acao;
      if (acao) {
        const evento = buscarEvento(alvo.dataset.ev);
        if (!evento) return;
        eventoDialogo = evento;
        const email = usuario().email;
        if (acao === 'vou') {
          dados.vou[email] = dados.vou[email] || {};
          const agora = !dados.vou[email][evento.id];
          if (agora) dados.vou[email][evento.id] = true; else delete dados.vou[email][evento.id];
          salvar();
          renderizarAtual();
          if (agora) {
            $('#vou-evento').textContent = `${evento.titulo} · ${core.dataLonga(evento.data)}, ${core.horaBonita(evento.hora)} · ${evento.local}`;
            $('#vou-previa').textContent = core.mensagemLembrete(usuario().nome, evento);
            abrirDialogo('dlg-vou');
          } else {
            avisar('Presença desmarcada.');
          }
        } else if (acao === 'agenda') {
          abrirAgenda(evento);
        } else if (acao === 'levar') {
          await levarAlguem(evento);
        }
      }
    });

    document.addEventListener('change', (ev) => {
      const campo = ev.target;
      if (campo.classList && campo.classList.contains('js-arquivo')) {
        const arquivos = Array.from(campo.files || []);
        const iso = campo.dataset.data;
        campo.value = '';
        adicionarArquivos(arquivos, iso);
      }
    });
    $('#add-culto').addEventListener('change', (ev) => {
      $('#add-midia-bloco').innerHTML = htmlBlocoMidia(ev.target.value);
    });
    $('#ver-anterior').addEventListener('click', () => passarMidia(-1));
    $('#ver-proximo').addEventListener('click', () => passarMidia(1));
    $('#ver-apagar').addEventListener('click', apagarAtual);
    const dlgVer = $('#dlg-ver-midia');
    dlgVer.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowLeft') passarMidia(-1);
      if (ev.key === 'ArrowRight') passarMidia(1);
    });
    dlgVer.addEventListener('close', () => { $('#ver-palco').innerHTML = ''; resetarApagar(); });
    $('#dlg-bilhete').addEventListener('close', () => { bilheteAtual = null; });

    $('#vou-agenda').addEventListener('click', () => { if (eventoDialogo) { $('#dlg-vou').close(); abrirAgenda(eventoDialogo); } });
    $('#vou-levar').addEventListener('click', async () => { if (eventoDialogo) { $('#dlg-vou').close(); await levarAlguem(eventoDialogo); } });
    $('#vou-ok').addEventListener('click', () => {
      const partes = [];
      if ($('#lembrete-wa').checked) partes.push('recado no WhatsApp no dia');
      if ($('#lembrete-notif').checked) partes.push('aviso 2 horas antes');
      avisar(partes.length ? `Combinado: ${partes.join(' e ')}.` : 'Presença confirmada, sem lembrete.');
    });
    $('#baixar-ics').addEventListener('click', () => {
      if (!eventoDialogo) return;
      baixarArquivo(`${core.slug(eventoDialogo.titulo)}-${eventoDialogo.data}.ics`, core.gerarICS(eventoDialogo), 'text/calendar;charset=utf-8');
      $('#dlg-agenda').close();
      avisar('Arquivo de agenda pronto. Abra para salvar no calendário do celular.');
    });
  }

  function abrirAgenda(evento) {
    eventoDialogo = evento;
    $('#agenda-evento').textContent = `${evento.titulo} · ${core.dataLonga(evento.data)}, ${core.horaBonita(evento.hora)}`;
    $('#link-google-agenda').href = core.linkGoogleAgenda(evento);
    abrirDialogo('dlg-agenda');
  }

  async function levarAlguem(evento) {
    const ok = await compartilhar(core.textoConvite(evento, URL_APP), `Convite: ${evento.titulo}`);
    if (!ok) return;
    const email = usuario().email;
    dados.levar[email] = dados.levar[email] || {};
    dados.levar[email][evento.id] = true;
    salvar();
    renderizarAtual();
    avisar('Convite pronto! Quem leva alguém ganha o selo "Levou alguém".');
  }

  /* ---------- Contribuir ---------- */
  function iniciarContribuir() {
    $$('input[name="tipo-oferta"]').forEach((r) => r.addEventListener('change', () => {
      contribEstado.tipo = r.value;
      render.contribuir();
    }));
    $('#chips-missoes').addEventListener('change', (ev) => {
      if (ev.target.name === 'missao') {
        contribEstado.missao = ev.target.value;
        render.contribuir();
        const atual = $(`#chips-missoes input[value="${contribEstado.missao}"]`);
        if (atual) atual.focus();
      }
    });
    let timer;
    const status = (msg) => {
      $('#status-pix').textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(() => { $('#status-pix').textContent = ''; }, 5000);
    };
    $('#abrir-banco').addEventListener('click', async () => {
      const ok = await copiarTexto(codigoPixAtual());
      if (ok) abrirDialogo('dlg-banco');
      else status('Não deu para copiar. Toque e segure no código para copiar.');
    });
    $('#copiar-chave').addEventListener('click', async () => {
      const ok = await copiarTexto(CHAVE_PIX);
      status(ok ? `Chave copiada: ${CHAVE_PIX}` : 'Não deu para copiar a chave.');
    });
    $('#compartilhar-pix').addEventListener('click', async () => {
      await compartilhar(mensagemPix(), 'Pix da Igreja de Cristo Arena');
    });
  }

  /* ---------- Primeira vez ---------- */
  function iniciarPrimeiraVez() {
    $('#form-recado').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const t = $('#recado-texto');
      const erro = $('#erro-recado');
      if (!t.value.trim()) {
        erro.hidden = false;
        t.setAttribute('aria-invalid', 'true');
        t.focus();
        return;
      }
      erro.hidden = true;
      t.removeAttribute('aria-invalid');
      const u = usuario();
      const nome = u ? `${u.nome} ${u.sobrenome}`.trim() : ($('#recado-nome').value.trim().slice(0, 40) || 'Sem nome (sem conta)');
      const tel = u ? '' : $('#recado-tel').value.replace(/\D/g, '').slice(0, 13);
      dados.recados.push({ nome, tel, texto: t.value.trim().slice(0, 500), criadoEm: HOJE });
      salvar();
      t.value = '';
      $('#status-recado').textContent = 'Mensagem enviada ao Pr. Leandro (simulado). Ele ou alguém da equipe vai te responder.';
    });

    const form = $('#form-voltarei');
    let escolhido = null;
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const u = usuario();
      const marcado = form.querySelector('input[name="voltarei"]:checked');
      const campoNome = $('#voltarei-nome');
      const nomeOk = Boolean(u) || Boolean(campoNome.value.trim());
      const tel = $('#voltarei-tel');
      const digitos = tel.value.replace(/\D/g, '');
      $('#erro-voltarei').hidden = Boolean(marcado);
      $('#erro-voltarei-nome').hidden = nomeOk;
      if (nomeOk) campoNome.removeAttribute('aria-invalid'); else campoNome.setAttribute('aria-invalid', 'true');
      const telOk = core.telefoneValido(digitos);
      $('#erro-tel').hidden = telOk;
      if (telOk) tel.removeAttribute('aria-invalid'); else tel.setAttribute('aria-invalid', 'true');
      if (!marcado) { form.querySelector('input[name="voltarei"]').focus(); return; }
      if (!nomeOk) { campoNome.focus(); return; }
      if (!telOk) { tel.focus(); return; }
      escolhido = buscarEvento(marcado.value);
      const quem = u ? u.email : `tel:${digitos}`;
      const nome = u ? `${u.nome} ${u.sobrenome}`.trim() : campoNome.value.trim().slice(0, 40);
      dados.voltarei = dados.voltarei.filter((v) => v.email !== quem);
      dados.voltarei.push({ email: quem, nome, data: escolhido.data, culto: escolhido.titulo, hora: escolhido.hora, tel: digitos, criadoEm: HOJE });
      salvar();
      form.hidden = true;
      const ok = $('#ok-voltarei');
      $('#ok-voltarei-titulo').textContent = 'Combinado! Te esperamos.';
      $('#ok-voltarei-texto').textContent = `${core.dataLonga(escolhido.data)}, às ${core.horaBonita(escolhido.hora)}, no ${escolhido.titulo}. ` +
        'O Pr. Leandro ou alguém da igreja vai te chamar no WhatsApp para lembrar.';
      ok.hidden = false;
      ok.focus();
    });
    $('#voltarei-agenda').addEventListener('click', () => { if (escolhido) abrirAgenda(escolhido); });
    $('#voltarei-trocar').addEventListener('click', () => {
      $('#ok-voltarei').hidden = true;
      form.hidden = false;
      const m = form.querySelector('input[name="voltarei"]:checked') || form.querySelector('input[name="voltarei"]');
      if (m) m.focus();
    });

    $('#form-carona').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const u = usuario();
      const b = $('#carona-bairro');
      const cNome = $('#carona-nome');
      const cTel = $('#carona-tel');
      const marcar = (campo, erroId, ok) => {
        $(erroId).hidden = ok;
        if (ok) campo.removeAttribute('aria-invalid'); else campo.setAttribute('aria-invalid', 'true');
        return ok;
      };
      /* Sem conta: nome e WhatsApp para a equipe combinar a carona. */
      const okNome = marcar(cNome, '#erro-carona-nome', Boolean(u) || Boolean(cNome.value.trim()));
      const okTel = marcar(cTel, '#erro-carona-tel', Boolean(u) || core.telefoneValido(cTel.value));
      const okBairro = marcar(b, '#erro-bairro', Boolean(b.value.trim()));
      if (!okNome) { cNome.focus(); return; }
      if (!okTel) { cTel.focus(); return; }
      if (!okBairro) { b.focus(); return; }
      dados.carona.push({
        nome: u ? `${u.nome} ${u.sobrenome}`.trim() : cNome.value.trim().slice(0, 40),
        tel: u ? '' : cTel.value.replace(/\D/g, '').slice(0, 13),
        bairro: b.value.trim().slice(0, 60), sede: $('#carona-sede').value, criadoEm: HOJE,
      });
      salvar();
      b.value = '';
      $('#status-carona').textContent = 'Pedido anotado (simulado). Vamos procurar alguém que mora perto de você.';
    });
  }

  /* ---------- Ministérios ---------- */
  function iniciarMinisterios() {
    const lista = $('#lista-ministerios');
    lista.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.js-fazer-parte, .js-form-ministerio');
      if (!btn) return;
      const i = Number(btn.dataset.i);
      if (btn.classList.contains('js-fazer-parte')) {
        const caixa = document.getElementById(`fazer-${i}`);
        caixa.hidden = !caixa.hidden;
        btn.setAttribute('aria-expanded', String(!caixa.hidden));
      } else {
        const caixa = document.getElementById(`fazer-${i}`);
        if (!caixa.querySelector('form')) caixa.insertAdjacentHTML('beforeend', htmlFormMinisterio(i));
        caixa.querySelector('input').focus();
      }
    });
    lista.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const form = ev.target;
      const m = MINISTERIOS[Number(form.dataset.ministerio)];
      form.outerHTML = `<p class="status" role="status">Recebido! A liderança de ${esc(m.nome)} vai falar com você.</p>`;
    });
  }

  /* ---------- Oração ---------- */
  function iniciarOracao() {
    const form = $('#form-oracao');
    const erro = $('#erro-tema');
    form.addEventListener('change', (ev) => { if (ev.target.name === 'tema') erro.hidden = true; });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const tema = form.querySelector('input[name="tema"]:checked');
      if (!tema) {
        erro.hidden = false;
        form.querySelector('input[name="tema"]').focus();
        return;
      }
      const quando = form.querySelector('input[name="quando"]:checked').value;
      if (quando === 'hoje') {
        dados.pedidos[tema.value] = (Number(dados.pedidos[tema.value]) || 0) + 1;
        salvar();
      }
      const nome = $('#anonimo').checked ? '' : usuario().nome;
      $('#confirmacao-texto').textContent = quando === 'hoje'
        ? `${nome ? nome + ', seu' : 'Seu'} pedido vai ser lembrado na oração do culto de hoje.`
        : `${nome ? nome + ', seu' : 'Seu'} pedido está com a equipe de intercessão durante a semana.`;
      form.hidden = true;
      const conf = $('#confirmacao-oracao');
      conf.hidden = false;
      conf.focus();
    });
    $('#novo-pedido').addEventListener('click', () => {
      form.reset();
      erro.hidden = true;
      $('#confirmacao-oracao').hidden = true;
      form.hidden = false;
      form.querySelector('input[name="tema"]').focus();
    });
  }

  /* ---------- Menu, agenda, passagens, contatos, equipe ---------- */
  let pedidoInstalar = null;
  function iniciarDiversos() {
    $('#abrir-menu').addEventListener('click', () => abrirDialogo('menu-volante'));
    $('#menu-volante').addEventListener('click', (ev) => {
      const a = ev.target.closest('a[href^="#/"]');
      if (a && a.getAttribute('href') === location.hash) $('#menu-volante').close();
    });
    $('#trocar-perfil').addEventListener('click', () => {
      const u = usuario();
      u.perfil = u.perfil === 'membro' ? 'visitante' : 'membro';
      salvar();
      renderizarAtual();
      avisar(`Agora você está vendo como ${u.perfil}.`);
    });
    $('#sair').addEventListener('click', () => {
      apagar(localStorage, CHAVE_SESSAO);
      apagar(sessionStorage, CHAVE_SESSAO);
      apagar(sessionStorage, 'arena3-equipe');
      fecharDialogos();
      location.hash = '#/entrada';
    });

    $('#cal-grade').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-dia]');
      if (!b) return;
      agendaEstado.dia = b.dataset.dia;
      const d = core.deISO(b.dataset.dia);
      agendaEstado.ano = d.getFullYear();
      agendaEstado.mes = d.getMonth();
      render.agenda();
      const novo = $(`#cal-grade [data-dia="${b.dataset.dia}"]`);
      if (novo) novo.focus();
    });
    const mudarMes = (n) => {
      const d = new Date(agendaEstado.ano, agendaEstado.mes + n, 1);
      agendaEstado.ano = d.getFullYear();
      agendaEstado.mes = d.getMonth();
      agendaEstado.dia = null;
      render.agenda();
    };
    $('#mes-anterior').addEventListener('click', () => mudarMes(-1));
    $('#mes-seguinte').addEventListener('click', () => mudarMes(1));

    $('#simular-passado').addEventListener('click', async () => {
      const u = usuario();
      const lista = minhasPassagens().slice();
      const datas = new Set(lista.map((p) => p.data));
      const hoje = core.deISO(HOJE);
      let domingo = core.somarDias(HOJE, -hoje.getDay() || -7);
      let criados = 0;
      const novos = [];
      while (criados < 3) {
        if (!datas.has(domingo)) {
          const p = { data: domingo, hora: '18:00', culto: 'Culto de Celebração', numero: '' };
          lista.push(p);
          novos.push(p);
          criados += 1;
        }
        domingo = core.somarDias(domingo, -7);
      }
      lista.sort((a, b) => a.data.localeCompare(b.data)).forEach((p, i) => { p.numero = core.numeroBilhete(p.data, i + 1); });
      dados.passagens[u.email] = lista;
      salvar();
      renderizarAtual();
      /* Fotos de exemplo (blocos cinza) para a agenda já mostrar o anel nos dias com mídia. */
      try {
        for (let k = 0; k < novos.length; k += 1) {
          const p = novos[k];
          for (let n = 0; n < [2, 1, 3][k]; n += 1) {
            const foto = await fotoExemplo(p, n);
            await guardarMidia({
              id: novoId(), email: u.email, data: p.data, culto: p.culto, numero: p.numero, hora: p.hora,
              tipo: 'foto', nome: `exemplo-${n + 1}.jpg`, tamanho: foto.blob.size, exemplo: true,
              criadoEm: `${p.data}T19:0${n}:00.000Z`, ...foto,
            });
          }
        }
      } catch (e) { /* sem fotos de exemplo: os bilhetes continuam */ }
      atualizarMidiasNaTela();
      avisar('3 domingos passados adicionados, com fotos de exemplo.');
    });

    window.addEventListener('beforeinstallprompt', (ev) => {
      ev.preventDefault();
      pedidoInstalar = ev;
    });
    $('#guardar-link').addEventListener('click', async () => {
      if (pedidoInstalar) {
        pedidoInstalar.prompt();
        try { await pedidoInstalar.userChoice; } catch (e) { /* nada */ }
        pedidoInstalar = null;
        return;
      }
      abrirDialogo('dlg-instalar');
    });
    $('#compartilhar-frase').addEventListener('click', async () => {
      const ok = await compartilhar(core.textoFrase(core.fraseDoDia(FRASES, HOJE), URL_APP), 'Frase do dia');
      if (ok) avisar('Frase pronta para compartilhar.');
    });
    $('#compartilhar-link').addEventListener('click', () => {
      compartilhar(`Conheça a Igreja de Cristo Arena: agenda, contribuição, pedidos de oração e muito mais num só lugar. ${URL_APP}`);
    });

    $('#entrar-equipe').addEventListener('click', () => {
      gravarJSON(sessionStorage, 'arena3-equipe', true);
      render.equipe();
    });
    $('#zerar-teste').addEventListener('click', async () => {
      const u = usuario();
      const conta = dados.contas[u.email];
      dados = VAZIO();
      dados.contas[u.email] = conta;
      salvar();
      Array.from(urls.keys()).forEach(soltarUrls);
      midias = [];
      try { await bancoLimpar(); } catch (e) { /* nada */ }
      renderizarAtual();
      avisar('Dados de teste apagados (sua conta de teste continua).');
    });

    $$('.js-wa').forEach((a) => {
      a.href = linkWa(a.dataset.msg);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }


  /* ---------- Vídeo de fundo da chamada "Você é um mártir?" ---------- */
  function iniciarVideoChamada() {
    const video = $('#chamada-video');
    if (!video) return;
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    const aplicar = () => {
      if (menosMovimento.matches) {
        video.removeAttribute('autoplay');
        video.pause();
        return;
      }
      const tentativa = video.play();
      if (tentativa && tentativa.catch) tentativa.catch(() => { /* sem autoplay: fica a capa */ });
    };
    aplicar();
    if (menosMovimento.addEventListener) menosMovimento.addEventListener('change', aplicar);
  }

  iniciarPaineis();
  iniciarEntrada();
  iniciarCliques();
  iniciarContribuir();
  iniciarPrimeiraVez();
  iniciarMinisterios();
  iniciarOracao();
  iniciarDiversos();
  iniciarVideoChamada();
  window.addEventListener('hashchange', rotear);
  rotear();
})();
