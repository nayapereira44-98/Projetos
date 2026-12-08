/* Comportamento da tela do wireframe. A lógica pura está em core.js. */
(function () {
  'use strict';

  const core = window.ArenaCore;
  const WHATSAPP_FICTICIO = '5500000000000';
  const CHAVE_PEDIDOS = 'arena-wireframe-pedidos';
  const CHAVE_NOTAS = 'arena-wireframe-notas';

  /* Contagem de exemplo que a equipe veria antes do culto. */
  const PEDIDOS_EXEMPLO = { familia: 5, saude: 3, financas: 2, libertacao: 1, gratidao: 2, outro: 0 };

  const TEXTOS_OFERTA = {
    dizimo: { rotulo: 'Dízimo', texto: 'O dízimo sustenta a casa: cuidado com as pessoas, a estrutura e quem serve todos os dias.' },
    oferta: { rotulo: 'Oferta', texto: 'Sua oferta sustenta o que Deus está fazendo aqui e além destas paredes.' },
    missoes: { rotulo: 'Missões', texto: 'Missões leva a mensagem para onde a igreja ainda não chegou.' },
  };

  const MINISTERIOS = ['Mídia', 'Louvor', 'Infantil', 'Recepção', 'Intercessão', 'Ação social'];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  /* ---------- utilidades ---------- */
  function ler(chave, padrao) {
    try {
      const v = localStorage.getItem(chave);
      return v === null ? padrao : JSON.parse(v);
    } catch (e) {
      return padrao;
    }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue sem salvar */ }
  }

  let timerToast;
  function avisar(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('visivel');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => t.classList.remove('visivel'), 3200);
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

  /* ---------- 2. Contribuir ---------- */
  function iniciarOferta() {
    $$('.chip[data-tipo]').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('.chip[data-tipo]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        const info = TEXTOS_OFERTA[chip.dataset.tipo];
        $('#texto-oferta').innerHTML = `${info.texto} <span class="exemplo">exemplo</span>`;
        $('#tipo-chave').textContent = info.rotulo;
      });
    });

    let timerStatus;
    $('#copiar-pix').addEventListener('click', async () => {
      const ok = await copiarTexto($('#chave-pix').textContent.trim());
      const status = $('#status-pix');
      status.textContent = ok ? 'Chave copiada! Agora cole no app do seu banco.' : 'Não deu para copiar. Toque e segure na chave para copiar.';
      clearTimeout(timerStatus);
      timerStatus = setTimeout(() => { status.textContent = ''; }, 5000);
    });

    $('#abrir-banco').addEventListener('click', () => {
      avisar('No site final, este botão usa Pix Copia-e-Cola ou QR dinâmico. A definir com a tesouraria.');
    });
  }

  /* ---------- 3. Manifesto ---------- */
  function iniciarManifesto() {
    const btn = $('#btn-manifesto');
    const area = $('#manifesto-completo');
    btn.addEventListener('click', () => {
      const abrir = area.hidden;
      area.hidden = !abrir;
      btn.setAttribute('aria-expanded', String(abrir));
      btn.textContent = abrir ? 'Fechar manifesto' : 'Ler manifesto completo';
    });
  }

  /* ---------- 4. Notícias e links de exemplo ---------- */
  function iniciarBotoesExemplo() {
    $$('.js-quero-ir').forEach((b) => b.addEventListener('click', () => {
      const marcado = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-pressed', String(!marcado));
      b.textContent = marcado ? 'Quero ir' : 'Vou! ✓';
      if (!marcado) avisar('Presença anotada (exemplo). No site final a equipe vê quantos vão.');
    }));
    $$('.js-agenda').forEach((b) => b.addEventListener('click', () => {
      avisar('No site final, salva o evento no calendário do celular.');
    }));
    $$('.js-em-breve').forEach((el) => el.addEventListener('click', (ev) => {
      ev.preventDefault();
      avisar('Link a definir: a Mídia informa o endereço certo.');
    }));
    $('#link-youtube').addEventListener('click', (ev) => {
      ev.preventDefault();
      avisar('No site final, abre o vídeo do último culto no YouTube.');
    });
    $$('[data-sala]').forEach((a) => a.addEventListener('click', (ev) => {
      ev.preventDefault();
      avisar(`Sala ${a.dataset.sala}: no site final abre o link do grupo.`);
    }));
    $$('.js-wa').forEach((a) => {
      a.href = core.linkWhatsApp(WHATSAPP_FICTICIO, a.dataset.msg);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  /* ---------- 7. Pedido de oração ---------- */
  function desenharTemas() {
    const caixa = $('#temas-oracao');
    caixa.innerHTML = core.TEMAS.map((t) =>
      `<label><input type="radio" name="tema" value="${t.id}"><span>${t.rotulo}</span></label>`
    ).join('');
  }

  function desenharEquipe() {
    const meus = ler(CHAVE_PEDIDOS, {});
    const total = core.somarContagens(PEDIDOS_EXEMPLO, meus);
    $('#contadores').innerHTML = core.TEMAS.map((t) =>
      `<li><b>${total[t.id]}</b>${t.rotulo}</li>`
    ).join('');
    $('#frase-pulpito').textContent = `"${core.fraseDoPulpito(total)}"`;
  }

  function iniciarOracao() {
    desenharTemas();
    desenharEquipe();

    const form = $('#form-oracao');
    const anonimo = $('#anonimo');
    const nome = $('#pedido-nome');
    const erro = $('#erro-tema');

    anonimo.addEventListener('change', () => {
      nome.disabled = anonimo.checked;
      nome.placeholder = anonimo.checked ? 'Desmarque “anônimo” para escrever' : 'Como podemos te chamar?';
      if (anonimo.checked) nome.value = '';
    });

    form.addEventListener('change', (ev) => {
      if (ev.target.name === 'tema') erro.hidden = true;
    });

    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const tema = form.querySelector('input[name="tema"]:checked');
      if (!tema) {
        erro.hidden = false;
        form.querySelector('input[name="tema"]').focus();
        return;
      }
      const quando = form.querySelector('input[name="quando"]:checked').value;
      const meus = ler(CHAVE_PEDIDOS, {});
      if (quando === 'hoje') {
        meus[tema.value] = (Number(meus[tema.value]) || 0) + 1;
        gravar(CHAVE_PEDIDOS, meus);
      }
      const primeiroNome = !anonimo.checked && nome.value.trim() ? nome.value.trim().split(/\s+/)[0] : '';
      $('#confirmacao-texto').textContent = quando === 'hoje'
        ? `${primeiroNome ? primeiroNome + ', seu' : 'Seu'} pedido vai ser lembrado na oração do culto de hoje.`
        : `${primeiroNome ? primeiroNome + ', seu' : 'Seu'} pedido está com a equipe de intercessão durante a semana.`;
      form.hidden = true;
      const conf = $('#confirmacao-oracao');
      conf.hidden = false;
      conf.focus();
      desenharEquipe();
    });

    $('#novo-pedido').addEventListener('click', () => {
      form.reset();
      nome.disabled = true;
      erro.hidden = true;
      $('#confirmacao-oracao').hidden = true;
      form.hidden = false;
      form.querySelector('input[name="tema"]').focus();
    });

    $('#zerar-pedidos').addEventListener('click', () => {
      gravar(CHAVE_PEDIDOS, {});
      desenharEquipe();
      avisar('Pedidos de teste zerados.');
    });
  }

  /* ---------- 9. Ministérios ---------- */
  function iniciarMinisterios() {
    $('#grade-ministerios').innerHTML = MINISTERIOS.map((m) => {
      const link = core.linkWhatsApp(WHATSAPP_FICTICIO, `Olá! Quero servir no Ministério de ${m}.`);
      return `<li><div class="ph ph-icone" aria-hidden="true">[ ]</div><h3>${m}</h3>` +
        `<a class="btn btn-p" href="${link}" target="_blank" rel="noopener">Quero servir</a></li>`;
    }).join('');
  }

  /* ---------- 12. Compartilhar ---------- */
  function iniciarCompartilhar() {
    $('#compartilhar').addEventListener('click', async () => {
      const dados = { title: 'Igreja de Cristo Arena', text: 'Olha o link da Arena:', url: location.href.split('#')[0] };
      if (navigator.share) {
        try { await navigator.share(dados); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      const ok = await copiarTexto(dados.url);
      avisar(ok ? 'Link copiado! Cole no WhatsApp para enviar.' : 'Não deu para copiar o link.');
    });
  }

  /* ---------- Notas do wireframe ---------- */
  function iniciarNotas() {
    const btn = $('#btn-notas');
    const aplicar = (ligado) => {
      document.body.classList.toggle('notas-on', ligado);
      btn.setAttribute('aria-pressed', String(ligado));
      btn.textContent = ligado ? 'Esconder notas' : 'Mostrar notas';
    };
    aplicar(Boolean(ler(CHAVE_NOTAS, false)));
    btn.addEventListener('click', () => {
      const ligado = !document.body.classList.contains('notas-on');
      aplicar(ligado);
      gravar(CHAVE_NOTAS, ligado);
    });
  }

  /* ---------- Navegação inferior ---------- */
  function iniciarNav() {
    const links = $$('.nav-inferior a');
    const alvos = links.map((a) => document.querySelector(a.getAttribute('href')));
    const marcar = () => {
      const linha = window.innerHeight * 0.35;
      let atual = 0;
      alvos.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= linha) atual = i; });
      links.forEach((a, i) => {
        a.classList.toggle('ativo', i === atual);
        if (i === atual) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    };
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  iniciarOferta();
  iniciarManifesto();
  iniciarBotoesExemplo();
  iniciarOracao();
  iniciarMinisterios();
  iniciarCompartilhar();
  iniciarNotas();
  iniciarNav();
})();
