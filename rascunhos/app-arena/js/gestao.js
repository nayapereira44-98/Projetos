/* Painel da liderança. O que aparece depende do cargo escolhido em "Ver como". */
import * as core from './core.js';
import * as D from './dados.js';
import { st, salvar, esc, avisar, copiar, baixar, ic, ph, EX, nota, cabecalho, barra, vazio, dataCurta } from './ui.js';

const ui = { membrosAba: 'membros', busca: '', status: 'Todos', conteudoAba: 'devocional', encerrada: false, ata: '', pulpito: false, mostrarNomes: false, kidsMsg: '', recibo: '', verInscritos: '', ministerio: 'Recepção' };

const perfil = () => st().perfil;
const nomePerfil = (id) => (core.PERFIS.find((p) => p.id === id) || {}).nome || id;

function kpi(rotulo, valor, detalhe = '', destaque = false) {
  return `<li class="kpi ${destaque ? 'kpi-alerta' : ''}"><span>${esc(rotulo)}</span><b>${valor}</b>${detalhe ? `<span class="pequeno suave">${detalhe}</span>` : ''}</li>`;
}
function grafico(dados, rotulo) {
  const max = Math.max(...dados.map((d) => d.v), 1);
  return `<figure class="grafico" aria-label="${esc(rotulo)}"><ul>${dados.map((d) => `<li><span class="barra-v" style="height:${Math.round((d.v / max) * 100)}%"><span class="sr">${esc(d.s)}: </span><b>${d.v || ''}</b></span><span class="leg">${esc(d.s)}</span></li>`).join('')}</ul><figcaption class="suave pequeno">${esc(rotulo)}</figcaption></figure>`;
}
function tabela(cab, linhas, cls = '') {
  return `<div class="tabela-rolagem" tabindex="0" role="region" aria-label="Tabela"><table class="tabela ${cls}"><thead><tr>${cab.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${linhas.join('')}</tbody></table></div>`;
}
function frequenciaComApp() {
  const f = D.FREQUENCIA.map((x) => ({ ...x }));
  f[f.length - 1].v = 188 + st().checkins.filter((d) => core.diasDesde(d) < 7).length;
  return f;
}
function pedidosHoje() {
  const base = core.contarPorTema(D.PEDIDOS_EXEMPLO.filter((p) => p.quando === 'hoje'));
  return core.somarContagens(base, core.contarPorTema(st().pedidos.filter((p) => p.quando === 'hoje')));
}

export const TELAS_G = {};

TELAS_G.visao = (nivel) => {
  if (nivel === 'financeiro') {
    const r = core.resumoFinanceiro(D.LANCAMENTOS);
    return `${cabecalho('Visão geral', { sub: 'Como tesouraria, você vê só os números financeiros.', chaveNota: 'g-visao' })}
    <ul class="kpis">${kpi('Entradas no mês', core.moeda(r.entradas))}${kpi('Saídas no mês', core.moeda(r.saidas))}${kpi('Saldo', core.moeda(r.saldo))}${kpi('Pessoas que contribuíram', '148', 'no mês')}</ul>
    <a class="btn" href="#/gestao/financeiro">Abrir financeiro</a>`;
  }
  if (nivel === 'proprio') {
    const celula = perfil() === 'lider-celula';
    const mem = D.MEMBROS.filter((m) => m.celula === D.CELULA.nome);
    const sumidos = core.afastados(mem);
    return `${cabecalho('Visão geral', { sub: celula ? `Só a sua célula: ${D.CELULA.nome}` : 'Só o seu ministério: Recepção', chaveNota: 'g-visao' })}
    ${celula ? `<ul class="kpis">${kpi('Participantes', mem.length)}${kpi('Último encontro', '11 presentes', '2 visitantes')}${kpi('Sem vir há 14+ dias', sumidos.length, 'cuide destes', sumidos.length > 0)}</ul>
      <h2 class="mt">Precisam de uma ligação</h2>${listaSumidos(sumidos)}
      <a class="btn" href="#/gestao/celulas">Enviar relatório e ver presença</a>`
    : `<ul class="kpis">${kpi('Na equipe', D.ESCALA_PAINEL.equipe.length)}${kpi('Confirmaram', '3 de 6')}${kpi('Conflitos na escala', core.encontrarConflitos(escalaLista()).length, '', true)}</ul><a class="btn" href="#/gestao/escalas">Montar escala</a>`}`;
  }
  const sumidos = core.afastados(D.MEMBROS);
  const visit = D.VISITANTES.length + st().visitantes.length;
  const ped = Object.values(pedidosHoje()).reduce((a, b) => a + b, 0);
  return `${cabecalho('Visão geral', { sub: 'O que importa nesta semana', chaveNota: 'g-visao' })}
  <ul class="kpis">
    ${kpi('Membros ativos', '312', `+6 no mês ${EX}`)}
    ${kpi('Presença no domingo', frequenciaComApp()[6].v, 'check-ins no app')}
    ${kpi('Visitantes novos', visit, st().visitantes.length ? `${st().visitantes.length} pelo app agora` : 'nas últimas 3 semanas')}
    ${kpi('Sumidos há 14+ dias', sumidos.length, 'precisam de contato', true)}
    ${perfil() === 'pastor' ? kpi('Pedidos de oração hoje', ped) : ''}
  </ul>
  <div class="grade-2">
    <section class="card">${grafico(frequenciaComApp(), 'Presença por domingo (check-ins)')}</section>
    <section class="card"><h2>Aniversariantes da semana</h2><ul class="lista-down">${D.ANIVERSARIANTES_SEMANA.map((a) => `<li><span><strong>${esc(a.nome)}</strong><span class="suave pequeno">${esc(a.dia)}</span></span><button class="btn btn-p btn-sec" type="button" data-acao="aviso" data-texto="No app real, abre o WhatsApp com mensagem de parabéns pronta.">Parabéns</button></li>`).join('')}</ul></section>
  </div>
  <section class="bloco"><div class="bloco-cab"><h2>Sumidos há 14 dias ou mais</h2><a class="link-seta" href="#/gestao/membros">Ver todos</a></div>${listaSumidos(sumidos)}</section>`;
};
function listaSumidos(lista) {
  if (!lista.length) return vazio('Ninguém sumido. Que bênção!');
  return `<ul class="lista-cards">${lista.map((m) => {
    const ok = st().contatados.includes(m.id);
    return `<li class="card card-linha ${ok ? 'feito' : ''}"><span><strong>${esc(m.nome)}</strong><span class="suave pequeno">${m.dias} dias sem check-in · ${esc(m.celula)}</span></span>
    <span class="acoes-linha"><button class="btn btn-p btn-sec" type="button" data-acao="aviso" data-texto="No app real, abre o WhatsApp com: Oi, sentimos sua falta!">WhatsApp</button><button class="btn btn-p ${ok ? 'btn-sec' : ''}" type="button" data-acao="contatado" data-id="${m.id}" aria-pressed="${ok}">${ok ? 'Contatado ✓' : 'Já falei'}</button></span></li>`;
  }).join('')}</ul>`;
}

TELAS_G.membros = (nivel, p) => {
  if (p[2]) return fichaMembro(p[2], nivel);
  let lista = D.MEMBROS;
  if (nivel === 'proprio') lista = lista.filter((m) => m.celula === D.CELULA.nome);
  const aba = ui.membrosAba;
  const abas = `<div class="abas" role="tablist">${[['membros', 'Membros'], ['visitantes', 'Visitantes'], ['familias', 'Famílias']].map(([k, r]) => `<button role="tab" type="button" aria-selected="${aba === k}" data-acao="g-aba-membros" data-v="${k}">${r}</button>`).join('')}</div>`;
  const sub = nivel === 'proprio' ? `Só a ${D.CELULA.nome}` : nivel === 'nomes' ? 'Tesouraria vê só nomes, para lançar contribuições' : `${lista.length} pessoas de exemplo`;
  if (nivel === 'nomes') {
    return `${cabecalho('Membros', { sub, chaveNota: 'g-membros' })}${tabela(['Nome'], lista.map((m) => `<tr><td>${esc(m.nome)}</td></tr>`))}`;
  }
  let corpo;
  if (aba === 'visitantes') {
    const novos = st().visitantes.map((v) => `<tr class="linha-nova"><td><strong>${esc(v.nome)}</strong><br><span class="pequeno">${esc(v.tel)}</span></td><td>${esc(dataCurta(v.data))}</td><td>${esc(v.como)}</td><td>${esc(v.quer.join(', ') || '—')}</td><td><span class="selo selo-alerta">Novo · pelo app</span></td></tr>`);
    corpo = `<p class="suave pequeno">Do "Primeira vez aqui" direto para cá. Cada visitante precisa de um responsável.</p>
    ${tabela(['Nome', 'Quando', 'Como conheceu', 'Interesse / responsável', 'Etapa'], [...novos, ...D.VISITANTES.map((v) => `<tr><td>${esc(v.nome)}</td><td>${esc(v.quando)}</td><td>${esc(v.origem)}</td><td>${esc(v.resp)}</td><td><span class="selo selo-claro">${esc(v.etapa)}</span></td></tr>`)])}
    <p class="pequeno suave">Etapas: Novo → Contatado → Foi a uma célula → Curso de membros → Membro.</p>`;
  } else if (aba === 'familias') {
    const fam = {};
    lista.forEach((m) => { (fam[m.familia] = fam[m.familia] || []).push(m.nome); });
    corpo = `<ul class="grade-cards">${Object.entries(fam).slice(0, 12).map(([f, ns]) => `<li class="card"><strong>${esc(f)}</strong><span class="suave pequeno">${esc(ns.join(', '))}</span></li>`).join('')}</ul>`;
  } else {
    const b = core.semAcento(ui.busca);
    const filtrada = lista.filter((m) => (ui.status === 'Todos' || (ui.status === 'Sumidos' ? core.diasDesde(m.ultimaPresenca) >= 14 : m.status === ui.status)) && (!b || core.semAcento(m.nome).includes(b)));
    corpo = `<div class="filtros">
      <label class="label" for="busca-m">Buscar</label><input id="busca-m" type="search" data-filtro="membros" value="${esc(ui.busca)}" placeholder="Nome">
      <label class="label" for="status-m">Situação</label><select id="status-m" data-filtro="status">${['Todos', 'Membro', 'Congregado', 'Sumidos'].map((s) => `<option ${ui.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
    </div>
    <p class="suave pequeno" aria-live="polite">${filtrada.length} encontrados</p>
    ${tabela(['Nome', 'Situação', 'Célula', 'Ministério', 'Última presença'], filtrada.map((m) => {
      const d = core.diasDesde(m.ultimaPresenca);
      return `<tr><td><a href="#/gestao/membros/${m.id}">${esc(m.nome)}</a></td><td>${esc(m.status)}</td><td>${esc(m.celula)}</td><td>${esc(m.ministerio)}</td><td class="${d >= 14 ? 'alerta-txt' : ''}">${d >= 14 ? `${d} dias ⚠` : `há ${d} dias`}</td></tr>`;
    }))}
    ${nivel === 'total' ? '<button class="btn btn-sec" type="button" data-acao="aviso" data-texto="No app real, abre o cadastro. O membro também pode se cadastrar sozinho pelo app.">Cadastrar pessoa</button>' : ''}`;
  }
  return `${cabecalho('Membros e visitantes', { sub, chaveNota: 'g-membros' })}${abas}${corpo}`;
};
function fichaMembro(id, nivel) {
  const m = D.MEMBROS.find((x) => x.id === id);
  if (!m || (nivel === 'proprio' && m.celula !== D.CELULA.nome)) return `${cabecalho('Ficha', { voltar: '#/gestao/membros' })}${vazio('Pessoa não encontrada ou fora do seu grupo.')}`;
  const d = core.diasDesde(m.ultimaPresenca);
  return `${cabecalho(m.nome, { voltar: '#/gestao/membros', sub: `${esc(m.status)} desde ${esc(m.desde)}` })}
  <div class="grade-2">
    <section class="card"><div class="perfil-topo">${ph('[Foto]', 'ph-avatar-g')}<div><strong class="t-g">${esc(m.nome)}</strong><span class="suave">(00) 9xxxx-xxxx · ${esc(m.aniversario)}</span></div></div>
      <dl class="horarios"><dt>Família</dt><dd>${esc(m.familia)}</dd><dt>Célula</dt><dd>${esc(m.celula)}</dd><dt>Ministério</dt><dd>${esc(m.ministerio)}</dd><dt>Última presença</dt><dd class="${d >= 14 ? 'alerta-txt' : ''}">há ${d} dias</dd></dl>
    </section>
    <section class="card"><h2>Presença nas últimas 8 semanas</h2><ul class="semanas-grade">${Array.from({ length: 8 }, (_, i) => `<li class="${(i * 7) < 56 - d ? 'on' : ''}"></li>`).join('')}</ul>
      ${perfil() === 'pastor' ? '<h2 class="mt">Anotações pastorais</h2><p class="suave pequeno">Só o pastor vê.</p><textarea rows="3" aria-label="Anotações pastorais" placeholder="[Ex.: visitar em casa; mudou de emprego]"></textarea>' : ''}
    </section>
  </div>
  <div class="acoes-2"><button class="btn" type="button" data-acao="aviso" data-texto="No app real, abre o WhatsApp.">Chamar no WhatsApp</button>${nivel === 'total' ? '<button class="btn btn-sec" type="button" data-acao="aviso" data-texto="No app real, abre a edição da ficha.">Editar ficha</button>' : ''}</div>`;
}

TELAS_G.celulas = (nivel) => {
  const meus = st().relatoriosCelula.map((r) => ({ ...r, novo: true }));
  let lista = [...meus.reverse(), ...D.RELATORIOS_CELULA];
  if (nivel === 'proprio') lista = lista.filter((r) => r.celula === D.CELULA.nome);
  return `${cabecalho('Células', { sub: nivel === 'proprio' ? 'Só a sua célula' : '4 células de exemplo', chaveNota: 'g-celulas' })}
  ${nivel === 'proprio' ? '<a class="btn" href="#/celula">Preencher relatório do encontro (no celular)</a>' : ph('[Mapa das células]', 'ph-mapa')}
  <h2 class="mt">Últimos relatórios</h2>
  ${tabela(['Célula', 'Data', 'Presentes', 'Visitantes', 'Observação'], lista.map((r) => `<tr class="${r.novo ? 'linha-nova' : ''}"><td>${esc(r.celula)}${r.novo ? ' <span class="selo selo-alerta">novo</span>' : ''}</td><td>${r.data ? esc(dataCurta(r.data)) : '—'}</td><td>${r.data ? r.presentes : '—'}</td><td>${r.data ? r.visitantes : '—'}</td><td>${r.data ? esc(r.obs || '—') : `<span class="alerta-txt">Não enviado</span> <button class="btn btn-p btn-sec" type="button" data-acao="aviso" data-texto="Lembrete enviado ao líder (simulado).">Lembrar líder</button>`}</td></tr>`))}`;
};

function escalaLista() {
  const atual = st().escalaPainel || D.ESCALA_PAINEL.inicial;
  return Object.entries(atual).map(([k, pessoa]) => { const [culto, funcao] = k.split('|'); return { culto, funcao, pessoa }; });
}
TELAS_G.escalas = (nivel) => {
  const E = D.ESCALA_PAINEL;
  const atual = st().escalaPainel || E.inicial;
  const conflitos = core.encontrarConflitos(escalaLista(), E.indisponiveis);
  const vazios = escalaLista().filter((e) => !e.pessoa).length;
  return `${cabecalho('Ministérios e escalas', { sub: nivel === 'proprio' ? 'Só o seu ministério: Recepção' : 'Escolha o ministério', chaveNota: 'g-escalas' })}
  ${nivel === 'proprio' ? '' : `<label class="label" for="min-sel">Ministério</label><select id="min-sel" data-acao-change="g-ministerio">${D.MINISTERIOS.map((m) => `<option ${ui.ministerio === m.nome ? 'selected' : ''}>${esc(m.nome)}</option>`).join('')}</select>${ui.ministerio !== 'Recepção' ? '<p class="suave pequeno">Protótipo: só a Recepção tem escala de exemplo.</p>' : ''}`}
  <h2 class="mt">Escala de dezembro · Recepção ${EX}</h2>
  <div class="aviso-box ${conflitos.length ? 'alerta' : 'ok'}" role="status" aria-live="polite">${conflitos.length ? `<strong>${conflitos.length} ${conflitos.length === 1 ? 'conflito' : 'conflitos'}:</strong><ul>${conflitos.map((c) => `<li>${esc(c.texto)}</li>`).join('')}</ul>` : '<strong>Sem conflitos.</strong>'}${vazios ? `<p>${vazios} ${vazios === 1 ? 'vaga sem ninguém' : 'vagas sem ninguém'}.</p>` : ''}</div>
  ${tabela(['Função', ...E.cultos], E.funcoes.map((f) => `<tr><th scope="row">${esc(f)}</th>${E.cultos.map((c) => {
    const k = `${c}|${f}`;
    const ruim = conflitos.some((x) => x.culto === c && x.pessoa === atual[k]);
    return `<td><label class="sr" for="esc-${esc(k)}">${esc(f)} em ${esc(c)}</label><select id="esc-${esc(k)}" class="${ruim ? 'sel-alerta' : ''}" data-acao-change="g-escala" data-k="${esc(k)}"><option value="">— vazio —</option>${E.equipe.map((p) => `<option ${atual[k] === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></td>`;
  }).join('')}</tr>`), 'tabela-escala')}
  <div class="grade-2 mt">
  <section class="card"><h2>Quem confirmou</h2><ul class="lista-down">${E.equipe.map((p) => { const s = E.status[p]; return `<li><span>${esc(p)}${E.indisponiveis[p] ? `<span class="suave pequeno"> · não pode ${esc(E.indisponiveis[p].join(', '))}</span>` : ''}</span><span class="selo ${s === 'confirmou' ? '' : s === 'recusou' ? 'selo-alerta' : 'selo-claro'}">${s}</span></li>`; }).join('')}</ul></section>
  <section class="card"><h2>Publicar</h2><p>Cada pessoa recebe um aviso no app para confirmar. Quem não responder em 3 dias recebe lembrete.</p><button class="btn btn-bloco" type="button" data-acao="g-publicar-escala">Publicar e avisar a equipe</button><button class="link-seta" type="button" data-acao="g-escala-reset">Voltar à escala inicial</button></section>
  </div>`;
};

TELAS_G.eventos = (nivel) => {
  const comInsc = D.EVENTOS.filter((e) => e.inscricao);
  return `${cabecalho('Eventos e inscrições', { sub: nivel === 'ver' ? 'Você pode ver, mas não editar' : 'Vagas, pagamentos e listas', chaveNota: 'g-eventos' })}
  ${tabela(['Evento', 'Data', 'Inscritos', 'Valor', 'Arrecadado', ''], comInsc.map((e) => {
    const meu = st().inscricoes[e.id];
    const n = e.inscricao.inscritos + (meu ? meu.pessoas.length : 0);
    return `<tr><td><strong>${esc(e.titulo)}</strong></td><td>${esc(dataCurta(e.data))}</td><td>${n} / ${e.inscricao.vagas}${barra((n / e.inscricao.vagas) * 100, 'Vagas')}</td><td>${e.inscricao.preco ? core.moeda(e.inscricao.preco) : 'Grátis'}</td><td>${e.inscricao.preco ? core.moeda(n * e.inscricao.preco) : '—'}</td><td><button class="btn btn-p btn-sec" type="button" data-acao="g-inscritos" data-id="${e.id}">${ui.verInscritos === e.id ? 'Fechar' : 'Inscritos'}</button></td></tr>
    ${ui.verInscritos === e.id ? `<tr><td colspan="6"><ul class="chips-lista">${meu ? `<li class="li-novo">${esc(meu.pessoas.join(', '))} (você, pelo protótipo)</li>` : ''}${D.MEMBROS.slice(3, 11).map((m) => `<li>${esc(m.nome)}</li>`).join('')}<li>+ ${e.inscricao.inscritos - 8} pessoas</li></ul><button class="btn btn-p btn-sec" type="button" data-acao="g-csv-inscritos" data-id="${e.id}">${ic('download')} Baixar lista de presença</button></td></tr>` : ''}`;
  }))}
  ${nivel === 'ver' ? '' : '<button class="btn" type="button" data-acao="aviso" data-texto="No app real, abre o formulário de novo evento (título, data, vagas, valor).">Criar evento</button>'}`;
};

TELAS_G.comunicacao = (nivel) => {
  const proprio = nivel === 'proprio';
  const grupo = perfil() === 'lider-celula' ? D.CELULA.nome : 'Ministério de Recepção';
  const opcoes = proprio ? [grupo] : ['Toda a igreja', 'Membros', 'Visitantes recentes', 'Aniversariantes da semana', 'Líderes', ...D.CELULAS_PERTO.map((c) => c.nome), ...D.MINISTERIOS.map((m) => `Ministério de ${m.nome}`)];
  return `${cabecalho('Comunicação', { sub: proprio ? `Você só pode avisar: ${grupo}` : 'Avisos no app e no WhatsApp (simulado)', chaveNota: 'g-comunicacao' })}
  <div class="grade-2">
  <form class="form card" data-form="g-aviso" novalidate>
    <label class="label" for="av-tit">Título</label><input id="av-tit" name="titulo" maxlength="60" placeholder="Ex.: Ensaio da Cantata hoje">
    <p class="erro" id="erro-av" hidden>Escreva título e mensagem.</p>
    <label class="label" for="av-txt">Mensagem</label><textarea id="av-txt" name="texto" rows="3" maxlength="200"></textarea>
    <label class="label" for="av-para">Para quem</label><select id="av-para" name="para">${opcoes.map((o) => `<option>${esc(o)}</option>`).join('')}</select>
    <fieldset><legend>Por onde</legend><label class="check"><input type="checkbox" name="app" checked> Aviso no app (grátis)</label><label class="check"><input type="checkbox" name="wa"> WhatsApp (simulado: tem custo por mensagem)</label></fieldset>
    <button class="btn btn-bloco" type="submit">Enviar aviso</button>
    <p class="suave pequeno">Depois de enviar, abra "Avisos" no app do membro para ver chegando.</p>
  </form>
  <section class="card"><h2>Enviados</h2><ul class="lista-down">${[...st().comunicados].reverse().map((c) => `<li class="li-novo"><span><strong>${esc(c.titulo)}</strong><span class="suave pequeno">${esc(c.para)} · agora</span></span></li>`).join('')}
    <li><span><strong>Inscrições da Conferência</strong><span class="suave pequeno">Toda a igreja · ontem · 61% abriram</span></span></li>
    <li><span><strong>Estudo 12 disponível</strong><span class="suave pequeno">Células · 2 dias · 74% abriram</span></span></li></ul></section>
  </div>`;
};

TELAS_G.conteudo = () => {
  const aba = ui.conteudoAba;
  const campos = {
    devocional: '<label class="label" for="ct-tit">Título</label><input id="ct-tit" name="titulo" maxlength="80"><label class="label" for="ct-ref">Texto bíblico</label><input id="ct-ref" name="ref" maxlength="40" placeholder="Ex.: Salmos 23"><label class="label" for="ct-txt">Reflexão</label><textarea id="ct-txt" name="texto" rows="5" maxlength="2000"></textarea>',
    noticia: '<label class="label" for="ct-tit">Título</label><input id="ct-tit" name="titulo" maxlength="80"><label class="label" for="ct-txt">Texto</label><textarea id="ct-txt" name="texto" rows="5" maxlength="2000"></textarea><p class="suave pequeno">Foto: [enviar imagem] (no app real)</p>',
    resumo: '<label class="label" for="ct-tit">Título da mensagem</label><input id="ct-tit" name="titulo" maxlength="80"><label class="label" for="ct-preg">Pregador</label><input id="ct-preg" name="pregador" maxlength="60"><label class="label" for="ct-ref">Texto-base</label><input id="ct-ref" name="ref" maxlength="40"><label class="label" for="ct-txt">Pontos principais (um por linha)</label><textarea id="ct-txt" name="texto" rows="4" maxlength="1000"></textarea>',
  };
  const onde = { devocional: '#/biblia/devocional', noticia: '#/jornal', resumo: '#/mensagens' };
  return `${cabecalho('Conteúdo', { sub: 'Publicar sem mexer em código', chaveNota: 'g-conteudo' })}
  <div class="abas" role="tablist">${[['devocional', 'Devocional'], ['noticia', 'Notícia'], ['resumo', 'Resumo do culto']].map(([k, r]) => `<button role="tab" type="button" aria-selected="${aba === k}" data-acao="g-aba-conteudo" data-v="${k}">${r}</button>`).join('')}</div>
  <div class="grade-2">
  <form class="form card" data-form="g-conteudo" data-tipo="${aba}" novalidate>${campos[aba]}<p class="erro" id="erro-ct" hidden>Preencha título e texto.</p><button class="btn btn-bloco" type="submit">Publicar no app</button></form>
  <section class="card"><h2>Publicados por você</h2>${st().publicados.length ? `<ul class="lista-down">${[...st().publicados].reverse().map((x) => `<li><span><strong>${esc(x.titulo)}</strong><span class="suave pequeno">${esc(x.tipo)} · ${esc(dataCurta(x.data))}</span></span><a class="btn btn-p btn-sec" href="${onde[x.tipo]}">Ver no app</a></li>`).join('')}</ul>` : vazio('Nada publicado ainda. Publique e veja no app do membro.')}</section>
  </div>`;
};

TELAS_G.oracao = (nivel) => {
  const cont = pedidosHoje();
  const frase = core.fraseDoPulpito(cont);
  if (ui.pulpito) {
    return `<div class="pulpito"><p class="rotulo">Primeira oração · culto de hoje</p><p class="pulpito-frase">${esc(frase)}</p><button class="btn btn-claro" type="button" data-acao="g-pulpito">Sair do modo púlpito</button></div>`;
  }
  const textos = [...st().pedidos.map((p) => ({ ...p, novo: true })).reverse(), ...D.PEDIDOS_EXEMPLO];
  return `${cabecalho('Pedidos de oração', { sub: 'Visão da equipe (não aparece para o público)', chaveNota: 'g-oracao' })}
  <section class="hero"><span class="rotulo">Frase para quem conduz a primeira oração</span><p class="t-g">${esc(frase)}</p>
    <div class="acoes-2"><button class="btn btn-claro" type="button" data-acao="g-copiar-frase" data-texto="${esc(frase)}">${ic('copiar')} Copiar frase</button><button class="btn btn-contorno-claro" type="button" data-acao="g-pulpito">Modo púlpito (letra gigante)</button></div></section>
  <ul class="contadores">${core.TEMAS_ORACAO.map((t) => `<li><b>${cont[t.id]}</b><span>${esc(t.rotulo)}</span></li>`).join('')}</ul>
  ${nivel === 'total' ? `<h2 class="mt">Pedidos com texto</h2><p class="suave pequeno">Só pastor e intercessão veem os textos. Pedidos somem depois de 30 dias.</p>
    <ul class="lista-cards">${textos.filter((x) => x.texto).map((x) => `<li class="card ${x.novo ? 'li-novo' : ''}"><span class="tag">${esc((core.TEMAS_ORACAO.find((t) => t.id === x.tema) || {}).rotulo)}</span><p>${esc(x.texto)}</p><span class="suave pequeno">${esc(x.nome || 'Anônimo')} · ${x.quando === 'hoje' ? 'culto de hoje' : 'durante a semana'}${x.novo ? ' · enviado agora pelo app' : ''}</span></li>`).join('')}</ul>`
    : `<div class="aviso-box">${ic('perfil')} Como ${esc(nomePerfil(perfil()))}, você vê só a contagem. Os textos ficam com o pastor e a intercessão.</div>`}`;
};

TELAS_G.financeiro = (nivel) => {
  const lanc = [...(st().lancamentosExtra || []), ...D.LANCAMENTOS];
  const r = core.resumoFinanceiro(lanc);
  const somado = nivel === 'somado';
  const cats = Object.entries(r.porCategoria);
  const maxCat = Math.max(...cats.map(([, v]) => Math.abs(v)), 1);
  const totalDiz = D.DIZIMOS_MEMBROS.reduce((s, d) => s + d.mes, 0);
  return `${cabecalho('Financeiro', { sub: somado ? 'Como pastor, você vê totais. Valores por pessoa ficam com a tesouraria.' : 'Dezembro de 2026 · números de exemplo', chaveNota: 'g-financeiro' })}
  <ul class="kpis">${kpi('Entradas', core.moeda(r.entradas))}${kpi('Saídas', core.moeda(r.saidas))}${kpi('Saldo do período', core.moeda(r.saldo))}${kpi('Campanha do salão', `${Math.round((D.CAMPANHA.arrecadado / D.CAMPANHA.meta) * 100)}%`, core.moeda(D.CAMPANHA.arrecadado))}</ul>
  <div class="grade-2">
    <section class="card"><h2>Por categoria</h2><ul class="barras-h">${cats.map(([c, v]) => `<li><span>${esc(c)}</span><span class="bh"><i class="${v < 0 ? 'neg' : ''}" style="width:${Math.round((Math.abs(v) / maxCat) * 100)}%"></i></span><b>${core.moeda(v)}</b></li>`).join('')}</ul></section>
    <section class="card"><h2>Dízimos por pessoa</h2>
      ${somado ? `<p>Total do mês: <strong>${core.moeda(totalDiz)}</strong> de ${D.DIZIMOS_MEMBROS.filter((d) => d.mes).length} pessoas.</p><div class="aviso-box">${ic('perfil')} Nomes e valores individuais: só a tesouraria. (Decidir com o pastor.)</div>`
      : `<label class="interruptor"><input type="checkbox" role="switch" data-acao="g-nomes" ${ui.mostrarNomes ? 'checked' : ''}><span>Mostrar nomes na tela</span></label>
      ${tabela(['Pessoa', 'Mês', 'Ano'], D.DIZIMOS_MEMBROS.map((d) => `<tr><td>${esc(ui.mostrarNomes ? d.nome : core.nomeReservado(d.nome))}</td><td>${core.moeda(d.mes)}</td><td>${core.moeda(d.ano)}</td></tr>`))}
      <p class="suave pequeno">Nomes escondidos por padrão, para ninguém ver de relance na tela.</p>`}
    </section>
  </div>
  <section class="bloco"><div class="bloco-cab"><h2>Lançamentos</h2><button class="btn btn-p btn-sec" type="button" data-acao="g-csv-fin">${ic('download')} Baixar planilha (CSV)</button></div>
  ${tabela(['Data', 'Descrição', 'Categoria', 'Valor'], lanc.map((l) => `<tr><td>${esc(dataCurta(l.data))}</td><td>${esc(l.desc)}</td><td>${esc(l.categoria)}</td><td class="${l.tipo === 'saida' ? 'alerta-txt' : ''}">${l.tipo === 'saida' ? '−' : '+'} ${core.moeda(l.valor)}</td></tr>`))}</section>
  ${somado ? '' : `<div class="grade-2">
  <form class="form card" data-form="g-lancamento" novalidate><h2>Novo lançamento</h2>
    <label class="label" for="l-desc">Descrição</label><input id="l-desc" name="desc" maxlength="80">
    <label class="label" for="l-cat">Categoria</label><select id="l-cat" name="categoria">${['Dízimos', 'Ofertas', 'Missões', 'Campanhas', 'Manutenção', 'Ação social', 'Ministérios', 'Pessoal'].map((c) => `<option>${c}</option>`).join('')}</select>
    <label class="label" for="l-tipo">Tipo</label><select id="l-tipo" name="tipo"><option value="entrada">Entrada</option><option value="saida">Saída</option></select>
    <label class="label" for="l-valor">Valor (R$)</label><input id="l-valor" name="valor" inputmode="decimal" placeholder="0,00">
    <p class="erro" id="erro-lanc" hidden>Preencha descrição e valor.</p>
    <button class="btn btn-bloco" type="submit">Lançar</button></form>
  <section class="card"><h2>Recibo</h2><label class="label" for="rec-p">Pessoa</label><select id="rec-p">${D.DIZIMOS_MEMBROS.map((d) => `<option>${esc(d.nome)}</option>`).join('')}</select>
    <button class="btn btn-sec btn-bloco" type="button" data-acao="g-recibo">Gerar recibo do ano</button>
    ${ui.recibo ? `<pre class="recibo">${esc(ui.recibo)}</pre>` : ''}</section></div>`}`;
};

TELAS_G.kids = (nivel) => {
  const meus = st().kidsCheckin ? st().kidsCheckin.criancas.map((c) => ({ crianca: c, sala: (D.KIDS_SALAS[c] || 'Kids').split(' (')[0], entrada: st().kidsCheckin.hora, resp: 'Ana S. (você)', alerta: (st().ficha[c] || {}).alergias || '', codigo: st().kidsCheckin.codigo, novo: true })) : [];
  const lista = [...meus, ...D.KIDS_NA_SALA];
  const porSala = {};
  lista.forEach((k) => { porSala[k.sala] = (porSala[k.sala] || 0) + 1; });
  return `${cabecalho('Kids', { sub: 'Culto de domingo, 10h', chaveNota: 'g-kids' })}
  <ul class="kpis">${Object.entries(porSala).map(([s, n]) => kpi(s, n, 'crianças')).join('')}${kpi('Com alerta de saúde', lista.filter((k) => k.alerta).length, '', true)}</ul>
  ${tabela(['Criança', 'Sala', 'Entrada', 'Responsável', 'Saúde'], lista.map((k) => `<tr class="${k.novo ? 'linha-nova' : ''}"><td><strong>${esc(k.crianca)}</strong></td><td>${esc(k.sala)}</td><td>${esc(k.entrada)}</td><td>${esc(k.resp)}</td><td class="${k.alerta ? 'alerta-txt' : ''}">${esc(k.alerta || '—')}</td></tr>`))}
  ${nivel === 'ver' ? '' : `<form class="form card mt" data-form="g-checkout" novalidate><h2>Saída segura</h2><label class="label" for="k-cod">Código de 4 números do responsável (ou leia o QR)</label><input id="k-cod" name="codigo" inputmode="numeric" maxlength="4" class="campo-codigo"><button class="btn btn-bloco" type="submit">Conferir e liberar</button><p class="status" role="status" aria-live="polite">${esc(ui.kidsMsg)}</p><p class="suave pequeno">Teste com 4821 ou com o código do check-in que você fez no app.</p></form>`}`;
};

TELAS_G.ebd = (nivel) => `${cabecalho('Ensino / EBD', { sub: nivel === 'ver' ? 'Você pode ver, mas não editar' : 'Turmas, chamada e material', chaveNota: 'g-ebd' })}
  ${tabela(['Turma', 'Professor', 'Aulas', 'Presença média', 'Próxima'], D.EBD.map((t) => `<tr><td><strong>${esc(t.nome)}</strong></td><td>${esc(t.prof)}</td><td>${t.aula}/${t.total}</td><td>${t.freq ? `${t.freq}%` : '—'}</td><td>${esc(t.proxima)}</td></tr>`))}
  ${nivel === 'ver' ? '' : `<form class="form card mt" data-form="g-chamada"><h2>Chamada · Fundamentos da fé, aula 5</h2><div class="grade-check">${D.MEMBROS.slice(0, 10).map((m) => `<label class="check"><input type="checkbox" name="aluno" checked> ${esc(m.nome)}</label>`).join('')}</div><button class="btn" type="submit">Salvar chamada</button></form>`}`;

TELAS_G.patrimonio = (nivel) => `${cabecalho('Patrimônio e salas', { sub: nivel === 'ver' ? 'Você pode ver, mas não editar' : 'Bens da igreja e reservas', chaveNota: 'g-patrimonio' })}
  <h2>Bens</h2>${tabela(['Etiqueta', 'Item', 'Local', 'Situação'], D.PATRIMONIO.map((b) => `<tr><td>${esc(b.etiqueta)}</td><td>${esc(b.item)}</td><td>${esc(b.local)}</td><td>${esc(b.estado)}</td></tr>`))}
  <h2 class="mt">Reservas de salas e equipamentos</h2>${tabela(['O quê', 'Quando', 'Quem', 'Situação'], D.RESERVAS.map((r) => `<tr><td>${esc(r.sala)}</td><td>${esc(r.quando)}</td><td>${esc(r.quem)}</td><td><span class="selo ${r.status === 'Confirmada' ? '' : 'selo-alerta'}">${esc(r.status)}</span></td></tr>`))}
  ${nivel === 'ver' ? '' : '<button class="btn btn-sec" type="button" data-acao="aviso" data-texto="No app real, abre o formulário de reserva.">Nova reserva</button>'}`;

TELAS_G.assembleia = () => {
  const a = D.ASSEMBLEIA;
  const pres = a.presentes + (st().presencaAssembleia ? 1 : 0);
  const resultados = a.pauta.map((item) => {
    const base = a.votosExemplo[item.id];
    const votos = [...Array(base.sim).fill('sim'), ...Array(base.nao).fill('nao'), ...Array(base.abstencao).fill('abstencao')];
    if (st().votos[item.id]) votos.push(st().votos[item.id]);
    return { item, r: core.resultadoVotacao(votos) };
  });
  return `${cabecalho(a.titulo, { sub: `${esc(dataCurta(a.data))} · ${a.hora.replace(':', 'h')}`, chaveNota: 'g-assembleia' })}
  <ul class="kpis">${kpi('Presentes', `${pres} / ${a.aptos}`)}${kpi('Quórum mínimo', `${a.quorum}%`, core.temQuorum(pres, a.aptos, a.quorum) ? 'atingido' : 'ainda não')}${kpi('Votação', ui.encerrada ? 'Encerrada' : 'Aberta')}</ul>
  ${ui.encerrada ? tabela(['Item', 'A favor', 'Contra', 'Abstenção', 'Resultado'], resultados.map(({ item, r }) => `<tr><td>${esc(item.titulo)}</td><td>${r.sim}</td><td>${r.nao}</td><td>${r.abstencao}</td><td><strong>${r.aprovado ? 'Aprovado' : 'Não aprovado'}</strong></td></tr>`))
    : `<ul class="lista-cards">${a.pauta.map((p) => `<li class="card"><strong>${esc(p.titulo)}</strong><span class="suave pequeno">${esc(p.desc)} · votos em andamento (secretos)</span></li>`).join('')}</ul>`}
  <div class="acoes-2 mt"><button class="btn" type="button" data-acao="g-encerrar">${ui.encerrada ? 'Reabrir votação' : 'Encerrar votação e ver resultado'}</button>${ui.encerrada ? '<button class="btn btn-sec" type="button" data-acao="g-ata">Gerar rascunho da ata</button>' : ''}</div>
  ${ui.ata ? `<label class="label mt" for="ata">Rascunho da ata</label><textarea id="ata" rows="10">${esc(ui.ata)}</textarea><button class="btn btn-sec" type="button" data-acao="copiar" data-texto="${esc(ui.ata)}">${ic('copiar')} Copiar ata</button>` : ''}`;
};

TELAS_G.relatorios = (nivel) => {
  const fin = nivel === 'financeiro' || nivel === 'total';
  const r = core.resumoFinanceiro(D.LANCAMENTOS);
  const cresc = [{ s: 'Jul', v: 288 }, { s: 'Ago', v: 291 }, { s: 'Set', v: 297 }, { s: 'Out', v: 301 }, { s: 'Nov', v: 306 }, { s: 'Dez', v: 312 }];
  return `${cabecalho('Relatórios', { sub: nivel === 'financeiro' ? 'Só os financeiros' : 'Para a reunião de liderança', chaveNota: 'g-relatorios' })}
  <div class="grade-2">
    ${nivel === 'financeiro' ? '' : `<section class="card">${grafico(frequenciaComApp().slice(0, 7), 'Presença por domingo')}</section><section class="card">${grafico(cresc, 'Membros ativos por mês')}</section>
    <section class="card"><h2>Células</h2><p>4 células · média de 11 pessoas · 1 relatório atrasado.</p></section>
    <section class="card"><h2>Visitantes</h2><p>${D.VISITANTES.length + st().visitantes.length} nas últimas 3 semanas · 1 já no curso de membros.</p></section>`}
    ${fin ? `<section class="card"><h2>Financeiro do mês</h2><p>Entradas ${core.moeda(r.entradas)} · saídas ${core.moeda(r.saidas)} · saldo ${core.moeda(r.saldo)}</p></section>` : ''}
  </div>
  <button class="btn btn-sec" type="button" data-acao="g-csv-rel">${ic('download')} Baixar resumo (CSV)</button>`;
};

TELAS_G.usuarios = () => `${cabecalho('Usuários e permissões', { sub: 'Quem vê o quê. Troque o "Ver como" no topo para testar.', chaveNota: 'g-usuarios' })}
  ${tabela(['Módulo', ...core.PERFIS.filter((p) => p.id !== 'visitante' && p.id !== 'membro').map((p) => esc(p.nome))], core.MODULOS.map((m) => `<tr><th scope="row">${esc(m.nome)}</th>${core.PERFIS.filter((p) => p.id !== 'visitante' && p.id !== 'membro').map((p) => { const n = core.nivelAcesso(p.id, m.id); return `<td class="${n ? '' : 'suave'}">${n ? esc(core.NIVEIS_ACESSO[n]) : '—'}</td>`; }).join('')}</tr>`), 'tabela-perm')}
  <p class="suave pequeno">Membros e visitantes não acessam o painel. Uma pessoa pode ter mais de um cargo (ex.: líder de célula e de ministério).</p>
  <h2 class="mt">Pessoas com acesso ${EX}</h2>
  ${tabela(['Pessoa', 'Cargo', 'Último acesso'], [['[Pastor]', 'Pastor', 'hoje'], ['[Secretária]', 'Secretaria', 'hoje'], ['[Tesoureiro]', 'Tesouraria', 'ontem'], ['Carlos e Renata', 'Líder de célula', 'há 2 dias'], ['[Líder de Mídia]', 'Líder de ministério + Conteúdo', 'hoje']].map((l) => `<tr>${l.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`))}
  <button class="btn btn-sec" type="button" data-acao="aviso" data-texto="No app real: escolhe a pessoa, o cargo, e ela recebe acesso no próprio app.">Dar acesso a alguém</button>`;

TELAS_G.configuracoes = () => `${cabecalho('Configurações da igreja', { chaveNota: 'g-configuracoes' })}
  <div class="grade-2">
  <form class="form card" data-form="g-config"><h2>Dados</h2>
    <label class="label" for="c-nome">Nome da igreja</label><input id="c-nome" value="${esc(D.IGREJA.nome)}">
    <label class="label" for="c-pix">Chave Pix</label><input id="c-pix" value="${esc(D.IGREJA.pix)}">
    <label class="label" for="c-wa">WhatsApp da secretaria</label><input id="c-wa" value="${esc(D.IGREJA.whatsapp)}">
    <button class="btn" type="submit">Salvar</button></form>
  <section class="card"><h2>Módulos ligados</h2>${['Kids', 'Ensino / EBD', 'Assembleia', 'Mural da comunidade', 'Mural de oração', 'Conquistas e sequência', 'Patrimônio'].map((m, i) => `<label class="interruptor"><input type="checkbox" role="switch" ${i < 6 ? 'checked' : ''}><span>${m}</span></label>`).join('')}
  <p class="suave pequeno">Desligar esconde o módulo do app do membro.</p></section>
  <section class="card"><h2>Privacidade (LGPD)</h2><dl class="horarios"><dt>Pedidos de oração</dt><dd>apagar após 30 dias</dd><dt>Ficha de saúde Kids</dt><dd>revisar todo ano</dd><dt>Visitantes sem retorno</dt><dd>apagar após 6 meses</dd><dt>Dízimos</dt><dd>guardar 5 anos (lei)</dd></dl></section>
  <section class="card"><h2>Cópia de segurança</h2><p>Baixe tudo em um arquivo. No app real, o backup também é automático, todo dia.</p><button class="btn btn-sec" type="button" data-acao="baixar-dados">${ic('download')} Baixar cópia (exemplo)</button></section>
  </div>`;

/* Tela de "sem acesso": mostra quem pode ver, para demonstrar as permissões. */
export function semAcesso(modulo) {
  const m = core.MODULOS.find((x) => x.id === modulo);
  return `${cabecalho(m ? m.nome : 'Sem acesso')}
  <div class="aviso-box alerta"><strong>Seu cargo (${esc(nomePerfil(perfil()))}) não vê esta parte.</strong><p>Quem vê: ${esc(core.quemVe(modulo).join(', ') || 'ninguém')}.</p></div>
  <p>Troque o "Ver como" no topo para testar outro cargo.</p>`;
}

/* ===================== AÇÕES ===================== */
export const ACOES_G = {
  contatado: (el, ctx) => { salvar((s) => { s.contatados = s.contatados.includes(el.dataset.id) ? s.contatados.filter((x) => x !== el.dataset.id) : [...s.contatados, el.dataset.id]; }); ctx.render(); },
  'g-aba-membros': (el, ctx) => { ui.membrosAba = el.dataset.v; ctx.render(); },
  'g-aba-conteudo': (el, ctx) => { ui.conteudoAba = el.dataset.v; ctx.render(); },
  'g-publicar-escala': () => avisar('Escala publicada. A equipe recebeu o aviso (simulado).'),
  'g-escala-reset': (el, ctx) => { salvar((s) => { s.escalaPainel = null; }); ctx.render(); },
  'g-inscritos': (el, ctx) => { ui.verInscritos = ui.verInscritos === el.dataset.id ? '' : el.dataset.id; ctx.render(); },
  'g-csv-inscritos': (el) => {
    const e = D.EVENTOS.find((x) => x.id === el.dataset.id);
    baixar(`inscritos-${e.id}.csv`, ['Nome;Presente', ...D.MEMBROS.slice(3, 11).map((m) => `${m.nome};`)].join('\n'), 'text/csv');
  },
  'g-copiar-frase': async (el) => { const ok = await copiar(el.dataset.texto); avisar(ok ? 'Frase copiada.' : 'Não deu para copiar.'); },
  'g-pulpito': (el, ctx) => { ui.pulpito = !ui.pulpito; ctx.render(); },
  'g-nomes': (el, ctx) => { ui.mostrarNomes = el.checked; ctx.render(); },
  'g-csv-fin': () => {
    const l = [...(st().lancamentosExtra || []), ...D.LANCAMENTOS];
    baixar('financeiro-exemplo.csv', ['Data;Descrição;Categoria;Tipo;Valor', ...l.map((x) => `${x.data};${x.desc};${x.categoria};${x.tipo};${String(x.valor).replace('.', ',')}`)].join('\n'), 'text/csv');
  },
  'g-recibo': (el, ctx) => {
    const nome = document.getElementById('rec-p').value;
    const d = D.DIZIMOS_MEMBROS.find((x) => x.nome === nome);
    ui.recibo = `RECIBO DE CONTRIBUIÇÕES 2026 (EXEMPLO)\n${D.IGREJA.nome}\n\nRecebemos de ${nome} o total de ${core.moeda(d.ano)} em contribuições voluntárias no ano de 2026.\n\n[Cidade], ${new Date().toLocaleDateString('pt-BR')}\n[Assinatura da tesouraria]`;
    ctx.render();
  },
  'g-encerrar': (el, ctx) => { ui.encerrada = !ui.encerrada; ui.ata = ''; ctx.render(); },
  'g-ata': (el, ctx) => {
    const a = D.ASSEMBLEIA;
    ui.ata = `ATA DA ${a.titulo.toUpperCase()} (RASCUNHO)\n\nAos ${a.data.split('-').reverse().join('/')}, às ${a.hora}, reuniram-se ${a.presentes} membros da ${D.IGREJA.nome}, atingido o quórum de ${a.quorum}%.\n\n${a.pauta.map((p, i) => `${i + 1}. ${p.titulo}: aprovado pela maioria.`).join('\n')}\n\n[Assinaturas]`;
    ctx.render();
  },
  'g-csv-rel': () => baixar('resumo-exemplo.csv', ['Semana;Presença', ...D.FREQUENCIA.slice(0, 7).map((f) => `${f.s};${f.v}`)].join('\n'), 'text/csv'),
};
export const MUDANCAS_G = {
  'g-escala': (el, ctx) => {
    salvar((s) => { s.escalaPainel = { ...(s.escalaPainel || D.ESCALA_PAINEL.inicial), [el.dataset.k]: el.value }; });
    ctx.render();
    const novo = document.getElementById(`esc-${el.dataset.k}`);
    if (novo) novo.focus();
  },
  'g-ministerio': (el, ctx) => { ui.ministerio = el.value; ctx.render(); },
};
export const FILTROS_G = {
  membros: (el, ctx) => { ui.busca = el.value; ctx.render(); const c = document.getElementById('busca-m'); if (c) { c.focus(); c.setSelectionRange(c.value.length, c.value.length); } },
  status: (el, ctx) => { ui.status = el.value; ctx.render(); },
};
export const FORMS_G = {
  'g-aviso': (f, ctx) => {
    const erro = document.getElementById('erro-av');
    if (!f.titulo.value.trim() || !f.texto.value.trim()) { erro.hidden = false; f.titulo.focus(); return; }
    salvar((s) => { s.comunicados.push({ titulo: f.titulo.value.trim().slice(0, 60), texto: f.texto.value.trim().slice(0, 200), para: f.para.value }); });
    avisar(`Aviso enviado para: ${f.para.value} (simulado).`);
    ctx.render();
  },
  'g-conteudo': (f, ctx) => {
    const erro = document.getElementById('erro-ct');
    if (!f.titulo.value.trim() || !f.texto.value.trim()) { erro.hidden = false; f.titulo.focus(); return; }
    salvar((s) => {
      s.publicados.push({ tipo: f.dataset.tipo, titulo: f.titulo.value.trim().slice(0, 80), texto: f.texto.value.trim().slice(0, 2000), ref: f.ref ? f.ref.value.trim() : '', pregador: f.pregador ? f.pregador.value.trim() : '', data: core.dataISO(new Date()) });
    });
    avisar('Publicado! Já aparece no app do membro.');
    ctx.render();
  },
  'g-lancamento': (f, ctx) => {
    const v = Number(String(f.valor.value).replace(/\./g, '').replace(',', '.'));
    if (!f.desc.value.trim() || !(v > 0)) { document.getElementById('erro-lanc').hidden = false; return; }
    salvar((s) => { s.lancamentosExtra = [{ data: core.dataISO(new Date()), desc: f.desc.value.trim().slice(0, 80), categoria: f.categoria.value, tipo: f.tipo.value, valor: v }, ...(s.lancamentosExtra || [])]; });
    avisar('Lançamento registrado.');
    ctx.render();
  },
  'g-checkout': (f, ctx) => {
    const cod = f.codigo.value.trim();
    const meus = st().kidsCheckin && st().kidsCheckin.codigo === cod;
    const k = D.KIDS_NA_SALA.find((x) => x.codigo === cod);
    ui.kidsMsg = meus ? `Código confere: liberar ${st().kidsCheckin.criancas.join(' e ')} para Ana S.`
      : k ? `Código confere: liberar ${k.crianca} para ${k.resp}.` : 'Código não confere. Não libere a criança; chame a coordenação.';
    ctx.render();
  },
  'g-chamada': () => avisar('Chamada salva.'),
  'g-config': () => avisar('Configurações salvas (protótipo).'),
};
