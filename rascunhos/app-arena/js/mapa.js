/* Mapa de funcionalidades: cada recurso x Eklesia / Churchgether / link da cadeira, com proposta para a v1. */
import * as core from './core.js';
import { MAPA } from './dados.js';
import { st, salvar, esc, avisar, copiar, cabecalho } from './ui.js';

const ui = { busca: '', proposta: 'todas', origem: 'todas' };
const OPCOES = ['Essencial', 'Depois', 'Talvez não'];
const sim = (v, nome) => (v ? `<span class="tem" aria-label="${nome}: tem">✓</span>` : `<span class="nao-tem" aria-label="${nome}: não tem">—</span>`);

export function telaMapa() {
  const dec = st().mapaDecisoes;
  const linhas = core.filtrarMapa(MAPA, ui, dec);
  const cont = core.contarPropostas(MAPA, dec);
  const mudadas = Object.keys(dec).length;
  return `${cabecalho('Mapa de funcionalidades', { sub: `${MAPA.length} funcionalidades: o que cada app tem e o que propomos para a primeira versão`, chaveNota: 'mapa' })}
  <ul class="kpis kpis-mapa">
    <li class="kpi"><span>Essencial na v1</span><b>${cont.Essencial}</b></li>
    <li class="kpi"><span>Depois</span><b>${cont.Depois}</b></li>
    <li class="kpi"><span>Talvez não</span><b>${cont['Talvez não']}</b></li>
  </ul>
  <div class="aviso-box"><strong>Como usar:</strong> filtre, leia a justificativa e troque a proposta na última coluna. A escolha fica salva neste aparelho. No fim, toque em "Copiar decisões" e mande no WhatsApp.${mudadas ? ` Você mudou ${mudadas} ${mudadas === 1 ? 'item' : 'itens'}.` : ''}</div>
  <div class="filtros filtros-mapa">
    <div><label class="label" for="m-busca">Buscar</label><input id="m-busca" type="search" data-filtro="mapa-busca" value="${esc(ui.busca)}" placeholder="Ex.: Pix, Kids, escala"></div>
    <div><label class="label" for="m-prop">Proposta</label><select id="m-prop" data-filtro="mapa-proposta">${['todas', ...OPCOES].map((o) => `<option value="${o}" ${ui.proposta === o ? 'selected' : ''}>${o === 'todas' ? 'Todas' : o}</option>`).join('')}</select></div>
    <div><label class="label" for="m-orig">Quem tem</label><select id="m-orig" data-filtro="mapa-origem">${[['todas', 'Todos'], ['eklesia', 'Eklesia tem'], ['churchgether', 'Churchgether tem'], ['arena', 'Link da cadeira tem'], ['nenhum', 'Ninguém tem (novo)']].map(([v, r]) => `<option value="${v}" ${ui.origem === v ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
  </div>
  <p class="suave pequeno" aria-live="polite">${linhas.length} de ${MAPA.length} funcionalidades</p>
  <div class="tabela-rolagem" tabindex="0" role="region" aria-label="Tabela de funcionalidades">
  <table class="tabela tabela-mapa">
    <thead><tr><th scope="col">Área</th><th scope="col">Funcionalidade</th><th scope="col">Eklesia</th><th scope="col">Church&shy;gether</th><th scope="col">Link da cadeira</th><th scope="col">Por quê</th><th scope="col">Proposta v1</th></tr></thead>
    <tbody>${linhas.map((l) => {
      const p = dec[l.id] || l.v1;
      return `<tr class="prop-${core.semAcento(p).replace(/\s/g, '-')}">
        <td data-rot="Área">${esc(l.area)}</td><td data-rot="Funcionalidade"><strong>${esc(l.func)}</strong></td>
        <td data-rot="Eklesia" class="c">${sim(l.ek, 'Eklesia')}</td><td data-rot="Churchgether" class="c">${sim(l.cg, 'Churchgether')}</td><td data-rot="Link da cadeira" class="c">${sim(l.ar, 'Link da cadeira')}</td>
        <td data-rot="Por quê" class="pequeno">${esc(l.porque)}</td>
        <td data-rot="Proposta v1"><label class="sr" for="p-${l.id}">Proposta para ${esc(l.func)}</label><select id="p-${l.id}" data-acao-change="mapa-decisao" data-id="${l.id}">${OPCOES.map((o) => `<option ${p === o ? 'selected' : ''}>${o}</option>`).join('')}</select>${dec[l.id] && dec[l.id] !== l.v1 ? `<span class="pequeno suave">antes: ${esc(l.v1)}</span>` : ''}</td>
      </tr>`;
    }).join('')}</tbody>
  </table></div>
  <div class="acoes-2 mt"><button class="btn" type="button" data-acao="mapa-copiar">Copiar decisões</button><button class="btn btn-sec" type="button" data-acao="mapa-reset">Voltar às propostas iniciais</button></div>`;
}

export const ACOES_MAPA = {
  'mapa-copiar': async () => {
    const dec = st().mapaDecisoes;
    const txt = OPCOES.map((o) => {
      const itens = MAPA.filter((l) => (dec[l.id] || l.v1) === o).map((l) => `- ${l.func}`);
      return `*${o}* (${itens.length})\n${itens.join('\n')}`;
    }).join('\n\n');
    const ok = await copiar(`App Arena: proposta para a v1\n\n${txt}`);
    avisar(ok ? 'Lista copiada. Cole no WhatsApp.' : 'Não deu para copiar.');
  },
  'mapa-reset': (el, ctx) => { salvar((s) => { s.mapaDecisoes = {}; }); avisar('Propostas iniciais de volta.'); ctx.render(); },
};
export const MUDANCAS_MAPA = {
  'mapa-decisao': (el, ctx) => {
    const l = MAPA.find((x) => x.id === el.dataset.id);
    salvar((s) => { if (el.value === l.v1) delete s.mapaDecisoes[l.id]; else s.mapaDecisoes[l.id] = el.value; });
    ctx.render();
    const n = document.getElementById(`p-${l.id}`);
    if (n) n.focus();
  },
};
export const FILTROS_MAPA = {
  'mapa-busca': (el, ctx) => { ui.busca = el.value; ctx.render(); const c = document.getElementById('m-busca'); if (c) { c.focus(); c.setSelectionRange(c.value.length, c.value.length); } },
  'mapa-proposta': (el, ctx) => { ui.proposta = el.value; ctx.render(); },
  'mapa-origem': (el, ctx) => { ui.origem = el.value; ctx.render(); },
};
