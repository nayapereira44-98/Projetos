/* Telas do app do membro. Cada tela devolve HTML; os botões usam data-acao (tratados em ACOES). */
import * as core from './core.js';
import * as D from './dados.js';
import { st, salvar, zerar, esc, avisar, copiar, baixar, ic, ph, EX, nota, cabecalho, qrSVG, barra, vazio, dataCurta, dataLonga } from './ui.js';

const hoje = () => core.dataISO(new Date());
const visitante = () => st().perfil === 'visitante';
const primeiroNome = () => (st().nome || D.USUARIO_DEMO.primeiroNome).split(' ')[0];
const nomeCompleto = () => st().nome || D.USUARIO_DEMO.nome;
const todosCheckins = () => [...D.CHECKINS_ANTERIORES, ...st().checkins];
const todosDevocionais = () => [...D.DEVOCIONAIS_LIDOS, ...st().devocionais];
const fezCheckinHoje = () => st().checkins.includes(hoje());
const leuHoje = () => st().devocionais.includes(hoje());

/* Estado só da tela (não precisa ser salvo). */
const ui = { passoEntrar: 'inicio', telefone: '', agendaFiltro: 'Todos', jornalAba: 'noticias', oracaoAba: 'pedir', oracaoEnviado: false, tipoOferta: 'oferta', pixValor: '', pagando: null, slide: -1, apagar: false, trocaAberta: '', fichaAberta: '', visitanteEnviado: false };

function proximoCulto(agora = new Date()) {
  const ops = D.CULTOS.map((c) => {
    const d = core.proximoDiaDaSemana(c.dia, agora);
    const [h, m] = c.hora.split(':').map(Number);
    d.setHours(h, m);
    if (d < agora - 2 * 3600000) d.setDate(d.getDate() + 7);
    return { ...c, quando: d };
  }).sort((a, b) => a.quando - b.quando);
  return ops[0];
}
function devocionalDeHoje() {
  const pub = st().publicados.filter((p) => p.tipo === 'devocional').pop();
  if (pub) return { id: 'pub', titulo: pub.titulo, ref: pub.ref || '', leitura: 'salmos-23', min: 3, texto: [pub.texto], oracao: '' };
  const n = Math.floor(Date.now() / 86400000) % D.DEVOCIONAIS.length;
  return D.DEVOCIONAIS[n];
}
function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}
function noticias() {
  const pub = st().publicados.filter((p) => p.tipo === 'noticia').map((p, i) => ({ id: `pub${i}`, tag: 'Novo', titulo: p.titulo, data: p.data, texto: p.texto }));
  return [...pub.reverse(), ...D.NOTICIAS];
}
function notificacoes() {
  const com = st().comunicados.map((c, i) => ({ id: `c${i}`, titulo: c.titulo, texto: c.texto, quando: 'agora', link: '#/notificacoes', para: c.para }));
  return [...com.reverse(), ...D.NOTIFICACOES];
}
export function naoLidas() {
  return notificacoes().filter((n) => !st().notificacoesLidas.includes(n.id)).length;
}
function escalasPendentes() {
  return D.MINHAS_ESCALAS.filter((e) => !st().escalas[e.id]);
}
function pedidoParaVisitante(texto) {
  return `<div class="card card-convite"><p>${esc(texto)}</p><a class="btn" href="#/entrar">Criar conta em 1 minuto</a></div>`;
}

/* ===================== TELAS ===================== */
export const TELAS = {};

TELAS.entrar = () => {
  if (ui.passoEntrar === 'codigo') {
    return `<div class="entrar">
      ${ph('[Logo]', 'ph-logo')}
      <h1 tabindex="-1">Digite o código</h1>
      <p class="suave">Mandamos 4 números para o WhatsApp ${esc(core.formatarTelefone(ui.telefone))}.</p>
      <form data-form="codigo" class="form" novalidate>
        <label class="label" for="codigo">Código</label>
        <input id="codigo" name="codigo" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="1234" class="campo-codigo">
        <p class="suave pequeno">Protótipo: qualquer código de 4 números funciona.</p>
        <p class="erro" id="erro-codigo" hidden>Digite os 4 números.</p>
        <button class="btn btn-bloco" type="submit">Entrar</button>
        <button class="link-seta" type="button" data-acao="voltar-entrar">Trocar número</button>
      </form>
      ${nota('entrar')}
    </div>`;
  }
  return `<div class="entrar">
    ${ph('[Foto do culto]', 'ph-capa-entrar')}
    ${ph('[Logo]', 'ph-logo')}
    <h1 tabindex="-1">Bem-vindo à Arena</h1>
    <p class="frase">Sua igreja no bolso: culto, devocional, oração e agenda.</p>
    <form data-form="telefone" class="form" novalidate>
      <label class="label" for="nome-entrar">Como podemos te chamar?</label>
      <input id="nome-entrar" name="nome" autocomplete="given-name" maxlength="40" placeholder="Seu nome">
      <label class="label" for="tel">Seu WhatsApp</label>
      <input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="(00) 90000-0000" value="${esc(ui.telefone)}">
      <p class="erro" id="erro-tel" hidden>Digite o WhatsApp com DDD.</p>
      <button class="btn btn-bloco" type="submit">Receber código no WhatsApp</button>
    </form>
    <div class="ou"><span>ou</span></div>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="entrar-visitante">Só quero dar uma olhada</button>
    <p class="suave pequeno centro">Sem CPF e sem senha. Você pode apagar sua conta quando quiser.</p>
    ${nota('entrar')}
  </div>`;
};

TELAS.inicio = () => {
  const c = proximoCulto();
  const dev = devocionalDeHoje();
  const semanas = core.semanasSeguidas(todosCheckins());
  const dias = core.diasSeguidos(todosDevocionais());
  const gam = st().config.conquistas;
  const pend = visitante() ? [] : escalasPendentes();
  const jorn = D.JORNADAS[0];
  const feitoJ = st().jornadas[jorn.id] ?? jorn.feito;
  const quandoTxt = c.quando.toLocaleDateString('pt-BR', { weekday: 'long' });
  const checkin = fezCheckinHoje()
    ? `<div class="checkin-ok">${ic('check')}<div><strong>Presença marcada!</strong><p>${gam ? `${semanas} ${semanas === 1 ? 'semana' : 'semanas'} seguidas. Que bom ter você aqui.` : 'Que bom ter você aqui.'}</p></div></div>`
    : `<button class="btn btn-claro btn-bloco btn-g" type="button" data-acao="checkin">${ic('check')} Estou no culto: marcar presença</button>`;

  return `
  <section class="ola">
    <p class="suave">${esc(dataLonga(hoje()))}</p>
    <h1 tabindex="-1">${saudacao()}, ${esc(visitante() ? 'que bom te ver' : primeiroNome())}!</h1>
  </section>
  ${nota('inicio')}
  ${visitante() ? `<a class="card card-destaque-borda" href="#/primeira-vez"><span class="rotulo">Primeira vez aqui?</span><strong class="t-g">Queremos te conhecer</strong><span class="suave">Deixe seu contato em 30 segundos ${ic('seta')}</span></a>` : ''}

  <section class="hero" aria-labelledby="t-culto">
    <span class="rotulo">Próximo culto</span>
    <h2 id="t-culto">${esc(c.nome)}</h2>
    <p class="hero-info">${esc(quandoTxt)} · ${esc(c.hora.replace(':00', 'h'))} · ${esc(c.local)}</p>
    ${checkin}
    ${gam && !visitante() ? `<p class="hero-rodape">${ic('fogo')} ${semanas} ${semanas === 1 ? 'semana seguida' : 'semanas seguidas'} · <a href="#/jornada">ver minha jornada</a></p>` : ''}
  </section>

  ${pend.length ? `<a class="card card-alerta" href="#/escalas"><strong>${ic('escala')} Você foi escalado(a)</strong><span>${esc(pend[0].ministerio)} · ${esc(pend[0].culto)}. Toque para confirmar.</span></a>` : ''}

  <section class="bloco" aria-labelledby="t-dev">
    <div class="bloco-cab"><h2 id="t-dev">Devocional de hoje</h2>${gam && dias ? `<span class="pilula">${ic('fogo')} ${dias} ${dias === 1 ? 'dia' : 'dias'}</span>` : ''}</div>
    <a class="card card-link" href="#/biblia/devocional">
      <span class="rotulo">${esc(dev.ref)} · ${dev.min} min</span>
      <strong class="t-g">${esc(dev.titulo)}</strong>
      <span class="suave">${leuHoje() ? 'Lido hoje ✓' : 'Toque para ler'}</span>
    </a>
    <a class="card card-link card-fino" href="#/biblia/jornada/${jorn.id}">
      <span><strong>${esc(jorn.nome)}</strong><span class="suave pequeno"> · dia ${feitoJ + 1} de ${jorn.dias}</span></span>
      ${barra((feitoJ / jorn.dias) * 100, `Progresso da jornada ${jorn.nome}`)}
    </a>
  </section>

  <section class="bloco" aria-labelledby="t-atalhos">
    <h2 id="t-atalhos" class="sr">Atalhos</h2>
    <ul class="atalhos">
      <li><a href="#/oracao">${ic('oracao')}<span>Pedir oração</span></a></li>
      <li><a href="#/celula">${ic('casa')}<span>${visitante() ? 'Achar célula' : 'Minha célula'}</span></a></li>
      <li><a href="#/mensagens">${ic('play')}<span>Mensagens</span></a></li>
      <li><a href="#/kids">${ic('kids')}<span>Kids</span></a></li>
      <li><a href="#/jornal">${ic('jornal')}<span>Jornal</span></a></li>
      <li><a href="${visitante() ? '#/contato' : '#/carteirinha'}">${ic(visitante() ? 'contato' : 'cartao')}<span>${visitante() ? 'Contato' : 'Carteirinha'}</span></a></li>
    </ul>
  </section>

  <section class="bloco" aria-labelledby="t-avisos">
    <div class="bloco-cab"><h2 id="t-avisos">Avisos</h2><a class="link-seta" href="#/jornal">Ver jornal</a></div>
    <ul class="lista-cards">
      ${noticias().slice(0, 3).map((n) => `<li><a class="card card-link" href="#/jornal/${esc(n.id)}"><span class="tag">${esc(n.tag)}</span><strong>${esc(n.titulo)}</strong></a></li>`).join('')}
    </ul>
  </section>

  <section class="bloco" aria-labelledby="t-prox">
    <div class="bloco-cab"><h2 id="t-prox">Vem aí</h2><a class="link-seta" href="#/agenda">Agenda</a></div>
    <ul class="lista-agenda">${D.EVENTOS.slice(0, 3).map(itemEvento).join('')}</ul>
  </section>`;
};

function itemEvento(e) {
  const [, m, d] = e.data.split('-');
  const mes = new Date(2000, Number(m) - 1, 1).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  const insc = st().inscricoes[e.id];
  return `<li><a class="item-agenda" href="#/agenda/${e.id}">
    <span class="data-bloco"><b>${Number(d)}</b>${esc(mes)}</span>
    <span class="item-corpo"><strong>${esc(e.titulo)}</strong><span class="suave pequeno">${esc(e.hora.replace(':00', 'h'))} · ${esc(e.local)}</span>
    ${insc ? '<span class="selo">Inscrito ✓</span>' : e.inscricao ? `<span class="selo selo-claro">${e.inscricao.preco ? core.moeda(e.inscricao.preco) : 'Inscrição grátis'}</span>` : ''}</span>
    ${ic('seta')}</a></li>`;
}

TELAS.agenda = (p) => {
  if (p[1]) return telaEvento(p[1]);
  const tipos = ['Todos', 'Culto', 'Evento', 'Jovens', 'Kids', 'Curso'];
  const lista = D.EVENTOS.filter((e) => ui.agendaFiltro === 'Todos' || e.tipo === ui.agendaFiltro).sort((a, b) => a.data.localeCompare(b.data));
  return `${cabecalho('Agenda', { sub: 'Cultos, eventos e inscrições', chaveNota: 'agenda' })}
  <div class="chips-rolagem" role="group" aria-label="Filtrar agenda">
    ${tipos.map((t) => `<button type="button" class="chip" aria-pressed="${ui.agendaFiltro === t}" data-acao="filtro-agenda" data-v="${t}">${t}</button>`).join('')}
  </div>
  <section class="bloco"><h2>Toda semana</h2>
    <ul class="semana">${D.CULTOS.map((c) => `<li><span class="dia-sem">${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][c.dia]}<b>${c.hora.replace(':00', 'h')}</b></span><span><strong>${esc(c.nome)}</strong><span class="suave pequeno">${esc(c.local)}</span></span></li>`).join('')}</ul>
  </section>
  <section class="bloco"><h2>Próximos eventos ${EX}</h2>
    ${lista.length ? `<ul class="lista-agenda">${lista.map(itemEvento).join('')}</ul>` : vazio('Nada desse tipo por enquanto.')}
  </section>`;
};

function telaEvento(id) {
  const e = D.EVENTOS.find((x) => x.id === id);
  if (!e) return naoEncontrado();
  const insc = st().inscricoes[e.id];
  const pessoas = visitante() ? [primeiroNome()] : ['Eu', ...D.USUARIO_DEMO.familia.map((f) => f.nome.split(' ')[0])];
  let bloco = '';
  if (!e.inscricao) {
    bloco = '<div class="card"><strong>Não precisa de inscrição.</strong><p class="suave">É só chegar. Traga alguém!</p></div>';
  } else if (insc) {
    bloco = `<div class="card ingresso">
      <span class="rotulo">${insc.status === 'pago' ? 'Ingresso confirmado' : 'Inscrição confirmada'}</span>
      <strong class="t-g">${esc(e.titulo)}</strong>
      <p>${esc(insc.pessoas.join(', '))}</p>
      ${qrSVG(core.qrMatriz(`${e.id}-${insc.pessoas.join()}`), 'QR do ingresso (exemplo)')}
      <p class="suave pequeno">Mostre este QR na entrada. (QR de exemplo, não lê na câmera.)</p>
      <button class="btn btn-sec btn-bloco" type="button" data-acao="cancelar-inscricao" data-id="${e.id}">Cancelar inscrição</button>
    </div>`;
  } else if (ui.pagando && ui.pagando.id === e.id) {
    const total = e.inscricao.preco * ui.pagando.pessoas.length;
    const codigo = `00020126580014BR.GOV.BCB.PIX0136EXEMPLO-${e.id.toUpperCase()}5204000053039865406${total.toFixed(2)}5802BR6304ABCD`;
    bloco = `<div class="card">
      <span class="rotulo">Pagamento (simulado)</span>
      <strong class="t-g">${core.moeda(total)}</strong>
      <p class="suave">${ui.pagando.pessoas.length} ${ui.pagando.pessoas.length === 1 ? 'pessoa' : 'pessoas'}: ${esc(ui.pagando.pessoas.join(', '))}</p>
      <label class="label" for="pix-evento">Pix copia e cola</label>
      <textarea id="pix-evento" readonly rows="3" class="mono">${codigo}</textarea>
      <button class="btn btn-bloco" type="button" data-acao="copiar" data-texto="${codigo}">${ic('copiar')} Copiar código Pix</button>
      <button class="btn btn-sec btn-bloco" type="button" data-acao="simular-pagamento" data-id="${e.id}">Já paguei (simular confirmação)</button>
      <button class="link-seta" type="button" data-acao="cancelar-pagamento">Voltar</button>
      <p class="suave pequeno">No app real, a confirmação chega sozinha pelo Mercado Pago ou Stripe. O cartão nunca passa pelo app da igreja.</p>
    </div>`;
  } else {
    const v = e.inscricao;
    bloco = `<form class="card form" data-form="inscricao" data-id="${e.id}" novalidate>
      <span class="rotulo">Inscrição · ${v.preco ? `${core.moeda(v.preco)} por pessoa` : 'grátis'}</span>
      <p class="suave">${v.vagas - v.inscritos} vagas restantes</p>
      ${barra((v.inscritos / v.vagas) * 100, 'Vagas preenchidas')}
      <fieldset><legend>Quem vai?</legend>
        ${pessoas.map((n, i) => `<label class="check"><input type="checkbox" name="pessoa" value="${esc(n)}" ${i === 0 ? 'checked' : ''}> ${esc(n)}</label>`).join('')}
      </fieldset>
      <p class="erro" id="erro-insc" hidden>Marque pelo menos uma pessoa.</p>
      <button class="btn btn-bloco btn-g" type="submit">${v.preco ? 'Continuar para o pagamento' : 'Confirmar inscrição'}</button>
    </form>`;
  }
  return `${cabecalho(e.titulo, { voltar: '#/agenda', chaveNota: 'evento' })}
    ${ph('[Arte do evento]', 'ph-largo')}
    <ul class="info-lista">
      <li>${ic('agenda')}<span>${esc(dataLonga(e.data))} · ${esc(e.hora.replace(':00', 'h'))}</span></li>
      <li>${ic('casa')}<span>${esc(e.local)}</span></li>
    </ul>
    <p>${esc(e.resumo)} ${EX}</p>
    <div class="acoes-2">
      <button class="btn btn-sec" type="button" data-acao="ics" data-id="${e.id}">${ic('agenda')} Pôr na agenda</button>
      <button class="btn btn-sec" type="button" data-acao="compartilhar" data-texto="${esc(`${e.titulo} · ${dataCurta(e.data)}`)}">Convidar alguém</button>
    </div>
    ${bloco}`;
}

TELAS.jornal = (p) => {
  if (p[1]) {
    const n = noticias().find((x) => x.id === p[1]);
    if (!n) return naoEncontrado();
    return `${cabecalho(n.titulo, { voltar: '#/jornal' })}<span class="tag">${esc(n.tag)}</span> <span class="suave pequeno">${esc(dataCurta(n.data))}</span>
      ${ph('[Foto da notícia]', 'ph-largo')}<p class="texto-longo">${esc(n.texto)}</p>
      <button class="btn btn-sec btn-bloco" type="button" data-acao="compartilhar" data-texto="${esc(n.titulo)}">Compartilhar</button>`;
  }
  const aba = ui.jornalAba;
  const conteudo = aba === 'noticias'
    ? `<ul class="lista-noticias">${noticias().map((n) => `<li><a class="card-noticia" href="#/jornal/${esc(n.id)}">${ph('[Imagem]', 'ph-mini')}<span><span class="tag">${esc(n.tag)}</span><strong>${esc(n.titulo)}</strong><span class="suave pequeno">${esc(dataCurta(n.data))}</span></span></a></li>`).join('')}</ul>`
    : `<p class="suave pequeno">Postagens dos ministérios e de membros. Sem comentários: só reações, para ficar leve.</p>
      <ul class="feed">${D.POSTS.map(post).join('')}</ul>`;
  return `${cabecalho('Jornal da Arena', { sub: 'O que está acontecendo na igreja', chaveNota: 'jornal' })}
    <div class="abas" role="tablist">
      <button role="tab" type="button" aria-selected="${aba === 'noticias'}" data-acao="aba-jornal" data-v="noticias">Notícias</button>
      <button role="tab" type="button" aria-selected="${aba === 'comunidade'}" data-acao="aba-jornal" data-v="comunidade">Comunidade</button>
    </div>${conteudo}`;
};
const REACOES = [{ id: 'amem', nome: 'Amém' }, { id: 'orando', nome: 'Orando' }, { id: 'amei', nome: 'Amei' }];
function post(pp) {
  const minha = st().reacoes[pp.id];
  return `<li class="post">
    <div class="post-cab">${ph(pp.tipo === 'ministerio' ? '[Logo]' : '[Foto]', 'ph-avatar')}<div><strong>${esc(pp.autor)}</strong><span class="suave pequeno">${esc(pp.quando)}${pp.jornada ? ` · ${esc(pp.jornada)}` : ''}</span></div></div>
    <p>${esc(pp.texto)}</p>${pp.foto ? ph('[Foto da postagem]', 'ph-largo') : ''}
    <div class="reacoes" role="group" aria-label="Reagir">
      ${REACOES.map((r) => `<button type="button" class="reacao" aria-pressed="${minha === r.id}" data-acao="reagir" data-id="${pp.id}" data-v="${r.id}">${r.nome} <b>${pp.reacoes[r.id] + (minha === r.id ? 1 : 0)}</b></button>`).join('')}
    </div></li>`;
}

TELAS.biblia = (p) => {
  if (p[1] === 'devocional') return telaDevocional();
  if (p[1] === 'ler') return telaLer(p[2]);
  if (p[1] === 'plano') return telaPlano(D.PLANOS, p[2], 'planos', 'Plano de leitura');
  if (p[1] === 'jornada') return telaPlano(D.JORNADAS, p[2], 'jornadas', 'Jornada');
  const dev = devocionalDeHoje();
  const prog = (lista, chave) => lista.map((x) => {
    const f = st()[chave][x.id] ?? x.feito;
    return `<li><a class="card card-link" href="#/biblia/${chave === 'planos' ? 'plano' : 'jornada'}/${x.id}">
      <strong>${esc(x.nome)}</strong><span class="suave pequeno">${esc(x.desc)}</span>
      ${f ? `${barra((f / x.dias) * 100, `Progresso de ${x.nome}`)}<span class="pequeno">Dia ${f} de ${x.dias}</span>` : `<span class="pequeno link-falso">Começar ${ic('seta')}</span>`}
      ${x.participantes ? `<span class="suave pequeno">${x.participantes} pessoas da igreja nesta jornada</span>` : ''}
    </a></li>`;
  }).join('');
  return `${cabecalho('Bíblia e devocional', { sub: 'Um pouco da Palavra todo dia', chaveNota: 'biblia' })}
  <a class="hero hero-link" href="#/biblia/devocional">
    <span class="rotulo">Devocional de hoje · ${dev.min} min</span>
    <strong class="t-gg">${esc(dev.titulo)}</strong>
    <span>${esc(dev.ref)}</span>
    <span class="btn btn-claro">${leuHoje() ? 'Ler de novo' : 'Ler agora'}</span>
  </a>
  <section class="bloco"><h2>Jornadas da igreja</h2><p class="suave pequeno">Todo mundo junto, no mesmo ritmo.</p><ul class="lista-cards">${prog(D.JORNADAS, 'jornadas')}</ul></section>
  <section class="bloco"><h2>Planos de leitura</h2><ul class="lista-cards">${prog(D.PLANOS, 'planos')}</ul></section>
  <section class="bloco"><h2>Ler a Bíblia</h2>
    <p class="suave pequeno">Protótipo com alguns capítulos de exemplo (Almeida, domínio público).</p>
    <ul class="grade-cap">${D.BIBLIA.map((b) => `<li><a href="#/biblia/ler/${b.id}">${esc(b.livro)} ${b.cap}</a></li>`).join('')}</ul>
  </section>
  <section class="bloco"><h2>Salas de devocional ${EX}</h2>
    <ul class="lista-salas">${D.SALAS.map((s) => `<li class="sala">${ph('[ ]', 'ph-icone')}<div><strong>${esc(s.nome)}</strong><span class="suave pequeno">${esc(s.onde)} · ${esc(s.hora)}</span></div><button type="button" class="btn btn-p btn-sec" data-acao="aviso" data-texto="No app real, abre o grupo ${esc(s.nome)}.">Entrar</button></li>`).join('')}</ul>
  </section>`;
};

function telaDevocional() {
  const d = devocionalDeHoje();
  const dias = core.diasSeguidos(todosDevocionais());
  return `${cabecalho(d.titulo, { voltar: '#/biblia', sub: `${esc(d.ref)} · ${d.min} min de leitura` })}
  <article class="leitura">
    ${d.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
    ${d.oracao ? `<blockquote><strong>Oração:</strong> ${esc(d.oracao)}</blockquote>` : ''}
  </article>
  <a class="card card-link" href="#/biblia/ler/${d.leitura}"><strong>Ler ${esc(d.ref)} completo</strong><span class="suave pequeno">Abre o texto bíblico</span></a>
  ${leuHoje()
    ? `<div class="checkin-ok claro">${ic('check')}<div><strong>Lido hoje!</strong>${st().config.conquistas ? `<p>${dias} ${dias === 1 ? 'dia seguido' : 'dias seguidos'} na Palavra.</p>` : ''}</div></div>`
    : `<button class="btn btn-bloco btn-g" type="button" data-acao="ler-devocional">${ic('check')} Li o devocional de hoje</button>`}
  <button class="btn btn-sec btn-bloco" type="button" data-acao="compartilhar" data-texto="${esc(`${d.titulo} (${d.ref}) · devocional da Arena`)}">Mandar para alguém</button>`;
}

function telaLer(id) {
  const i = D.BIBLIA.findIndex((b) => b.id === id);
  if (i < 0) return naoEncontrado();
  const b = D.BIBLIA[i];
  const ant = D.BIBLIA[i - 1]; const prox = D.BIBLIA[i + 1];
  return `${cabecalho(`${b.livro} ${b.cap}`, { voltar: '#/biblia', chaveNota: 'ler' })}
  <p class="suave pequeno">Almeida (edição antiga, domínio público) · texto de exemplo</p>
  <ol class="versos">${b.versos.map((v) => `<li>${esc(v)}</li>`).join('')}</ol>
  <div class="acoes-2">
    ${ant ? `<a class="btn btn-sec" href="#/biblia/ler/${ant.id}">${ic('voltar')} ${esc(ant.livro)} ${ant.cap}</a>` : '<span></span>'}
    ${prox ? `<a class="btn btn-sec" href="#/biblia/ler/${prox.id}">${esc(prox.livro)} ${prox.cap} ${ic('seta')}</a>` : '<span></span>'}
  </div>
  <p class="suave pequeno">Letra pequena? Aumente em <a href="#/configuracoes">Configurações</a>.</p>`;
}

function telaPlano(lista, id, chave, tipo) {
  const x = lista.find((y) => y.id === id);
  if (!x) return naoEncontrado();
  const f = st()[chave][x.id] ?? x.feito;
  const temas = ['Gratidão', 'Família', 'Igreja', 'Cidade', 'Perdão', 'Direção', 'Saúde', 'Missões', 'Trabalho', 'Jovens', 'Kids', 'Liderança'];
  const mostrar = Array.from({ length: Math.min(x.dias, 10) }, (_, i) => i);
  return `${cabecalho(x.nome, { voltar: '#/biblia', sub: `${tipo} · ${x.dias} dias` })}
  <p>${esc(x.desc)}</p>
  ${barra((f / x.dias) * 100, `Progresso de ${x.nome}`)}
  <p class="pequeno"><strong>${f} de ${x.dias}</strong> dias concluídos</p>
  ${f < x.dias ? `<div class="card"><span class="rotulo">Dia ${f + 1}</span><strong class="t-g">${chave === 'jornadas' ? `Orar por: ${temas[f % temas.length]}` : `Leitura do dia ${f + 1}`}</strong><p class="suave">[Versículo e texto curto do dia] ${EX}</p>
    <button class="btn btn-bloco" type="button" data-acao="concluir-dia" data-chave="${chave}" data-id="${x.id}">${ic('check')} Concluí o dia ${f + 1}</button></div>`
    : '<div class="checkin-ok claro"><strong>Concluído! Parabéns.</strong></div>'}
  <h2 class="mt">Dias</h2>
  <ol class="dias">${mostrar.map((i) => `<li class="${i < f ? 'feito' : i === f ? 'atual' : ''}"><span>Dia ${i + 1}</span>${i < f ? ic('check') : ''}</li>`).join('')}${x.dias > 10 ? `<li class="suave">+ ${x.dias - 10} dias</li>` : ''}</ol>`;
}

TELAS.mensagens = (p) => {
  const pubResumo = st().publicados.filter((x) => x.tipo === 'resumo').pop();
  const lista = pubResumo ? [{ id: 'pub', titulo: pubResumo.titulo, pregador: pubResumo.pregador || '[Pregador]', data: pubResumo.data, culto: 'Culto de domingo', ref: pubResumo.ref || '', pontos: pubResumo.texto.split('\n').filter(Boolean), avisos: [] }, ...D.MENSAGENS] : D.MENSAGENS;
  if (p[1]) {
    const m = lista.find((x) => x.id === p[1]);
    if (!m) return naoEncontrado();
    return `${cabecalho(m.titulo, { voltar: '#/mensagens', sub: `${esc(m.culto)} · ${esc(dataCurta(m.data))}` })}
      ${ph('[Miniatura do vídeo]', 'ph-video')}
      <p><strong>Pregador:</strong> ${esc(m.pregador)}<br><strong>Texto-base:</strong> ${esc(m.ref)}</p>
      <h2 class="mt">Pontos principais</h2><ol class="pontos">${m.pontos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      ${m.avisos.length ? `<details class="expansivel"><summary>Avisos dados no culto</summary><ul>${m.avisos.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></details>` : ''}
      <button class="btn btn-bloco" type="button" data-acao="aviso" data-texto="No app real, abre o vídeo no YouTube.">${ic('play')} Assistir no YouTube</button>
      <button class="btn btn-sec btn-bloco" type="button" data-acao="compartilhar" data-texto="${esc(`Resumo: ${m.titulo}`)}">Compartilhar resumo</button>`;
  }
  const m0 = lista[0];
  return `${cabecalho('Mensagens', { sub: 'Perdeu o culto? Está tudo aqui.', chaveNota: 'mensagens' })}
  <div class="card card-aovivo"><span class="pilula">Ao vivo</span><strong>Próxima transmissão: domingo, 18h</strong><button class="btn btn-sec btn-p" type="button" data-acao="aviso" data-texto="No app real, abre o canal no YouTube.">Abrir canal</button></div>
  <a class="hero hero-link" href="#/mensagens/${esc(m0.id)}"><span class="rotulo">Último culto · ${esc(dataCurta(m0.data))}</span><strong class="t-gg">${esc(m0.titulo)}</strong><span>${esc(m0.pregador)}</span><span class="btn btn-claro">Ler resumo em 2 min</span></a>
  <section class="bloco"><h2>Anteriores</h2><ul class="lista-cards">${lista.slice(1).map((m) => `<li><a class="card card-link card-linha" href="#/mensagens/${esc(m.id)}">${ph('[▶]', 'ph-mini')}<span><strong>${esc(m.titulo)}</strong><span class="suave pequeno">${esc(m.pregador)} · ${esc(dataCurta(m.data))}</span></span></a></li>`).join('')}</ul></section>
  <section class="bloco"><h2>Ouvir</h2><div class="card card-linha">${ph('[Capa]', 'ph-mini')}<span><strong>Podcast da Arena</strong><span class="suave pequeno">[Episódios em áudio, se existir]</span></span></div></section>
  <section class="bloco"><h2>Para baixar</h2><ul class="lista-down">${D.DOWNLOADS.map((d) => `<li><span><strong>${esc(d.nome)}</strong><span class="suave pequeno">${d.tipo} · ${d.tam}</span></span><button class="btn btn-sec btn-p" type="button" data-acao="aviso" data-texto="Arquivo de exemplo: no app real, baixa o PDF.">${ic('download')}<span class="sr">Baixar ${esc(d.nome)}</span></button></li>`).join('')}</ul></section>`;
};

TELAS.oracao = () => {
  const aba = ui.oracaoAba;
  const lider = ['pastor', 'secretaria'].includes(st().perfil);
  let corpo;
  if (aba === 'mural') {
    const meus = st().pedidos.filter((x) => x.mural);
    const lista = [...meus.reverse(), ...D.PEDIDOS_EXEMPLO.filter((x) => x.mural)];
    corpo = `<p class="suave">Pedidos que as pessoas quiseram compartilhar, sem nome completo. Toque em "Orei" quando orar.</p>
    <ul class="lista-cards">${lista.map((x, i) => {
      const id = `mural${i}`;
      const orei = st().orei.includes(id);
      const tema = core.TEMAS_ORACAO.find((t) => t.id === x.tema);
      return `<li class="card"><span class="tag">${esc(tema ? tema.rotulo : '')}</span><p>${esc(x.texto || '[Sem texto]')}</p><span class="suave pequeno">${esc(x.nome ? x.nome.split(' ')[0] : 'Anônimo')}</span>
        <button class="btn btn-p ${orei ? '' : 'btn-sec'}" type="button" aria-pressed="${orei}" data-acao="orei" data-id="${id}">${orei ? 'Orei ✓' : 'Orei por isso'}</button></li>`;
    }).join('')}</ul>`;
  } else if (ui.oracaoEnviado) {
    corpo = `<div class="card confirmacao" tabindex="-1"><div class="icone-ok">${ic('check')}</div><h2>Vamos orar por você</h2><p>Seu pedido chegou à equipe de intercessão.</p><p class="suave pequeno">Protótipo: o pedido fica só neste aparelho.</p><button class="btn btn-sec" type="button" data-acao="novo-pedido">Fazer outro pedido</button></div>`;
  } else {
    corpo = `<form class="form" data-form="oracao" novalidate>
      <fieldset><legend>Pelo que vamos orar?</legend>
        <div class="chips-radio">${core.TEMAS_ORACAO.map((t) => `<label><input type="radio" name="tema" value="${t.id}"><span>${esc(t.rotulo)}</span></label>`).join('')}</div>
        <p class="erro" id="erro-tema" hidden>Escolha um tema para enviar.</p>
      </fieldset>
      <label class="label" for="ped-texto">Quer contar mais? <span class="suave">(opcional)</span></label>
      <textarea id="ped-texto" name="texto" maxlength="500" rows="3" placeholder="Escreva só o que se sentir à vontade."></textarea>
      <label class="check"><input type="checkbox" name="anonimo" checked data-acao="alternar-anonimo"> Enviar sem meu nome</label>
      <label class="label" for="ped-nome">Seu nome <span class="suave">(opcional)</span></label>
      <input id="ped-nome" name="nome" maxlength="60" disabled placeholder="Desmarque acima para escrever">
      <fieldset><legend>Para quando?</legend><div class="chips-radio">
        <label><input type="radio" name="quando" value="hoje" checked><span>Culto de hoje</span></label>
        <label><input type="radio" name="quando" value="semana"><span>Durante a semana</span></label></div></fieldset>
      <label class="check"><input type="checkbox" name="mural"> Pode aparecer no mural de oração (sem meu nome)</label>
      <button class="btn btn-bloco btn-g" type="submit">Enviar pedido de oração</button>
      <p class="suave pequeno">Só a equipe de intercessão lê. Pedidos são apagados depois de 30 dias. [Aviso de privacidade, a definir]</p>
    </form>`;
  }
  return `${cabecalho('Pedido de oração', { sub: 'Estamos com você. Pode ser anônimo.', chaveNota: 'oracao' })}
  <div class="abas" role="tablist">
    <button role="tab" type="button" aria-selected="${aba === 'pedir'}" data-acao="aba-oracao" data-v="pedir">Pedir oração</button>
    <button role="tab" type="button" aria-selected="${aba === 'mural'}" data-acao="aba-oracao" data-v="mural">Mural de oração</button>
  </div>
  ${corpo}
  ${lider ? `<a class="card card-link card-equipe" href="#/gestao/oracao"><span class="rotulo">Só para a liderança</span><strong>Ver pedidos da equipe e frase do púlpito</strong></a>` : ''}`;
};

const TEXTOS_OFERTA = {
  dizimo: { rotulo: 'Dízimo', texto: 'O dízimo sustenta a casa: cuidado com as pessoas, a estrutura e quem serve todos os dias.' },
  oferta: { rotulo: 'Oferta', texto: 'Sua oferta sustenta o que Deus está fazendo aqui e além destas paredes.' },
  missoes: { rotulo: 'Missões', texto: 'Missões leva a mensagem para onde a igreja ainda não chegou.' },
  campanha: { rotulo: 'Campanha', texto: `${D.CAMPANHA.nome}: cada real vai direto para a obra.` },
};
TELAS.ofertar = () => {
  const t = TEXTOS_OFERTA[ui.tipoOferta];
  const camp = D.CAMPANHA;
  const totalAno = D.HISTORICO_OFERTAS.reduce((s, h) => s + h.valor, 0);
  return `${cabecalho('Ofertar', { sub: 'Pix em 2 toques', chaveNota: 'ofertar' })}
  <section class="hero" aria-label="Contribuir com Pix">
    <div class="chips" role="group" aria-label="Tipo de contribuição">
      ${Object.entries(TEXTOS_OFERTA).map(([k, v]) => `<button type="button" class="chip chip-claro" aria-pressed="${ui.tipoOferta === k}" data-acao="tipo-oferta" data-v="${k}">${v.rotulo}</button>`).join('')}
    </div>
    <p>${esc(t.texto)}</p>
    ${ui.tipoOferta === 'campanha' ? `<div>${barra((camp.arrecadado / camp.meta) * 100, 'Progresso da campanha')}<p class="pequeno">${core.moeda(camp.arrecadado)} de ${core.moeda(camp.meta)} ${EX}</p></div>` : `<ul class="destinos" aria-label="Para onde vai (exemplo)"><li><strong>40%</strong>Ação social</li><li><strong>30%</strong>Missões</li><li><strong>30%</strong>Manutenção</li></ul>`}
    <div class="chave"><span class="pequeno">Chave Pix (${esc(t.rotulo)}) · exemplo</span><code id="chave-pix">${esc(D.IGREJA.pix)}</code></div>
    <button class="btn btn-claro btn-bloco btn-g" type="button" data-acao="copiar-pix">${ic('copiar')} Copiar chave Pix</button>
    <p class="status" id="status-pix" role="status" aria-live="polite"></p>
    <details class="expansivel claro"><summary>Quero pôr o valor (Pix copia e cola)</summary>
      <label class="label" for="pix-valor">Valor</label>
      <input id="pix-valor" inputmode="decimal" placeholder="R$ 0,00" value="${esc(ui.pixValor)}">
      <button class="btn btn-contorno-claro btn-bloco" type="button" data-acao="pix-valor">Gerar código com valor</button>
      <p class="pequeno">Protótipo. Na versão real, o código com valor vem do banco ou de um intermediário (Pix dinâmico).</p>
    </details>
  </section>
  <details class="expansivel"><summary>Por que contribuir?</summary><blockquote>"Cada um dê conforme determinou em seu coração, não com pesar nem por obrigação, pois Deus ama quem dá com alegria." 2 Coríntios 9:7</blockquote><p>[Texto curto do pastor sobre generosidade]</p></details>
  ${visitante() ? pedidoParaVisitante('Com conta, você vê seu histórico e baixa o informe anual para o imposto de renda.') : `
  <section class="bloco"><div class="bloco-cab"><h2>Meu histórico</h2><span class="suave pequeno">${EX}</span></div>
    <ul class="lista-down">${D.HISTORICO_OFERTAS.map((h) => `<li><span><strong>${esc(h.tipo)}</strong><span class="suave pequeno">${esc(dataCurta(h.data))}</span></span><b>${core.moeda(h.valor)}</b></li>`).join('')}</ul>
    <p class="suave pequeno">Só você e a tesouraria veem seus valores.</p>
  </section>
  <details class="expansivel"><summary>Informe anual 2026</summary>
    <p>Total no ano (exemplo): <strong>${core.moeda(totalAno)}</strong></p>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="informe">${ic('download')} Baixar informe (arquivo de exemplo)</button>
  </details>`}`;
};

TELAS.celula = () => {
  const lista = `<section class="bloco"><h2>${visitante() ? 'Encontre uma célula' : 'Outras células'}</h2><p class="suave pequeno">Grupos que se encontram nas casas durante a semana. ${EX}</p>
    ${ph('[Mapa das células]', 'ph-mapa')}
    <ul class="lista-cards">${D.CELULAS_PERTO.map((c) => `<li class="card card-linha"><span><strong>${esc(c.nome)}</strong><span class="suave pequeno">${esc(c.bairro)} · ${esc(c.dia)} · ${esc(c.publico)}</span></span><button class="btn btn-p" type="button" data-acao="aviso" data-texto="O líder da ${esc(c.nome)} vai te chamar no WhatsApp (simulado).">Quero ir</button></li>`).join('')}</ul></section>`;
  if (visitante()) return `${cabecalho('Células', { sub: 'Igreja nas casas', chaveNota: 'celula' })}${lista}`;
  const c = D.CELULA;
  const vou = st().escalas['celula-vou'];
  const lider = st().perfil === 'lider-celula';
  return `${cabecalho(c.nome, { sub: `Líderes: ${esc(c.lider)}`, chaveNota: 'celula' })}
  <section class="hero"><span class="rotulo">Próximo encontro</span><strong class="t-gg">${esc(c.dia)}, ${esc(c.hora)}</strong><p>${esc(c.endereco)}</p>
    <div class="acoes-2"><button class="btn ${vou === 'sim' ? 'btn-claro' : 'btn-contorno-claro'}" type="button" aria-pressed="${vou === 'sim'}" data-acao="celula-vou" data-v="sim">Eu vou</button><button class="btn ${vou === 'nao' ? 'btn-claro' : 'btn-contorno-claro'}" type="button" aria-pressed="${vou === 'nao'}" data-acao="celula-vou" data-v="nao">Não vou dessa vez</button></div>
  </section>
  <div class="card card-linha"><span><strong>${esc(c.estudo)}</strong><span class="suave pequeno">Estudo da semana · PDF</span></span><button class="btn btn-sec btn-p" type="button" data-acao="aviso" data-texto="Arquivo de exemplo.">${ic('download')}<span class="sr">Baixar estudo</span></button></div>
  <section class="bloco"><h2>Quem participa</h2><ul class="chips-lista">${c.membros.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>
  ${lider ? `<section class="bloco card card-lider"><span class="rotulo">Ferramentas do líder</span><h2>Relatório do encontro</h2>
    <form class="form" data-form="relatorio-celula" novalidate>
      <fieldset><legend>Quem veio hoje?</legend><div class="grade-check">${c.membros.map((m) => `<label class="check"><input type="checkbox" name="presente" value="${esc(m)}" checked> ${esc(m)}</label>`).join('')}</div></fieldset>
      <label class="label" for="rc-vis">Visitantes</label><input id="rc-vis" name="visitantes" type="number" min="0" max="50" value="0" inputmode="numeric">
      <label class="label" for="rc-obs">Observações <span class="suave">(opcional)</span></label><textarea id="rc-obs" name="obs" rows="2" maxlength="300"></textarea>
      <button class="btn btn-bloco" type="submit">Enviar relatório</button>
    </form></section>` : ''}
  <button class="btn btn-sec btn-bloco" type="button" data-acao="aviso" data-texto="No app real, abre o WhatsApp do líder.">Falar com o líder</button>
  ${lista}`;
};

TELAS.ministerios = () => `${cabecalho('Ministérios', { sub: 'Tem um lugar para você servir', chaveNota: 'ministerios' })}
  ${visitante() ? '' : `<section class="bloco"><h2>Onde eu sirvo</h2><ul class="chips-lista"><li>Recepção</li><li>Diaconia</li></ul><a class="link-seta" href="#/escalas">Ver minhas escalas</a></section>`}
  <section class="bloco"><h2>Todos os ministérios ${EX}</h2>
  <ul class="grade-min">${D.MINISTERIOS.map((m) => {
    const ja = st().servir.includes(m.id);
    return `<li class="card">${ph('[Foto]', 'ph-min')}<strong>${esc(m.nome)}</strong><span class="suave pequeno">${esc(m.desc)}</span>
    <button class="btn btn-p ${ja ? 'btn-sec' : ''}" type="button" data-acao="servir" data-id="${m.id}" ${ja ? 'aria-pressed="true"' : ''}>${ja ? 'Pedido enviado ✓' : 'Quero servir'}</button></li>`;
  }).join('')}</ul></section>`;

TELAS.escalas = () => {
  if (visitante()) return `${cabecalho('Minhas escalas', { chaveNota: 'escalas' })}${pedidoParaVisitante('Para servir em um ministério, crie sua conta e fale com a liderança.')}<a class="btn btn-sec btn-bloco" href="#/ministerios">Ver ministérios</a>`;
  const lider = st().perfil === 'lider-ministerio';
  return `${cabecalho('Minhas escalas', { sub: 'Confirme até sexta-feira', chaveNota: 'escalas' })}
  ${lider ? '<a class="card card-link card-lider" href="#/gestao/escalas"><span class="rotulo">Você lidera a Recepção</span><strong>Montar a escala do mês no painel</strong></a>' : ''}
  <ul class="lista-cards">${D.MINHAS_ESCALAS.map((e) => {
    const s = st().escalas[e.id];
    const estado = !s ? '<span class="selo selo-alerta">Aguardando sua resposta</span>'
      : s === 'aceita' ? '<span class="selo">Confirmado ✓</span>'
        : s === 'recusada' ? '<span class="selo selo-claro">Você avisou que não pode</span>'
          : `<span class="selo selo-claro">Troca pedida com ${esc(s.replace('troca:', ''))}</span>`;
    const troca = ui.trocaAberta === e.id ? `<form class="form troca" data-form="troca" data-id="${e.id}"><label class="label" for="troca-${e.id}">Trocar com quem?</label><select id="troca-${e.id}" name="colega">${D.COLEGAS_TROCA.map((c) => `<option>${esc(c)}</option>`).join('')}</select><button class="btn btn-p" type="submit">Pedir troca</button></form>` : '';
    return `<li class="card escala"><span class="rotulo">${esc(e.ministerio)}</span><strong class="t-g">${esc(e.culto)} · ${esc(dataCurta(e.data))}</strong><span>${esc(e.funcao)}</span>${estado}
      <div class="acoes-3"><button class="btn btn-p" type="button" data-acao="escala" data-id="${e.id}" data-v="aceita">Confirmo</button><button class="btn btn-p btn-sec" type="button" data-acao="escala" data-id="${e.id}" data-v="recusada">Não posso</button><button class="btn btn-p btn-sec" type="button" data-acao="abrir-troca" data-id="${e.id}">Trocar</button></div>${troca}</li>`;
  }).join('')}</ul>`;
};

TELAS.kids = () => {
  if (visitante()) {
    return `${cabecalho('Kids', { sub: 'Espaço seguro para as crianças', chaveNota: 'kids' })}${ph('[Foto do Kids]', 'ph-largo')}
    <p>Turmas de 2 a 11 anos durante os cultos de domingo. Na primeira vez, a recepção do Kids faz o cadastro com você em 2 minutos.</p>${pedidoParaVisitante('Com conta, você faz o check-in das crianças pelo celular e recebe aviso se precisarem de você.')}`;
  }
  const filhos = D.USUARIO_DEMO.familia.filter((f) => f.kids);
  const ck = st().kidsCheckin;
  const etiquetas = ck ? ck.criancas.map((n) => {
    const ficha = st().ficha[n] || {};
    return `<div class="etiqueta"><strong>${esc(n)}</strong><span>${esc(D.KIDS_SALAS[n] || 'Kids')}</span>${ficha.alergias ? `<span class="alerta-etq">ALERTA: ${esc(ficha.alergias)}</span>` : ''}<span class="cod">${esc(ck.codigo)}</span></div>`;
  }).join('') : '';
  return `${cabecalho('Kids', { sub: 'Check-in das crianças', chaveNota: 'kids' })}
  ${ck ? `<section class="hero centro"><span class="rotulo">Crianças na sala desde ${esc(ck.hora)}</span>
      ${qrSVG(core.qrMatriz(`kids-${ck.codigo}`), 'QR de retirada (exemplo)')}
      <strong class="t-gg">Código ${esc(ck.codigo)}</strong>
      <p>Mostre este QR ou diga o código na saída. Só quem tem o código leva a criança.</p>
    </section>
    <h2 class="mt">Etiquetas</h2><p class="suave pequeno">A equipe imprime e cola na roupa da criança. Seu código vai na sua etiqueta.</p><div class="etiquetas">${etiquetas}</div>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="kids-saida">Já busquei as crianças</button>`
    : `<form class="form card" data-form="kids-checkin" novalidate><fieldset><legend>Quem vai para o Kids hoje?</legend>
      ${filhos.map((f) => `<label class="check check-g"><input type="checkbox" name="crianca" value="${esc(f.nome)}" checked> <span><strong>${esc(f.nome)}</strong><span class="suave pequeno"> · ${f.idade} anos · ${esc(D.KIDS_SALAS[f.nome])}</span></span></label>`).join('')}
      </fieldset><p class="erro" id="erro-kids" hidden>Marque pelo menos uma criança.</p>
      <button class="btn btn-bloco btn-g" type="submit">Fazer check-in</button></form>`}
  <section class="bloco"><h2>Ficha de saúde</h2><p class="suave pequeno">Alergias, remédios e quem pode buscar. Só a equipe do Kids do dia vê.</p>
  <ul class="lista-cards">${filhos.map((f) => {
    const fi = st().ficha[f.nome] || {};
    const aberta = ui.fichaAberta === f.nome;
    return `<li class="card"><div class="card-linha"><span><strong>${esc(f.nome)}</strong><span class="suave pequeno">${fi.salvo ? 'Ficha preenchida ✓' : 'Ficha não preenchida'}</span></span><button class="btn btn-p btn-sec" type="button" data-acao="abrir-ficha" data-id="${esc(f.nome)}">${aberta ? 'Fechar' : 'Editar'}</button></div>
    ${aberta ? `<form class="form" data-form="ficha" data-id="${esc(f.nome)}" novalidate>
      <label class="label" for="f-al">Alergias</label><input id="f-al" name="alergias" maxlength="100" value="${esc(fi.alergias || '')}" placeholder="Ex.: amendoim, lactose">
      <label class="label" for="f-rem">Remédios ou cuidados</label><input id="f-rem" name="remedios" maxlength="100" value="${esc(fi.remedios || '')}">
      <label class="label" for="f-aut">Quem mais pode buscar</label><input id="f-aut" name="autorizados" maxlength="100" value="${esc(fi.autorizados || '')}" placeholder="Nome e parentesco">
      <label class="check"><input type="checkbox" name="consente" ${fi.salvo ? 'checked' : ''}> Autorizo a igreja a guardar estes dados de saúde para cuidar do meu filho(a).</label>
      <p class="erro" id="erro-ficha" hidden>Para salvar, marque a autorização.</p>
      <button class="btn btn-bloco" type="submit">Salvar ficha</button></form>` : ''}</li>`;
  }).join('')}</ul></section>`;
};

TELAS.ensino = () => `${cabecalho('Ensino', { sub: 'Escola Bíblica e cursos', chaveNota: 'ensino' })}
  ${D.EBD.filter((t) => t.minha).map((t) => `<section class="hero"><span class="rotulo">Minha turma</span><strong class="t-gg">${esc(t.nome)}</strong><span>${esc(t.prof)} · ${esc(t.proxima)}</span>${barra((t.aula / t.total) * 100, 'Aulas concluídas')}<span class="pequeno">Aula ${t.aula} de ${t.total} · presença ${t.freq}%</span><button class="btn btn-claro" type="button" data-acao="aviso" data-texto="Material de exemplo.">${ic('download')} Material da aula</button></section>`).join('')}
  <section class="bloco"><h2>Outras turmas ${EX}</h2><ul class="lista-cards">${D.EBD.filter((t) => !t.minha).map((t) => {
    const ja = st().servir.includes(`ebd-${t.id}`);
    return `<li class="card card-linha"><span><strong>${esc(t.nome)}</strong><span class="suave pequeno">${esc(t.proxima)} · ${t.total} aulas</span></span><button class="btn btn-p ${ja ? 'btn-sec' : ''}" type="button" data-acao="servir" data-id="ebd-${t.id}">${ja ? 'Inscrito ✓' : 'Quero fazer'}</button></li>`;
  }).join('')}</ul></section>`;

TELAS.carteirinha = () => {
  if (visitante()) return `${cabecalho('Carteirinha', { chaveNota: 'carteirinha' })}${pedidoParaVisitante('A carteirinha digital é para membros. Crie sua conta e fale com a secretaria.')}`;
  return `${cabecalho('Carteirinha', { chaveNota: 'carteirinha' })}
  <div class="carteirinha">
    <div class="cart-topo">${ph('[Logo]', 'ph-logo-p')}<span>${esc(D.IGREJA.nome)}</span></div>
    <div class="cart-corpo">${ph('[Foto]', 'ph-foto')}<div><strong class="t-g">${esc(nomeCompleto())}</strong><span>Membro desde ${esc(D.USUARIO_DEMO.membroDesde)}</span><span>${esc(D.USUARIO_DEMO.celula)}</span><span class="pequeno">Nº 000123 ${EX}</span></div></div>
    ${qrSVG(core.qrMatriz(`membro-${nomeCompleto()}`), 'QR da carteirinha (exemplo)')}
    <span class="pequeno">Válida até dez/2027</span>
  </div>
  <p class="suave pequeno centro">Mostre na entrada da assembleia ou da Santa Ceia, se a igreja usar.</p>`;
};

TELAS.jornada = () => {
  if (!st().config.conquistas) return `${cabecalho('Minha jornada', { chaveNota: 'jornada' })}<div class="card"><p>Você desligou conquistas e sequências.</p><a class="btn btn-sec" href="#/configuracoes">Ligar de novo</a></div>`;
  if (ui.slide >= 0) return retrospectiva();
  const ck = todosCheckins();
  const semanas = core.semanasSeguidas(ck);
  const dias = core.diasSeguidos(todosDevocionais());
  const aceitas = Object.values(st().escalas).filter((v) => v === 'aceita').length;
  const jor = Math.max(0, ...Object.values(st().jornadas));
  const lista = core.conquistas({ checkins: ck, devocionais: todosDevocionais(), escalasAceitas: aceitas, jornadaDias: jor, pedidos: st().orei.length });
  const sem = new Set(ck.map((d) => core.dataISO(core.inicioDaSemana(new Date(`${d}T12:00`)))));
  const grade = Array.from({ length: 12 }, (_, i) => {
    const s = core.inicioDaSemana(new Date());
    s.setDate(s.getDate() - 7 * (11 - i));
    const on = sem.has(core.dataISO(s));
    return `<li class="${on ? 'on' : ''}" title="Semana de ${s.toLocaleDateString('pt-BR')}"><span class="sr">${on ? 'Presente' : 'Ausente'} na semana de ${s.toLocaleDateString('pt-BR')}</span></li>`;
  }).join('');
  return `${cabecalho('Minha jornada', { sub: 'Só você vê. Sem ranking, sem comparação.', chaveNota: 'jornada' })}
  <ul class="numeros">
    <li><b>${semanas}</b><span>semanas seguidas no culto</span></li>
    <li><b>${dias}</b><span>dias seguidos de devocional</span></li>
    <li><b>${ck.length + 31}</b><span>cultos em 2026 ${EX}</span></li>
  </ul>
  <section class="bloco"><h2>Últimas 12 semanas</h2><ul class="semanas-grade" aria-label="Presença nas últimas 12 semanas">${grade}</ul></section>
  <section class="bloco"><h2>Conquistas</h2><ul class="conquistas">${lista.map((c) => `<li class="${c.ok ? 'ok' : ''}">${ic(c.ok ? 'estrela' : 'check')}<strong>${esc(c.nome)}</strong><span class="pequeno">${esc(c.desc)}</span>${c.ok ? '' : '<span class="sr">(ainda não)</span>'}</li>`).join('')}</ul></section>
  <button class="hero hero-link btn-reset" type="button" data-acao="retro" data-v="0"><span class="rotulo">Novo</span><strong class="t-gg">Meu 2026 na Arena</strong><span>Sua retrospectiva do ano, para guardar ou compartilhar</span><span class="btn btn-claro">Ver retrospectiva</span></button>`;
};
function retrospectiva() {
  const ck = todosCheckins().length + 31;
  const slides = [
    { t: 'Seu 2026 na Arena', s: `${primeiroNome()}, que ano!` },
    { t: `${ck} cultos`, s: 'Você esteve com a gente em quase todos os domingos.' },
    { t: 'Culto da Família', s: 'Foi o culto em que você mais esteve.' },
    { t: 'Março', s: 'Seu mês mais presente.' },
    { t: `${todosDevocionais().length + 40} devocionais`, s: 'Dias em que você começou com a Palavra.' },
    { t: 'Obrigado por fazer parte', s: 'Em 2027 tem mais. Compartilhe e convide alguém.' },
  ];
  const i = Math.min(ui.slide, slides.length - 1);
  return `<div class="retro" role="dialog" aria-label="Retrospectiva 2026">
    <ol class="retro-barras">${slides.map((_, k) => `<li class="${k <= i ? 'on' : ''}"></li>`).join('')}</ol>
    <h1 tabindex="-1" class="t-ggg">${esc(slides[i].t)}</h1><p class="t-g">${esc(slides[i].s)}</p>
    <p class="suave pequeno">Números de exemplo.</p>
    <div class="acoes-2">${i < slides.length - 1 ? `<button class="btn btn-claro" type="button" data-acao="retro" data-v="${i + 1}">Próximo</button>` : '<button class="btn btn-claro" type="button" data-acao="compartilhar" data-texto="Meu 2026 na Arena">Compartilhar card</button>'}<button class="btn btn-contorno-claro" type="button" data-acao="retro" data-v="-1">Fechar</button></div>
  </div>`;
}

TELAS.notificacoes = () => {
  const lista = notificacoes();
  return `${cabecalho('Avisos', { sub: 'Recados da igreja para você', chaveNota: 'notificacoes' })}
  ${naoLidas() ? '<button class="link-seta" type="button" data-acao="ler-todas">Marcar todas como lidas</button>' : ''}
  <ul class="lista-notif">${lista.map((n) => {
    const lida = st().notificacoesLidas.includes(n.id);
    return `<li><button type="button" class="notif ${lida ? '' : 'nova'}" data-acao="abrir-notif" data-id="${esc(n.id)}" data-link="${esc(n.link)}">${lida ? '' : '<span class="ponto" aria-label="Não lida"></span>'}<span><strong>${esc(n.titulo)}</strong><span>${esc(n.texto)}</span><span class="suave pequeno">${esc(n.quando)} · para ${esc(n.para)}</span></span></button></li>`;
  }).join('')}</ul>`;
};

TELAS.perfil = () => {
  if (visitante()) return `${cabecalho('Meu perfil', { chaveNota: 'perfil' })}${pedidoParaVisitante('Você está usando como visitante. Crie sua conta para salvar seus dados.')}`;
  const pv = st().privacidade;
  return `${cabecalho('Meu perfil', { sub: 'Você mesmo atualiza seus dados', chaveNota: 'perfil' })}
  <div class="perfil-topo">${ph('[Foto]', 'ph-avatar-g')}<div><strong class="t-g">${esc(nomeCompleto())}</strong><span class="suave">${esc(st().telefone || D.USUARIO_DEMO.telefone)}</span></div></div>
  <form class="form card" data-form="perfil" novalidate>
    <label class="label" for="p-nome">Nome</label><input id="p-nome" name="nome" maxlength="60" autocomplete="name" value="${esc(nomeCompleto())}">
    <label class="label" for="p-tel">WhatsApp</label><input id="p-tel" name="tel" type="tel" autocomplete="tel" value="${esc(st().telefone || D.USUARIO_DEMO.telefone)}">
    <label class="label" for="p-aniv">Aniversário (dia/mês)</label><input id="p-aniv" name="aniv" maxlength="5" placeholder="dd/mm" value="${esc(D.USUARIO_DEMO.aniversario)}">
    <label class="label" for="p-bairro">Bairro</label><input id="p-bairro" name="bairro" maxlength="40" value="${esc(D.USUARIO_DEMO.bairro)}">
    <button class="btn btn-bloco" type="submit">Salvar meus dados</button>
  </form>
  <section class="bloco"><h2>Minha família</h2><ul class="lista-down">${D.USUARIO_DEMO.familia.map((f) => `<li><span><strong>${esc(f.nome)}</strong><span class="suave pequeno">${esc(f.relacao)}${f.idade ? ` · ${f.idade} anos` : ''}</span></span></li>`).join('')}</ul>
  <button class="btn btn-sec btn-bloco" type="button" data-acao="aviso" data-texto="No app real, abre um formulário curto para adicionar familiar.">Adicionar familiar</button></section>
  <section class="bloco"><h2>Privacidade</h2>
    <label class="interruptor"><input type="checkbox" role="switch" data-acao="privacidade" data-v="aniversario" ${pv.aniversario ? 'checked' : ''}><span>Aparecer na lista de aniversariantes</span></label>
    <label class="interruptor"><input type="checkbox" role="switch" data-acao="privacidade" data-v="telefone" ${pv.telefone ? 'checked' : ''}><span>Líderes podem ver meu WhatsApp</span></label>
  </section>
  <section class="bloco"><h2>Meus dados</h2>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="baixar-dados">${ic('download')} Baixar meus dados</button>
    ${ui.apagar ? `<div class="card card-perigo"><strong>Apagar conta e todos os dados?</strong><p>Isso não tem volta. Dízimos já lançados ficam guardados pela tesouraria pelo prazo da lei, sem ligação com o app.</p><div class="acoes-2"><button class="btn" type="button" data-acao="apagar-sim">Sim, apagar</button><button class="btn btn-sec" type="button" data-acao="apagar-nao">Cancelar</button></div></div>`
    : '<button class="btn btn-sec btn-bloco btn-perigo" type="button" data-acao="apagar">Apagar minha conta</button>'}
    <button class="link-seta" type="button" data-acao="sair">${ic('sair')} Sair</button>
  </section>`;
};

TELAS.assembleia = () => {
  if (visitante()) return `${cabecalho('Assembleia', { chaveNota: 'assembleia' })}${pedidoParaVisitante('A assembleia é para membros.')}`;
  const a = D.ASSEMBLEIA;
  const pres = a.presentes + (st().presencaAssembleia ? 1 : 0);
  const pct = (pres / a.aptos) * 100;
  return `${cabecalho(a.titulo, { sub: `${esc(dataLonga(a.data))} · ${a.hora.replace(':', 'h')} · ${esc(a.local)}`, chaveNota: 'assembleia' })}
  <section class="card"><strong>Quórum</strong>${barra((pct / a.quorum) * 100, 'Quórum atingido')}<p class="pequeno">${pres} de ${a.aptos} membros presentes (${Math.round(pct)}%). Mínimo: ${a.quorum}%. ${core.temQuorum(pres, a.aptos, a.quorum) ? '<strong>Quórum atingido.</strong>' : ''}</p>
  ${st().presencaAssembleia ? '<p class="selo">Sua presença está confirmada ✓</p>' : '<button class="btn btn-bloco btn-g" type="button" data-acao="presenca-assembleia">Estou presente</button>'}</section>
  <section class="bloco"><h2>Pauta e votação</h2>
  <ul class="lista-cards">${a.pauta.map((item) => {
    const v = st().votos[item.id];
    const botoes = !st().presencaAssembleia ? '<p class="suave pequeno">Confirme presença para votar.</p>'
      : v ? '<p class="selo">Voto registrado ✓ É secreto: ninguém vê em quem você votou.</p>'
        : `<div class="acoes-3">${[['sim', 'A favor'], ['nao', 'Contra'], ['abstencao', 'Abstenção']].map(([k, r]) => `<button class="btn btn-p ${k === 'sim' ? '' : 'btn-sec'}" type="button" data-acao="votar" data-id="${item.id}" data-v="${k}">${r}</button>`).join('')}</div>`;
    return `<li class="card"><strong>${esc(item.titulo)}</strong><span class="suave pequeno">${esc(item.desc)}</span>${botoes}</li>`;
  }).join('')}</ul>
  <p class="suave pequeno">O resultado aparece quando a secretaria encerrar a votação.</p></section>
  <button class="btn btn-sec btn-bloco" type="button" data-acao="aviso" data-texto="Documento de exemplo.">${ic('download')} Documentos da assembleia</button>`;
};

TELAS['primeira-vez'] = () => `${cabecalho('Que bom que você veio!', { sub: 'A gente quer te conhecer. Sem compromisso.', chaveNota: 'primeira-vez' })}
  ${ui.visitanteEnviado ? `<div class="card confirmacao"><div class="icone-ok">${ic('check')}</div><h2>Recebemos!</h2><p>Alguém da nossa equipe vai te chamar no WhatsApp esta semana.</p><a class="btn btn-sec" href="#/inicio">Ir para o início</a></div>`
  : `<form class="form card" data-form="visitante" novalidate>
    <label class="label" for="v-nome">Seu nome</label><input id="v-nome" name="nome" maxlength="60" autocomplete="name" required>
    <p class="erro" id="erro-vnome" hidden>Diga como podemos te chamar.</p>
    <label class="label" for="v-tel">WhatsApp</label><input id="v-tel" name="tel" type="tel" autocomplete="tel" placeholder="(00) 90000-0000">
    <p class="erro" id="erro-vtel" hidden>Digite o WhatsApp com DDD.</p>
    <label class="label" for="v-como">Como conheceu a Arena?</label>
    <select id="v-como" name="como"><option>Convite de alguém</option><option>Instagram</option><option>Passei na frente</option><option>YouTube</option><option>Outro</option></select>
    <fieldset><legend>Você gostaria de…</legend>
      <label class="check"><input type="checkbox" name="quer" value="Conhecer uma célula"> Conhecer uma célula</label>
      <label class="check"><input type="checkbox" name="quer" value="Conversar com um pastor"> Conversar com um pastor</label>
      <label class="check"><input type="checkbox" name="quer" value="Receber oração"> Receber oração</label>
      <label class="check"><input type="checkbox" name="quer" value="Saber sobre batismo"> Saber sobre batismo</label>
    </fieldset>
    <label class="check"><input type="checkbox" name="consente"> Autorizo a igreja a me chamar no WhatsApp. Posso pedir para apagar meus dados quando quiser.</label>
    <p class="erro" id="erro-vcons" hidden>Precisamos da sua autorização para entrar em contato.</p>
    <button class="btn btn-bloco btn-g" type="submit">Quero ser chamado(a)</button>
  </form>`}
  <section class="bloco"><h2>O que esperar</h2>
    <details class="expansivel"><summary>Horários</summary><ul>${D.CULTOS.map((c) => `<li>${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][c.dia]} ${c.hora.replace(':00', 'h')}: ${esc(c.nome)}</li>`).join('')}</ul></details>
    <details class="expansivel"><summary>Tenho filhos pequenos</summary><p>Temos o Kids durante os cultos de domingo, de 2 a 11 anos. A recepção ajuda no cadastro.</p></details>
    <details class="expansivel"><summary>Como chegar</summary><p>${esc(D.IGREJA.endereco)}</p></details>
  </section>`;

TELAS.sobre = () => `${cabecalho('Por que Arena?', { voltar: '#/mais', sub: 'Manifesto' })}
  ${ph('[Vídeo do manifesto]', 'ph-video')}
  <p class="t-g"><strong>[Frase forte do manifesto, 1 linha]</strong></p>
  <p class="texto-longo">[Texto do manifesto: o significado de "Arena", a igreja escreve. História, visão e chamado.]</p>
  <a class="btn btn-bloco" href="#/primeira-vez">Quero fazer parte</a>`;

TELAS.contato = () => `${cabecalho('Contato', { sub: 'Fale com a Arena', chaveNota: 'contato' })}
  <ul class="contatos">
    <li><button type="button" data-acao="aviso" data-texto="No app real, abre o WhatsApp da secretaria.">${ph('WA', 'ph-icone')}WhatsApp</button></li>
    <li><button type="button" data-acao="aviso" data-texto="No app real, abre o Instagram.">${ph('IG', 'ph-icone')}Instagram</button></li>
    <li><button type="button" data-acao="aviso" data-texto="No app real, abre o YouTube.">${ph('YT', 'ph-icone')}YouTube</button></li>
    <li><button type="button" data-acao="aviso" data-texto="No app real, abre o e-mail.">${ph('@', 'ph-icone')}E-mail</button></li>
  </ul>
  ${ph('[Mapa]', 'ph-mapa')}
  <p><strong>Endereço:</strong> ${esc(D.IGREJA.endereco)}</p>
  <dl class="horarios"><dt>Domingo</dt><dd>10h e 18h</dd><dt>Quarta</dt><dd>20h</dd><dt>Secretaria</dt><dd>Ter a sex, 9h às 17h ${EX}</dd></dl>
  <section class="bloco"><h2>Instalar o app</h2>
    <details class="expansivel"><summary>iPhone</summary><ol><li>Abra este link no Safari.</li><li>Toque em Compartilhar (quadrado com seta).</li><li>Toque em "Adicionar à Tela de Início".</li></ol></details>
    <details class="expansivel"><summary>Android</summary><ol><li>Abra no Chrome.</li><li>Toque nos três pontinhos.</li><li>Toque em "Instalar app" ou "Adicionar à tela inicial".</li></ol></details>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="compartilhar" data-texto="App da Igreja de Cristo Arena">Mandar o app para alguém</button>
  </section>`;

TELAS.mais = () => {
  const p = core.PERFIS.find((x) => x.id === st().perfil);
  const item = (href, icone, txt, extra = '') => `<li><a href="${href}">${ic(icone)}<span>${txt}</span>${extra}${ic('seta', 'ic-seta')}</a></li>`;
  return `<header class="cab-tela"><h1 tabindex="-1">Mais</h1></header>${nota('mais')}
  <a class="perfil-topo card card-link" href="#/perfil">${ph('[Foto]', 'ph-avatar-g')}<span><strong class="t-g">${esc(visitante() ? 'Visitante' : nomeCompleto())}</strong><span class="suave pequeno">${esc(p ? p.nome : '')} · ver meu perfil</span></span></a>
  ${core.temPainel(st().perfil) ? `<a class="card card-link card-lider" href="#/gestao/visao"><span class="rotulo">${esc(p.nome)}</span><strong class="t-g">${ic('painel')} Painel da liderança</strong><span class="suave pequeno">${esc(p.desc)}</span></a>` : ''}
  <nav aria-label="Mais opções">
  <h2 class="menu-grupo">Minha vida na igreja</h2>
  <ul class="menu">${item('#/celula', 'casa', visitante() ? 'Encontrar célula' : 'Minha célula')}${item('#/ministerios', 'servir', 'Ministérios e quero servir')}${item('#/escalas', 'escala', 'Minhas escalas', escalasPendentes().length && !visitante() ? `<span class="contador">${escalasPendentes().length}</span>` : '')}${item('#/kids', 'kids', 'Kids')}${item('#/ensino', 'livro', 'Ensino e EBD')}${item('#/assembleia', 'voto', 'Assembleia')}</ul>
  <h2 class="menu-grupo">Igreja</h2>
  <ul class="menu">${item('#/jornal', 'jornal', 'Jornal e comunidade')}${item('#/mensagens', 'play', 'Mensagens e downloads')}${item('#/oracao', 'oracao', 'Pedido de oração')}${item('#/primeira-vez', 'ola', 'Primeira vez aqui')}${item('#/sobre', 'estrela', 'Por que Arena? (manifesto)')}${item('#/contato', 'contato', 'Contato e como instalar')}</ul>
  <h2 class="menu-grupo">Eu</h2>
  <ul class="menu">${item('#/carteirinha', 'cartao', 'Carteirinha')}${item('#/jornada', 'fogo', 'Minha jornada')}${item('#/notificacoes', 'sino', 'Avisos', naoLidas() ? `<span class="contador">${naoLidas()}</span>` : '')}${item('#/perfil', 'perfil', 'Perfil e família')}${item('#/configuracoes', 'config', 'Configurações e letra maior')}</ul>
  <h2 class="menu-grupo">Protótipo</h2>
  <ul class="menu">${item('#/mapa', 'mapa', 'Mapa de funcionalidades')}<li><button type="button" data-acao="sair">${ic('sair')}<span>Voltar à tela de entrada</span></button></li></ul>
  </nav>`;
};

TELAS.configuracoes = () => {
  const c = st().config;
  const radio = (nome, valor, rot) => `<label><input type="radio" name="${nome}" value="${valor}" ${c[nome] === valor ? 'checked' : ''} data-acao="config" data-k="${nome}" data-v="${valor}"><span>${rot}</span></label>`;
  return `${cabecalho('Configurações', { chaveNota: 'configuracoes' })}
  <section class="bloco"><h2 id="t-letra">Tamanho da letra</h2><div class="chips-radio" role="radiogroup" aria-labelledby="t-letra">${radio('letra', 'normal', 'Normal')}${radio('letra', 'maior', 'Maior')}${radio('letra', 'gigante', 'Bem maior')}</div>
  <p class="previa-letra">Assim fica o texto do app.</p></section>
  <section class="bloco"><h2 id="t-tema">Cores</h2><div class="chips-radio" role="radiogroup" aria-labelledby="t-tema">${radio('tema', 'auto', 'Igual ao celular')}${radio('tema', 'claro', 'Claro')}${radio('tema', 'escuro', 'Escuro')}</div></section>
  <section class="bloco"><h2>Preferências</h2>
    <label class="interruptor"><input type="checkbox" role="switch" data-acao="config-bool" data-k="conquistas" ${c.conquistas ? 'checked' : ''}><span>Mostrar sequência e conquistas</span></label>
    <label class="interruptor"><input type="checkbox" role="switch" data-acao="config-bool" data-k="avisos" ${c.avisos ? 'checked' : ''}><span>Receber avisos no celular</span></label>
  </section>
  <section class="bloco"><h2>Protótipo</h2><button class="btn btn-sec btn-bloco" type="button" data-acao="zerar">Apagar tudo o que fiz no protótipo</button></section>`;
};

export function naoEncontrado() {
  return `${cabecalho('Página não encontrada')}<p>Esse endereço não existe no protótipo.</p><a class="btn" href="#/inicio">Ir para o início</a>`;
}

/* ===================== AÇÕES ===================== */
export const ACOES = {
  'entrar-visitante': (el, ctx) => { salvar((s) => { s.entrou = true; s.perfil = 'visitante'; }); ctx.ir('#/inicio'); },
  'voltar-entrar': (el, ctx) => { ui.passoEntrar = 'inicio'; ctx.render(); },
  checkin: (el, ctx) => {
    salvar((s) => { if (!s.checkins.includes(hoje())) s.checkins.push(hoje()); });
    avisar('Presença marcada. Bom culto!');
    ctx.render();
  },
  'filtro-agenda': (el, ctx) => { ui.agendaFiltro = el.dataset.v; ctx.render(); },
  ics: (el) => {
    const e = D.EVENTOS.find((x) => x.id === el.dataset.id);
    baixar(`${e.id}.ics`, core.gerarICS(e), 'text/calendar');
    avisar('Abra o arquivo para salvar na agenda do celular.');
  },
  compartilhar: async (el) => {
    const texto = el.dataset.texto || 'Igreja de Cristo Arena';
    const url = location.href.split('#')[0];
    try {
      if (navigator.share) { await navigator.share({ title: texto, text: texto, url }); return; }
    } catch (e) { return; }
    const ok = await copiar(`${texto} ${url}`);
    avisar(ok ? 'Link copiado. Cole no WhatsApp.' : 'Não deu para copiar.');
  },
  'cancelar-inscricao': (el, ctx) => { salvar((s) => { delete s.inscricoes[el.dataset.id]; }); avisar('Inscrição cancelada.'); ctx.render(); },
  'cancelar-pagamento': (el, ctx) => { ui.pagando = null; ctx.render(); },
  'simular-pagamento': (el, ctx) => {
    salvar((s) => { s.inscricoes[el.dataset.id] = { status: 'pago', pessoas: ui.pagando.pessoas }; });
    ui.pagando = null;
    avisar('Pagamento confirmado (simulado). Ingresso pronto!');
    ctx.render();
  },
  copiar: async (el) => { const ok = await copiar(el.dataset.texto); avisar(ok ? 'Código copiado. Cole no app do banco.' : 'Não deu para copiar. Selecione o código.'); },
  'aba-jornal': (el, ctx) => { ui.jornalAba = el.dataset.v; ctx.render(); },
  reagir: (el, ctx) => {
    salvar((s) => { s.reacoes[el.dataset.id] = s.reacoes[el.dataset.id] === el.dataset.v ? undefined : el.dataset.v; });
    ctx.render();
  },
  'ler-devocional': (el, ctx) => { salvar((s) => { if (!s.devocionais.includes(hoje())) s.devocionais.push(hoje()); }); avisar('Boa! Devocional de hoje feito.'); ctx.render(); },
  'concluir-dia': (el, ctx) => {
    const { chave, id } = el.dataset;
    const lista = chave === 'planos' ? D.PLANOS : D.JORNADAS;
    const x = lista.find((y) => y.id === id);
    salvar((s) => { s[chave][id] = Math.min(x.dias, (s[chave][id] ?? x.feito) + 1); });
    avisar('Dia concluído!');
    ctx.render();
  },
  'aba-oracao': (el, ctx) => { ui.oracaoAba = el.dataset.v; ctx.render(); },
  'novo-pedido': (el, ctx) => { ui.oracaoEnviado = false; ctx.render(); },
  'alternar-anonimo': (el) => {
    const campo = el.form.elements.nome;
    campo.disabled = el.checked;
    campo.placeholder = el.checked ? 'Desmarque acima para escrever' : 'Como quer ser chamado(a)';
    if (el.checked) campo.value = '';
  },
  orei: (el, ctx) => {
    salvar((s) => { s.orei = s.orei.includes(el.dataset.id) ? s.orei.filter((x) => x !== el.dataset.id) : [...s.orei, el.dataset.id]; });
    ctx.render();
  },
  'tipo-oferta': (el, ctx) => { ui.tipoOferta = el.dataset.v; ctx.render(); },
  'copiar-pix': async () => {
    const ok = await copiar(D.IGREJA.pix);
    const s = document.getElementById('status-pix');
    if (s) s.textContent = ok ? 'Chave copiada! Agora cole no app do seu banco.' : 'Não deu para copiar. Toque e segure na chave.';
    avisar(ok ? 'Chave Pix copiada' : 'Não deu para copiar');
  },
  'pix-valor': async () => {
    const campo = document.getElementById('pix-valor');
    const v = Number(String(campo.value).replace(/[^\d,]/g, '').replace(',', '.'));
    if (!v) { avisar('Digite um valor.'); campo.focus(); return; }
    ui.pixValor = campo.value;
    const ok = await copiar(`00020126360014BR.GOV.BCB.PIX-EXEMPLO-${v.toFixed(2)}`);
    avisar(ok ? `Código de ${core.moeda(v)} copiado (exemplo).` : 'Não deu para copiar.');
  },
  informe: () => {
    const linhas = ['INFORME DE CONTRIBUIÇÕES 2026 (EXEMPLO)', D.IGREJA.nome, `Nome: ${nomeCompleto()}`, '', ...D.HISTORICO_OFERTAS.map((h) => `${h.data}  ${h.tipo.padEnd(8)}  ${core.moeda(h.valor)}`), '', `Total: ${core.moeda(D.HISTORICO_OFERTAS.reduce((s, h) => s + h.valor, 0))}`, '', 'Documento de exemplo gerado pelo protótipo.'];
    baixar('informe-2026-exemplo.txt', linhas.join('\n'));
  },
  'celula-vou': (el, ctx) => { salvar((s) => { s.escalas['celula-vou'] = el.dataset.v; }); avisar(el.dataset.v === 'sim' ? 'O líder já sabe que você vai.' : 'Tudo bem! Avisamos o líder.'); ctx.render(); },
  servir: (el, ctx) => {
    salvar((s) => { if (!s.servir.includes(el.dataset.id)) s.servir.push(el.dataset.id); });
    avisar(el.dataset.id.startsWith('ebd') ? 'Inscrição feita.' : 'Pedido enviado. O líder vai te chamar no WhatsApp.');
    ctx.render();
  },
  escala: (el, ctx) => {
    salvar((s) => { s.escalas[el.dataset.id] = el.dataset.v; });
    ui.trocaAberta = '';
    avisar(el.dataset.v === 'aceita' ? 'Confirmado. Obrigado por servir!' : 'Avisamos o líder.');
    ctx.render();
  },
  'abrir-troca': (el, ctx) => { ui.trocaAberta = ui.trocaAberta === el.dataset.id ? '' : el.dataset.id; ctx.render(); },
  'kids-saida': (el, ctx) => { salvar((s) => { s.kidsCheckin = null; }); avisar('Check-out registrado.'); ctx.render(); },
  'abrir-ficha': (el, ctx) => { ui.fichaAberta = ui.fichaAberta === el.dataset.id ? '' : el.dataset.id; ctx.render(); },
  retro: (el, ctx) => { ui.slide = Number(el.dataset.v); ctx.render(); },
  'ler-todas': (el, ctx) => { salvar((s) => { s.notificacoesLidas = notificacoes().map((n) => n.id); }); ctx.render(); },
  'abrir-notif': (el, ctx) => {
    salvar((s) => { if (!s.notificacoesLidas.includes(el.dataset.id)) s.notificacoesLidas.push(el.dataset.id); });
    if (el.dataset.link && el.dataset.link !== '#/notificacoes') ctx.ir(el.dataset.link); else ctx.render();
  },
  privacidade: (el) => { salvar((s) => { s.privacidade[el.dataset.v] = el.checked; }); avisar('Preferência salva.'); },
  'baixar-dados': () => baixar('meus-dados-arena.json', JSON.stringify({ aviso: 'Exemplo do protótipo', dados: st() }, null, 2), 'application/json'),
  apagar: (el, ctx) => { ui.apagar = true; ctx.render(); },
  'apagar-nao': (el, ctx) => { ui.apagar = false; ctx.render(); },
  'apagar-sim': (el, ctx) => { ui.apagar = false; zerar(); ctx.aplicarConfig(); avisar('Conta apagada.'); ctx.ir('#/entrar'); },
  sair: (el, ctx) => { salvar((s) => { s.entrou = false; }); ui.passoEntrar = 'inicio'; ctx.ir('#/entrar'); },
  'presenca-assembleia': (el, ctx) => { salvar((s) => { s.presencaAssembleia = true; }); avisar('Presença confirmada.'); ctx.render(); },
  votar: (el, ctx) => { salvar((s) => { s.votos[el.dataset.id] = el.dataset.v; }); avisar('Voto registrado.'); ctx.render(); },
  config: (el, ctx) => { salvar((s) => { s.config[el.dataset.k] = el.dataset.v; }); ctx.aplicarConfig(); ctx.render(); },
  'config-bool': (el, ctx) => { salvar((s) => { s.config[el.dataset.k] = el.checked; }); avisar('Preferência salva.'); },
  zerar: (el, ctx) => { zerar(); ctx.aplicarConfig(); avisar('Protótipo zerado.'); ctx.ir('#/entrar'); },
  aviso: (el) => avisar(el.dataset.texto),
};

/* ===================== FORMULÁRIOS ===================== */
function mostrarErro(id, mostrar, campo) {
  const e = document.getElementById(id);
  if (e) e.hidden = !mostrar;
  if (mostrar && campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); } else if (campo) campo.removeAttribute('aria-invalid');
  return mostrar;
}
export const FORMS = {
  telefone: (f, ctx) => {
    if (mostrarErro('erro-tel', !core.telefoneValido(f.tel.value), f.tel)) return;
    ui.telefone = f.tel.value;
    salvar((s) => { s.nome = f.nome.value.trim().slice(0, 40); s.telefone = core.formatarTelefone(f.tel.value); });
    ui.passoEntrar = 'codigo';
    ctx.render();
  },
  codigo: (f, ctx) => {
    if (mostrarErro('erro-codigo', !/^\d{4}$/.test(f.codigo.value.trim()), f.codigo)) return;
    salvar((s) => { s.entrou = true; if (s.perfil === 'visitante') s.perfil = 'membro'; });
    ui.passoEntrar = 'inicio';
    avisar('Pronto! Você entrou.');
    ctx.ir('#/inicio');
  },
  inscricao: (f, ctx) => {
    const pessoas = [...f.querySelectorAll('input[name=pessoa]:checked')].map((i) => i.value);
    if (mostrarErro('erro-insc', !pessoas.length)) return;
    const e = D.EVENTOS.find((x) => x.id === f.dataset.id);
    if (e.inscricao.preco) { ui.pagando = { id: e.id, pessoas }; ctx.render(); return; }
    salvar((s) => { s.inscricoes[e.id] = { status: 'confirmada', pessoas }; });
    avisar('Inscrição confirmada!');
    ctx.render();
  },
  oracao: (f, ctx) => {
    const tema = f.querySelector('input[name=tema]:checked');
    if (mostrarErro('erro-tema', !tema, f.querySelector('input[name=tema]'))) return;
    const anon = f.anonimo.checked;
    salvar((s) => {
      s.pedidos.push({ tema: tema.value, texto: f.texto.value.trim().slice(0, 500), nome: anon ? '' : f.nome.value.trim().slice(0, 60), quando: f.querySelector('input[name=quando]:checked').value, mural: f.mural.checked, data: hoje() });
    });
    ui.oracaoEnviado = true;
    ctx.render();
  },
  troca: (f, ctx) => {
    salvar((s) => { s.escalas[f.dataset.id] = `troca:${f.colega.value}`; });
    ui.trocaAberta = '';
    avisar(`Pedido de troca enviado para ${f.colega.value}.`);
    ctx.render();
  },
  'kids-checkin': (f, ctx) => {
    const criancas = [...f.querySelectorAll('input[name=crianca]:checked')].map((i) => i.value);
    if (mostrarErro('erro-kids', !criancas.length)) return;
    const agora = new Date();
    salvar((s) => { s.kidsCheckin = { criancas, codigo: core.codigoSeguranca(criancas.join() + agora.getTime()), hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }; });
    avisar('Check-in feito. A equipe já sabe que eles chegaram.');
    ctx.render();
  },
  ficha: (f, ctx) => {
    if (mostrarErro('erro-ficha', !f.consente.checked, f.consente)) return;
    salvar((s) => { s.ficha[f.dataset.id] = { alergias: f.alergias.value.trim(), remedios: f.remedios.value.trim(), autorizados: f.autorizados.value.trim(), salvo: true }; });
    ui.fichaAberta = '';
    avisar('Ficha salva.');
    ctx.render();
  },
  perfil: (f) => {
    salvar((s) => { s.nome = f.nome.value.trim().slice(0, 60); s.telefone = f.tel.value.trim(); });
    avisar('Dados salvos.');
  },
  visitante: (f, ctx) => {
    if (mostrarErro('erro-vnome', !f.nome.value.trim(), f.nome)) return;
    if (mostrarErro('erro-vtel', !core.telefoneValido(f.tel.value), f.tel)) return;
    if (mostrarErro('erro-vcons', !f.consente.checked, f.consente)) return;
    const quer = [...f.querySelectorAll('input[name=quer]:checked')].map((i) => i.value);
    salvar((s) => { s.visitantes.push({ nome: f.nome.value.trim().slice(0, 60), tel: core.formatarTelefone(f.tel.value), como: f.como.value, quer, data: hoje() }); });
    ui.visitanteEnviado = true;
    ctx.render();
  },
  'relatorio-celula': (f, ctx) => {
    const presentes = f.querySelectorAll('input[name=presente]:checked').length;
    salvar((s) => { s.relatoriosCelula.push({ celula: D.CELULA.nome, data: hoje(), presentes, visitantes: Math.max(0, Number(f.visitantes.value) || 0), obs: f.obs.value.trim().slice(0, 300) }); });
    avisar('Relatório enviado ao pastor.');
    ctx.render();
  },
};
