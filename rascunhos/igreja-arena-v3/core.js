/* Lógica pura do link da cadeira v3 (testável sem navegador: node --test testes/core.test.cjs). */
(function (root) {
  'use strict';

  /* ---------- Datas ---------- */
  const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const DIAS_LONGOS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho',
    'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  const dois = (n) => String(n).padStart(2, '0');

  /* Date -> '2026-12-11' (horário local) */
  function paraISO(data) {
    return `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`;
  }
  /* '2026-12-11' -> Date local ao meio-dia (evita problemas de fuso) */
  function deISO(iso) {
    const [a, m, d] = String(iso).split('-').map(Number);
    return new Date(a, m - 1, d, 12);
  }
  function somarDias(iso, n) {
    const d = deISO(iso);
    d.setDate(d.getDate() + n);
    return paraISO(d);
  }
  function diasEntre(isoA, isoB) {
    return Math.round((deISO(isoB) - deISO(isoA)) / 86400000);
  }
  /* '2026-12-13' -> 'Dom, 13 dez' */
  function dataCurta(iso) {
    const d = deISO(iso);
    return `${DIAS_CURTOS[d.getDay()]}, ${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}`;
  }
  /* '2026-12-13' -> 'domingo, 13 de dezembro' */
  function dataLonga(iso) {
    const d = deISO(iso);
    return `${DIAS_LONGOS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
  }
  function horaBonita(hora) {
    const [h, m] = String(hora).split(':');
    return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`;
  }

  /* ---------- Agenda ---------- */
  const RECORRENTES = [
    { semana: 0, hora: '10:00', titulo: 'Culto da Família', local: 'Sede Sumaré', tag: 'Culto' },
    { semana: 0, hora: '18:00', titulo: 'Culto de Celebração', local: 'Sede Sumaré', tag: 'Culto' },
    { semana: 3, hora: '20:00', titulo: 'Culto de Oração', local: 'Sede Sumaré', tag: 'Culto' },
    { semana: 6, hora: '19:30', titulo: 'Culto de Jovens', local: 'Sede Campinas', tag: 'Jovens' },
  ];

  function slug(texto) {
    return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  /* Número estável a partir de um texto (para contagens de exemplo). */
  function hash(texto) {
    let h = 2166136261;
    for (let i = 0; i < texto.length; i += 1) {
      h ^= texto.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function contagemBase(id) {
    const h = hash(id);
    return { vou: 14 + (h % 47), levar: 2 + ((h >>> 8) % 12) };
  }

  /* Todos os eventos de um mês: cultos fixos + especiais (lista com data). */
  function eventosDoMes(ano, mes, especiais) {
    const lista = [];
    const ultimo = new Date(ano, mes + 1, 0).getDate();
    for (let dia = 1; dia <= ultimo; dia += 1) {
      const d = new Date(ano, mes, dia, 12);
      const iso = paraISO(d);
      RECORRENTES.filter((r) => r.semana === d.getDay()).forEach((r) => {
        lista.push({ ...r, id: `${iso}-${slug(r.titulo)}`, data: iso, duracaoMin: 120 });
      });
    }
    (especiais || []).forEach((e) => {
      const d = deISO(e.data);
      if (d.getFullYear() === ano && d.getMonth() === mes) {
        lista.push({ duracaoMin: 120, ...e, id: e.id || `${e.data}-${slug(e.titulo)}`, especial: true });
      }
    });
    return lista.sort((a, b) => (a.data + a.hora).localeCompare(b.data + b.hora));
  }

  /* Semanas do mês para o calendário (começa no domingo). */
  function gradeDoMes(ano, mes) {
    const primeiro = new Date(ano, mes, 1, 12);
    const inicio = new Date(ano, mes, 1 - primeiro.getDay(), 12);
    const semanas = [];
    const cursor = new Date(inicio);
    do {
      const semana = [];
      for (let i = 0; i < 7; i += 1) {
        semana.push({ data: paraISO(cursor), dia: cursor.getDate(), doMes: cursor.getMonth() === mes });
        cursor.setDate(cursor.getDate() + 1);
      }
      semanas.push(semana);
    } while (cursor.getMonth() === mes);
    return semanas;
  }

  /* Próximos eventos a partir de hoje (inclusive). */
  function proximos(eventos, hojeISO, n) {
    return eventos.filter((e) => e.data >= hojeISO).slice(0, n);
  }

  /* Texto de calendário (.ics), horário local de quem abre. */
  function escaparICS(t) {
    return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  }
  function carimbo(iso, hora, somaMin) {
    const [h, m] = hora.split(':').map(Number);
    const d = deISO(iso);
    d.setHours(h, m + (somaMin || 0), 0, 0);
    return `${d.getFullYear()}${dois(d.getMonth() + 1)}${dois(d.getDate())}T${dois(d.getHours())}${dois(d.getMinutes())}00`;
  }
  function gerarICS(evento, agora) {
    const quando = agora || new Date();
    const stamp = `${quando.getUTCFullYear()}${dois(quando.getUTCMonth() + 1)}${dois(quando.getUTCDate())}T` +
      `${dois(quando.getUTCHours())}${dois(quando.getUTCMinutes())}00Z`;
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Igreja de Cristo Arena//Prototipo//PT',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:${evento.id}@arena-prototipo`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${carimbo(evento.data, evento.hora)}`,
      `DTEND:${carimbo(evento.data, evento.hora, evento.duracaoMin || 120)}`,
      `SUMMARY:${escaparICS(evento.titulo + ' · Igreja de Cristo Arena')}`,
      `LOCATION:${escaparICS(evento.local || '')}`,
      `DESCRIPTION:${escaparICS('Te esperamos! Igreja de Cristo Arena.')}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT2H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escaparICS('Hoje tem ' + evento.titulo)}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n') + '\r\n';
  }

  function linkGoogleAgenda(evento) {
    const datas = `${carimbo(evento.data, evento.hora)}/${carimbo(evento.data, evento.hora, evento.duracaoMin || 120)}`;
    const p = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${evento.titulo} · Igreja de Cristo Arena`,
      dates: datas,
      details: 'Te esperamos!',
      location: evento.local || '',
      ctz: 'America/Sao_Paulo',
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
  }

  function primeiroNome(nome) {
    return String(nome || '').trim().split(/\s+/)[0] || '';
  }

  /* Recado do pastor no dia, para quem disse "Vou". */
  function mensagemLembrete(nome, evento) {
    const n = primeiroNome(nome);
    return `${n ? n + ', h' : 'H'}oje vai ser bênção! Vi que você disse que vai no ${evento.titulo}, ` +
      `às ${horaBonita(evento.hora)}. O Senhor te espera, até mais! Pr. Leandro`;
  }

  function textoConvite(evento, url) {
    return `Quero te levar comigo no ${evento.titulo} da Igreja de Cristo Arena, ${dataLonga(evento.data)}, ` +
      `às ${horaBonita(evento.hora)} (${evento.local}). Vamos juntos? ${url}`;
  }

  /* ---------- WhatsApp ---------- */
  function linkWhatsApp(numero, mensagem) {
    const so = String(numero || '').replace(/\D/g, '');
    return `https://wa.me/${so}?text=${encodeURIComponent(mensagem)}`;
  }

  /* ---------- Pix (BR Code "copia e cola" estático) ---------- */
  function semAcento(t) {
    return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function campoPix(id, valor) {
    return `${id}${dois(valor.length)}${valor}`;
  }
  /* CRC16/CCITT-FALSE, exigido no fim do código Pix. */
  function crc16(texto) {
    let crc = 0xFFFF;
    for (let i = 0; i < texto.length; i += 1) {
      crc ^= texto.charCodeAt(i) << 8;
      for (let b = 0; b < 8; b += 1) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }
  function pixCopiaECola({ chave, nome, cidade, identificador, valor }) {
    const conta = campoPix('00', 'br.gov.bcb.pix') + campoPix('01', chave);
    const txid = (slug(identificador || '***').replace(/-/g, '').toUpperCase().slice(0, 25)) || '***';
    let p = campoPix('00', '01') +
      campoPix('26', conta) +
      campoPix('52', '0000') +
      campoPix('53', '986');
    if (valor) p += campoPix('54', Number(valor).toFixed(2));
    p += campoPix('58', 'BR') +
      campoPix('59', semAcento(nome).toUpperCase().slice(0, 25)) +
      campoPix('60', semAcento(cidade).toUpperCase().slice(0, 15)) +
      campoPix('62', campoPix('05', txid)) +
      '6304';
    return p + crc16(p);
  }

  /* ---------- Passagens (check-in) ---------- */
  function cultoDoMomento(data) {
    const dia = data.getDay();
    const h = data.getHours();
    if (dia === 0) return h < 14 ? 'Culto da Família' : 'Culto de Celebração';
    if (dia === 3) return 'Culto de Oração';
    if (dia === 6) return 'Culto de Jovens';
    return 'Culto especial';
  }

  function numeroBilhete(iso, n) {
    return `ARN-${iso.replace(/-/g, '')}-${String(n).padStart(4, '0')}`;
  }

  /* Larguras das barras (1 a 3) do código de barras desenhado. */
  function barras(codigo) {
    const lista = [2, 1, 2];
    String(codigo).split('').forEach((c) => {
      const v = c.charCodeAt(0);
      lista.push(1 + (v % 3), 1 + ((v >> 2) % 2), 1 + ((v >> 1) % 3), 1);
    });
    lista.push(2, 1, 2);
    return lista;
  }

  /* Quantos domingos seguidos (do mais recente para trás) a pessoa veio. */
  function domingosSeguidos(datas, hojeISO) {
    const set = new Set(datas);
    const hoje = deISO(hojeISO);
    let domingo = somarDias(hojeISO, -hoje.getDay());
    if (!set.has(domingo) && domingo === hojeISO) domingo = somarDias(domingo, -7);
    let n = 0;
    while (set.has(domingo)) {
      n += 1;
      domingo = somarDias(domingo, -7);
    }
    return n;
  }

  function selos(passagens, extras, hojeISO) {
    const datas = passagens.map((p) => p.data);
    const total = passagens.length;
    const domingos = domingosSeguidos(datas, hojeISO);
    const levou = Number((extras || {}).levouAlguem) || 0;
    const quarta = datas.some((d) => deISO(d).getDay() === 3);
    return [
      { id: 'primeira', nome: 'Primeira passagem', meta: 1, atual: Math.min(total, 1) },
      { id: 'domingos', nome: '4 domingos seguidos', meta: 4, atual: Math.min(domingos, 4) },
      { id: 'dez', nome: '10 cultos', meta: 10, atual: Math.min(total, 10) },
      { id: 'levou', nome: 'Levou alguém', meta: 1, atual: Math.min(levou, 1) },
      { id: 'quarta', nome: 'Também na quarta', meta: 1, atual: quarta ? 1 : 0 },
    ].map((s) => ({ ...s, conquistado: s.atual >= s.meta }));
  }

  function fraseEmbarques(n) {
    if (n === 0) return 'Você ainda não embarcou. Faça o check-in no próximo culto.';
    if (n === 1) return 'Você já embarcou 1 vez.';
    return `Você já embarcou ${n} vezes.`;
  }

  /* ---------- Visitantes (visão da equipe) ---------- */
  function statusVisitante(visitas, hojeISO) {
    const ordenadas = [...visitas].sort();
    const primeira = ordenadas[0];
    const ultima = ordenadas[ordenadas.length - 1];
    const diasSemVir = diasEntre(ultima, hojeISO);
    const voltas = ordenadas.length - 1;
    let status = 'novo';
    let rotulo = 'Primeira visita';
    if (diasSemVir > 21) {
      status = 'sumiu';
      rotulo = `Sumiu há ${diasSemVir} dias`;
    } else if (voltas > 0) {
      status = 'voltou';
      rotulo = `Voltou ${voltas} ${voltas === 1 ? 'vez' : 'vezes'}`;
    }
    return { primeira, ultima, voltas, diasSemVir, status, rotulo };
  }

  /* ---------- Pedido de oração (da v1) ---------- */
  const TEMAS = [
    { id: 'saude', rotulo: 'Saúde/Enfermidade', frase: 'por enfermidade' },
    { id: 'familia', rotulo: 'Família', frase: 'por família' },
    { id: 'financas', rotulo: 'Finanças/Trabalho', frase: 'por finanças e trabalho' },
    { id: 'libertacao', rotulo: 'Libertação', frase: 'por libertação' },
    { id: 'gratidao', rotulo: 'Gratidão', frase: 'de gratidão' },
    { id: 'outro', rotulo: 'Outro', frase: 'de outros temas' },
  ];
  function somarContagens(base, extra) {
    const total = {};
    TEMAS.forEach((t) => {
      total[t.id] = (Number(base[t.id]) || 0) + (Number(extra[t.id]) || 0);
    });
    return total;
  }
  function fraseDoPulpito(contagens) {
    const partes = TEMAS
      .map((t) => ({ n: Number(contagens[t.id]) || 0, frase: t.frase }))
      .filter((p) => p.n > 0)
      .sort((a, b) => b.n - a.n)
      .map((p) => `${p.n} ${p.n === 1 ? 'pedido' : 'pedidos'} ${p.frase}`);
    if (partes.length === 0) return 'Ainda não chegaram pedidos para hoje.';
    const lista = partes.length === 1
      ? partes[0]
      : `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}`;
    return `Hoje temos ${lista}.`;
  }

  /* ---------- Cadastro ---------- */
  function validarCadastro(d) {
    const erros = {};
    if (!String(d.nome || '').trim()) erros.nome = 'Escreva seu nome.';
    if (!String(d.sobrenome || '').trim()) erros.sobrenome = 'Escreva seu sobrenome.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.email || '').trim())) erros.email = 'Confira o e-mail (exemplo: nome@gmail.com).';
    if (!d.google && String(d.senha || '').length < 6) erros.senha = 'A senha precisa ter pelo menos 6 letras ou números.';
    if (d.perfil !== 'membro' && d.perfil !== 'visitante') erros.perfil = 'Escolha se você é membro ou visitante.';
    if (!d.termos) erros.termos = 'Para continuar, aceite os termos de uso.';
    return erros;
  }

  /* ---------- Rotas: o que abre sem conta ---------- */
  /* Quem escaneia a cadeira só para ofertar ou porque é a primeira vez não esbarra em cadastro. */
  const ROTAS_ABERTAS = ['contribuir', 'primeira-vez'];

  /* Decide a tela a mostrar. Devolve { tela } ou { redirecionar, guardar }. */
  function destinoRota(tela, logado, telas) {
    const existe = (telas || []).includes(tela);
    if (!logado) {
      if (tela === 'entrada') return { tela };
      if (ROTAS_ABERTAS.includes(tela) && existe) return { tela };
      return { redirecionar: '#/entrada', guardar: existe ? `#/${tela}` : null };
    }
    if (tela === 'entrada' || !existe) return { redirecionar: '#/inicio', guardar: null };
    return { tela };
  }

  /* ---------- Telefone ---------- */
  function telefoneValido(texto) {
    const d = String(texto || '').replace(/\D/g, '');
    return d.length >= 10 && d.length <= 13;
  }

  /* ---------- Frase do dia ---------- */
  /* Mesma frase o dia inteiro; troca no dia seguinte (a Mídia publica a lista). */
  function fraseDoDia(frases, iso) {
    if (!frases || !frases.length) return '';
    const dias = Math.floor(deISO(iso).getTime() / 86400000);
    return frases[((dias % frases.length) + frases.length) % frases.length];
  }
  function textoFrase(frase, url) {
    return `"${frase}"\n\nFrase do dia · Igreja de Cristo Arena\n${url}`;
  }

  /* ---------- Minhas mídias (fotos e vídeos do culto) ---------- */
  /* Limites do protótipo: foto reduzida a 1600 px no lado maior; vídeo até 60 s e 50 MB. */
  const LIMITES_MIDIA = {
    videoSegundos: 60,
    videoBytes: 50 * 1024 * 1024,
    fotoBytes: 30 * 1024 * 1024,
    ladoFoto: 1600,
    ladoMini: 360,
  };

  function tipoMidia(mime) {
    const m = String(mime || '').toLowerCase();
    if (m.startsWith('image/')) return 'foto';
    if (m.startsWith('video/')) return 'video';
    return null;
  }

  /* 52428800 -> '50 MB'; 900000 -> '879 KB' */
  function tamanhoBonito(bytes) {
    const n = Number(bytes) || 0;
    if (n >= 1024 * 1024) return `${Math.round(n / (1024 * 1024))} MB`;
    return `${Math.max(1, Math.round(n / 1024))} KB`;
  }

  /* 92 -> '1 min 32 s'; 45 -> '45 s'; 120 -> '2 min' */
  function duracaoBonita(segundos) {
    const s = Math.round(Number(segundos) || 0);
    const min = Math.floor(s / 60);
    const resto = s % 60;
    if (!min) return `${resto} s`;
    return resto ? `${min} min ${resto} s` : `${min} min`;
  }

  /* 92 -> '1:32' (no canto da miniatura do vídeo) */
  function duracaoCurta(segundos) {
    const s = Math.round(Number(segundos) || 0);
    return `${Math.floor(s / 60)}:${dois(s % 60)}`;
  }

  /* Confere tipo, tamanho e (para vídeo) duração. A duração pode vir depois, ao ler o vídeo. */
  function validarMidia({ mime, tamanho, duracao }) {
    const tipo = tipoMidia(mime);
    const L = LIMITES_MIDIA;
    if (!tipo) return { ok: false, erro: 'Esse arquivo não é foto nem vídeo. Escolha uma foto ou um vídeo.' };
    if (tipo === 'foto' && tamanho > L.fotoBytes) {
      return { ok: false, tipo, erro: `Essa foto é grande demais (${tamanhoBonito(tamanho)}). Escolha outra foto.` };
    }
    if (tipo === 'video' && tamanho > L.videoBytes) {
      return {
        ok: false, tipo,
        erro: `Esse vídeo tem ${tamanhoBonito(tamanho)}. O limite é ${tamanhoBonito(L.videoBytes)}: grave um vídeo mais curto ou corte este no celular.`,
      };
    }
    /* Meio segundo de folga: celular costuma gravar 60,2 s quando a pessoa para no 60. */
    if (tipo === 'video' && duracao !== undefined && duracao !== null && Number(duracao) > L.videoSegundos + 0.5) {
      return {
        ok: false, tipo,
        erro: `Esse vídeo tem ${duracaoBonita(duracao)}. Aqui cabem vídeos de até ${L.videoSegundos} segundos: corte o vídeo no celular e tente de novo.`,
      };
    }
    return { ok: true, tipo };
  }

  /* Medidas para reduzir a foto mantendo a proporção (nunca aumenta). */
  function medidasReduzidas(largura, altura, max) {
    const w = Number(largura) || 0;
    const h = Number(altura) || 0;
    const maior = Math.max(w, h);
    if (!maior || maior <= max) return { largura: w, altura: h };
    const f = max / maior;
    return { largura: Math.max(1, Math.round(w * f)), altura: Math.max(1, Math.round(h * f)) };
  }

  /* '3 fotos · 1 vídeo'; '' quando não há nada. */
  function resumoMidias(itens) {
    const fotos = (itens || []).filter((m) => m.tipo === 'foto').length;
    const videos = (itens || []).filter((m) => m.tipo === 'video').length;
    const partes = [];
    if (fotos) partes.push(`${fotos} ${fotos === 1 ? 'foto' : 'fotos'}`);
    if (videos) partes.push(`${videos} ${videos === 1 ? 'vídeo' : 'vídeos'}`);
    return partes.join(' · ');
  }

  /* Agrupa por culto (1 passagem por dia, então a data liga a mídia ao bilhete).
     Nome do culto e nº do bilhete vêm da passagem quando ela existe. Mais recente primeiro. */
  function agruparPorCulto(midias, passagens) {
    const porData = {};
    (passagens || []).forEach((p) => { porData[p.data] = p; });
    const grupos = {};
    (midias || []).forEach((m) => {
      if (!grupos[m.data]) {
        const p = porData[m.data] || {};
        grupos[m.data] = {
          data: m.data,
          culto: p.culto || m.culto || 'Culto',
          numero: p.numero || m.numero || '',
          hora: p.hora || m.hora || '',
          itens: [],
        };
      }
      grupos[m.data].itens.push(m);
    });
    return Object.values(grupos)
      .map((g) => ({
        ...g,
        itens: g.itens.slice().sort((a, b) => String(a.criadoEm).localeCompare(String(b.criadoEm))),
        resumo: resumoMidias(g.itens),
      }))
      .sort((a, b) => b.data.localeCompare(a.data));
  }

  /* Datas (sem repetir, em ordem) em que a pessoa guardou foto ou vídeo. */
  function diasComMidia(midias) {
    return Array.from(new Set((midias || []).map((m) => m.data))).sort();
  }

  /* '5 fotos · 2 vídeos em 3 cultos' */
  function fraseMidias(midias) {
    const lista = midias || [];
    if (!lista.length) return 'Nenhuma foto ou vídeo ainda.';
    const cultos = diasComMidia(lista).length;
    return `${resumoMidias(lista)} em ${cultos} ${cultos === 1 ? 'culto' : 'cultos'}`;
  }

  const api = {
    LIMITES_MIDIA, tipoMidia, tamanhoBonito, duracaoBonita, duracaoCurta, validarMidia, medidasReduzidas,
    resumoMidias, agruparPorCulto, diasComMidia, fraseMidias,
    ROTAS_ABERTAS, destinoRota, telefoneValido, fraseDoDia, textoFrase,
    DIAS_CURTOS, MESES, RECORRENTES, TEMAS,
    paraISO, deISO, somarDias, diasEntre, dataCurta, dataLonga, horaBonita, slug,
    contagemBase, eventosDoMes, gradeDoMes, proximos, gerarICS, linkGoogleAgenda,
    primeiroNome, mensagemLembrete, textoConvite, linkWhatsApp,
    crc16, pixCopiaECola, cultoDoMomento, numeroBilhete, barras, domingosSeguidos, selos, fraseEmbarques,
    statusVisitante, somarContagens, fraseDoPulpito, validarCadastro,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ArenaCore = api;
})(this);
