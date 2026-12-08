/* Lógica pura do wireframe (testável sem navegador). */
(function (root) {
  'use strict';

  const TEMAS = [
    { id: 'saude', rotulo: 'Saúde/Enfermidade', frase: 'por enfermidade' },
    { id: 'familia', rotulo: 'Família', frase: 'por família' },
    { id: 'financas', rotulo: 'Finanças/Trabalho', frase: 'por finanças e trabalho' },
    { id: 'libertacao', rotulo: 'Libertação', frase: 'por libertação' },
    { id: 'gratidao', rotulo: 'Gratidão', frase: 'de gratidão' },
    { id: 'outro', rotulo: 'Outro', frase: 'de outros temas' },
  ];

  /* Soma duas contagens por tema: { familia: 2 } + { familia: 1 } = { familia: 3 } */
  function somarContagens(base, extra) {
    const total = {};
    TEMAS.forEach((t) => {
      total[t.id] = (Number(base[t.id]) || 0) + (Number(extra[t.id]) || 0);
    });
    return total;
  }

  /* Frase que quem conduz o culto lê na primeira oração. */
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

  /* Link do WhatsApp com mensagem pronta. */
  function linkWhatsApp(numero, mensagem) {
    const so = String(numero).replace(/\D/g, '');
    return `https://wa.me/${so}?text=${encodeURIComponent(mensagem)}`;
  }

  const api = { TEMAS, somarContagens, fraseDoPulpito, linkWhatsApp };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ArenaCore = api;
})(this);
