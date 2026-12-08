/* Dados de EXEMPLO do protótipo. Nomes, números, datas e valores são inventados. */
import { dataISO } from './core.js';

const hoje = new Date();
export function diasAtras(n) {
  const d = new Date(hoje);
  d.setDate(d.getDate() - n);
  return dataISO(d);
}
export function diasDepois(n) { return diasAtras(-n); }

export const IGREJA = {
  nome: 'Igreja de Cristo Arena',
  curto: 'Arena',
  pix: 'contato@igrejaarena.com.br',
  whatsapp: '5500000000000',
  endereco: '[Endereço da igreja]',
};

export const USUARIO_DEMO = {
  nome: 'Ana Souza',
  primeiroNome: 'Ana',
  telefone: '(00) 90000-0000',
  aniversario: '14/03',
  bairro: '[Bairro]',
  membroDesde: '2019',
  celula: 'Célula Esperança',
  familia: [
    { nome: 'Marcos Souza', relacao: 'Cônjuge', idade: null },
    { nome: 'Lucas Souza', relacao: 'Filho', idade: 6, kids: true },
    { nome: 'Bia Souza', relacao: 'Filha', idade: 3, kids: true },
  ],
};

/* Domingos anteriores (sem esta semana) para a sequência começar em 5. */
export const CHECKINS_ANTERIORES = [7, 14, 21, 28, 35].map((n) => {
  const d = new Date(hoje);
  const dia = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dia - 1 - (n - 7));
  return dataISO(d);
});
export const DEVOCIONAIS_LIDOS = [1, 2, 3].map(diasAtras);

export const CULTOS = [
  { dia: 0, hora: '10:00', nome: 'Culto da Família', local: 'Templo principal' },
  { dia: 0, hora: '18:00', nome: 'Culto de Celebração', local: 'Templo principal · ao vivo no YouTube' },
  { dia: 3, hora: '20:00', nome: 'Culto de Oração', local: 'Templo principal' },
  { dia: 6, hora: '19:00', nome: 'Culto de Jovens', local: 'Salão anexo' },
];

export const EVENTOS = [
  { id: 'ceia', titulo: 'Culto de Santa Ceia', data: '2026-12-13', hora: '18:00', local: 'Templo principal', tipo: 'Culto', inscricao: null, resumo: 'Celebração da Ceia do Senhor. Traga sua família.' },
  { id: 'cantata', titulo: 'Cantata de Natal', data: '2026-12-20', hora: '19:00', local: 'Templo principal', tipo: 'Evento', inscricao: { preco: 0, vagas: 300, inscritos: 212 }, resumo: 'Noite especial de Natal com coral, crianças e teatro. Entrada gratuita com inscrição para organizar os lugares.' },
  { id: 'ano-novo', titulo: 'Culto da Virada', data: '2026-12-31', hora: '22:00', local: 'Templo principal', tipo: 'Culto', inscricao: null, resumo: 'Vamos começar 2027 juntos, em oração.' },
  { id: 'jovens', titulo: 'Conferência de Jovens', data: '2027-01-16', hora: '19:30', local: 'Templo principal', tipo: 'Jovens', inscricao: { preco: 60, vagas: 250, inscritos: 131 }, resumo: 'Três noites de louvor, palavra e comunhão. Inclui camiseta.' },
  { id: 'acampa', titulo: 'Acampamento de Verão', data: '2027-01-23', hora: '08:00', local: '[Local do acampamento]', tipo: 'Evento', inscricao: { preco: 180, vagas: 80, inscritos: 54 }, resumo: 'Fim de semana com hospedagem e refeições. Parcelamento na secretaria.' },
  { id: 'batismo', titulo: 'Turma de Batismo', data: '2027-01-24', hora: '09:00', local: 'Salão anexo', tipo: 'Curso', inscricao: { preco: 0, vagas: 30, inscritos: 11 }, resumo: 'Quatro encontros de preparação antes do batismo.' },
  { id: 'kids-ferias', titulo: 'Férias Kids', data: '2027-01-10', hora: '09:00', local: 'Espaço Kids', tipo: 'Kids', inscricao: { preco: 0, vagas: 60, inscritos: 42 }, resumo: 'Manhã de brincadeiras e histórias para crianças de 3 a 11 anos.' },
];

export const NOTICIAS = [
  { id: 'n1', tag: 'Missões', titulo: 'Equipe de missões volta com boas notícias', data: diasAtras(2), texto: '[Resumo da viagem missionária, escrito pela Mídia. 2 ou 3 parágrafos curtos, com fotos.]' },
  { id: 'n2', tag: 'Ação social', titulo: 'Campanha do agasalho: 400 peças entregues', data: diasAtras(5), texto: '[Texto de agradecimento e prestação de contas da campanha.]' },
  { id: 'n3', tag: 'Aviso', titulo: 'Novo horário da secretaria em dezembro', data: diasAtras(6), texto: '[Horários especiais de fim de ano.]' },
  { id: 'n4', tag: 'Batismo', titulo: 'Inscrições abertas para a turma de batismo', data: diasAtras(9), texto: '[Quem pode participar, datas dos encontros e como se inscrever.]' },
];

export const POSTS = [
  { id: 'p1', autor: 'Ministério de Louvor', tipo: 'ministerio', quando: 'há 2 h', texto: 'Ensaio da Cantata hoje às 20h. Quem está na escala, chegue 15 minutos antes!', foto: true, reacoes: { amem: 24, orando: 3, amei: 15 } },
  { id: 'p2', autor: 'Juliana M.', tipo: 'membro', jornada: '21 dias de oração · dia 12', quando: 'há 5 h', texto: 'Agradeço a todos que oraram pela cirurgia da minha mãe. Correu tudo bem!', foto: false, reacoes: { amem: 88, orando: 12, amei: 40 } },
  { id: 'p3', autor: 'Ação Social', tipo: 'ministerio', quando: 'ontem', texto: 'Sábado tem entrega de cestas. Precisamos de 6 voluntários para a manhã.', foto: true, reacoes: { amem: 19, orando: 1, amei: 9 } },
  { id: 'p4', autor: 'Pedro H.', tipo: 'membro', jornada: 'Salmos em 30 dias · dia 4', quando: 'ontem', texto: 'O Salmo 121 de hoje caiu como uma luva. "O meu socorro vem do Senhor."', foto: false, reacoes: { amem: 31, orando: 0, amei: 12 } },
];

/* Bíblia: trechos em domínio público (Almeida, edição antiga). Conferir com a fonte definitiva antes de publicar. */
export const BIBLIA = [
  {
    id: 'salmos-1', livro: 'Salmos', cap: 1, versos: [
      'Bem-aventurado o varão que não anda segundo o conselho dos ímpios, nem se detém no caminho dos pecadores, nem se assenta na roda dos escarnecedores.',
      'Antes tem o seu prazer na lei do Senhor, e na sua lei medita de dia e de noite.',
      'Pois será como a árvore plantada junto a ribeiros de águas, a qual dá o seu fruto na estação própria, e cujas folhas não caem, e tudo quanto fizer prosperará.',
      'Não são assim os ímpios; mas são como a moinha que o vento espalha.',
      'Pelo que os ímpios não subsistirão no juízo, nem os pecadores na congregação dos justos.',
      'Porque o Senhor conhece o caminho dos justos; porém o caminho dos ímpios perecerá.',
    ],
  },
  {
    id: 'salmos-23', livro: 'Salmos', cap: 23, versos: [
      'O Senhor é o meu pastor; nada me faltará.',
      'Deitar-me faz em verdes pastos, guia-me mansamente a águas tranquilas.',
      'Refrigera a minha alma; guia-me pelas veredas da justiça, por amor do seu nome.',
      'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.',
      'Preparas uma mesa perante mim na presença dos meus inimigos, unges a minha cabeça com óleo, o meu cálice transborda.',
      'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na casa do Senhor por longos dias.',
    ],
  },
  {
    id: 'salmos-121', livro: 'Salmos', cap: 121, versos: [
      'Levantarei os meus olhos para os montes, de onde vem o meu socorro.',
      'O meu socorro vem do Senhor, que fez o céu e a terra.',
      'Não deixará vacilar o teu pé; aquele que te guarda não tosquenejará.',
      'Eis que não tosquenejará nem dormirá o guarda de Israel.',
      'O Senhor é quem te guarda; o Senhor é a tua sombra à tua mão direita.',
      'O sol não te molestará de dia, nem a lua de noite.',
      'O Senhor te guardará de todo o mal; guardará a tua alma.',
      'O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre.',
    ],
  },
];

export const DEVOCIONAIS = [
  { id: 'd1', titulo: 'Socorro que não dorme', ref: 'Salmos 121', leitura: 'salmos-121', min: 3, texto: ['[Reflexão do dia, escrita pela equipe pastoral. 3 parágrafos curtos.]', 'Quem cuida de você não tira folga. Hoje, antes de resolver tudo sozinho, levante os olhos.', '[Aplicação prática para o dia.]'], oracao: 'Senhor, hoje eu entrego a ti o que me tira o sono. Amém.' },
  { id: 'd2', titulo: 'Nada me faltará', ref: 'Salmos 23', leitura: 'salmos-23', min: 3, texto: ['[Reflexão do dia, escrita pela equipe pastoral.]', 'O pastor vai na frente. A ovelha só precisa seguir.', '[Aplicação prática para o dia.]'], oracao: 'Pastor da minha vida, me guia hoje. Amém.' },
  { id: 'd3', titulo: 'Raiz junto às águas', ref: 'Salmos 1', leitura: 'salmos-1', min: 4, texto: ['[Reflexão do dia, escrita pela equipe pastoral.]', 'Árvore não dá fruto no esforço: dá fruto porque está plantada no lugar certo.', '[Aplicação prática para o dia.]'], oracao: 'Pai, me planta perto de ti. Amém.' },
];

export const PLANOS = [
  { id: 'salmos30', nome: 'Salmos em 30 dias', dias: 30, feito: 4, desc: 'Um salmo por dia, com uma pergunta para pensar.' },
  { id: 'joao21', nome: 'Evangelho de João em 21 dias', dias: 21, feito: 0, desc: 'Um capítulo por dia para conhecer Jesus de perto.' },
  { id: 'ano', nome: 'Bíblia em 1 ano', dias: 365, feito: 0, desc: 'Cerca de 15 minutos por dia.' },
];

export const JORNADAS = [
  { id: 'oracao21', nome: '21 dias de oração', dias: 21, feito: 6, desc: 'A igreja toda orando junto. Cada dia, um tema e um versículo.', participantes: 146 },
  { id: 'gratidao7', nome: '7 dias de gratidão', dias: 7, feito: 0, desc: 'Uma semana para treinar o olhar para o que Deus já fez.', participantes: 58 },
  { id: 'daniel10', nome: 'Jejum de Daniel · 10 dias', dias: 10, feito: 0, desc: 'Guia de jejum com orientações de saúde e leituras diárias.', participantes: 37 },
];

export const SALAS = [
  { nome: 'Jovens', onde: 'Grupo no WhatsApp', hora: '6h30' },
  { nome: 'Mulheres', onde: 'Grupo no WhatsApp', hora: '6h' },
  { nome: 'Homens', onde: 'Grupo no Telegram', hora: '5h30' },
  { nome: 'Casais', onde: 'Grupo no WhatsApp', hora: '21h' },
];

export const MENSAGENS = [
  { id: 'm1', titulo: '[Título da mensagem]', pregador: '[Nome do pregador]', data: diasAtras(3), culto: 'Culto de Celebração', ref: '[Livro capítulo:versículo]', pontos: ['[Ponto principal 1 da mensagem]', '[Ponto principal 2 da mensagem]', '[Ponto principal 3 da mensagem]'], avisos: ['[Aviso 1 dado no culto]', '[Aviso 2 dado no culto]'] },
  { id: 'm2', titulo: '[Mensagem da semana anterior]', pregador: '[Nome]', data: diasAtras(10), culto: 'Culto da Família', ref: '[Referência]', pontos: ['[Ponto 1]', '[Ponto 2]'], avisos: [] },
  { id: 'm3', titulo: '[Mensagem de duas semanas atrás]', pregador: '[Nome]', data: diasAtras(17), culto: 'Culto de Celebração', ref: '[Referência]', pontos: ['[Ponto 1]', '[Ponto 2]'], avisos: [] },
];

export const DOWNLOADS = [
  { nome: 'Estudo da célula desta semana', tipo: 'PDF', tam: '320 KB' },
  { nome: 'Slides da mensagem de domingo', tipo: 'PDF', tam: '2,1 MB' },
  { nome: 'Guia do Jejum de Daniel', tipo: 'PDF', tam: '540 KB' },
  { nome: 'Calendário 2027 da igreja', tipo: 'PDF', tam: '180 KB' },
];

export const CELULA = {
  nome: 'Célula Esperança', lider: 'Carlos e Renata', dia: 'Quinta', hora: '20h', bairro: '[Bairro]',
  endereco: '[Endereço do encontro, só para quem participa]',
  estudo: 'Estudo 12: Fé que se mexe', membros: ['Ana', 'Marcos', 'Juliana', 'Pedro', 'Sônia', 'Rafael', 'Camila', 'Jorge', 'Lia'],
};
export const CELULAS_PERTO = [
  { nome: 'Célula Esperança', bairro: '[Bairro A]', dia: 'Qui 20h', publico: 'Famílias' },
  { nome: 'Célula Ágape', bairro: '[Bairro B]', dia: 'Ter 20h', publico: 'Casais' },
  { nome: 'Célula Vida', bairro: '[Bairro C]', dia: 'Sáb 17h', publico: 'Jovens' },
  { nome: 'Célula Raízes', bairro: '[Bairro D]', dia: 'Qua 19h30', publico: 'Todos' },
];

export const MINISTERIOS = [
  { id: 'midia', nome: 'Mídia', desc: 'Fotos, vídeos, transmissão e redes.', lider: 'Líder de Mídia' },
  { id: 'louvor', nome: 'Louvor', desc: 'Música e ministração nos cultos.', lider: '[Líder]' },
  { id: 'kids', nome: 'Kids', desc: 'Cuidar e ensinar as crianças.', lider: '[Líder]' },
  { id: 'recepcao', nome: 'Recepção', desc: 'Primeiro sorriso de quem chega.', lider: '[Líder]' },
  { id: 'intercessao', nome: 'Intercessão', desc: 'Orar pelos pedidos e pelos cultos.', lider: '[Líder]' },
  { id: 'acao', nome: 'Ação social', desc: 'Cestas, visitas e campanhas.', lider: '[Líder]' },
  { id: 'som', nome: 'Som e luz', desc: 'Técnica dos cultos e eventos.', lider: '[Líder]' },
  { id: 'diaconia', nome: 'Diaconia', desc: 'Ceia, ofertas e apoio no culto.', lider: '[Líder]' },
];

export const MINHAS_ESCALAS = [
  { id: 'e1', ministerio: 'Recepção', funcao: 'Porta principal', culto: 'Dom 10h', data: diasDepois(5) },
  { id: 'e2', ministerio: 'Recepção', funcao: 'Boas-vindas aos visitantes', culto: 'Dom 18h', data: diasDepois(12) },
  { id: 'e3', ministerio: 'Diaconia', funcao: 'Santa Ceia', culto: 'Dom 18h', data: '2026-12-13' },
];
export const COLEGAS_TROCA = ['Sônia L.', 'Rafael T.', 'Camila R.'];

export const ESCALA_PAINEL = {
  ministerio: 'Recepção',
  cultos: ['Dom 10h', 'Dom 18h', 'Qua 20h'],
  funcoes: ['Porta principal', 'Boas-vindas aos visitantes', 'Estacionamento'],
  equipe: ['Ana S.', 'Sônia L.', 'Rafael T.', 'Camila R.', 'Jorge P.', 'Lia M.'],
  indisponiveis: { 'Rafael T.': ['Qua 20h'], 'Lia M.': ['Dom 10h'] },
  inicial: {
    'Dom 10h|Porta principal': 'Ana S.', 'Dom 10h|Boas-vindas aos visitantes': 'Lia M.', 'Dom 10h|Estacionamento': 'Jorge P.',
    'Dom 18h|Porta principal': 'Sônia L.', 'Dom 18h|Boas-vindas aos visitantes': 'Ana S.', 'Dom 18h|Estacionamento': 'Sônia L.',
    'Qua 20h|Porta principal': 'Rafael T.', 'Qua 20h|Boas-vindas aos visitantes': 'Camila R.', 'Qua 20h|Estacionamento': '',
  },
  status: { 'Ana S.': 'confirmou', 'Sônia L.': 'confirmou', 'Lia M.': 'pendente', 'Jorge P.': 'confirmou', 'Rafael T.': 'recusou', 'Camila R.': 'pendente' },
};

export const KIDS_SALAS = { 'Lucas Souza': 'Kids 2 (5 a 7 anos)', 'Bia Souza': 'Kids 1 (2 a 4 anos)' };

export const EBD = [
  { id: 't1', nome: 'Fundamentos da fé', prof: '[Professor]', aula: 4, total: 8, freq: 75, proxima: 'Dom 9h · Sala 3', minha: true },
  { id: 't2', nome: 'Casamento e família', prof: '[Professor]', aula: 0, total: 6, freq: 0, proxima: 'Começa em fevereiro', minha: false },
  { id: 't3', nome: 'Panorama do Antigo Testamento', prof: '[Professor]', aula: 2, total: 12, freq: 0, proxima: 'Dom 9h · Sala 1', minha: false },
];

export const NOTIFICACOES = [
  { id: 'x1', titulo: 'Você foi escalado(a) no domingo', texto: 'Recepção · Dom 10h. Confirme até sexta.', quando: 'há 1 h', link: '#/escalas', para: 'Recepção' },
  { id: 'x2', titulo: 'Inscrições abertas: Conferência de Jovens', texto: '16 a 18 de janeiro. Vagas limitadas.', quando: 'ontem', link: '#/agenda/jovens', para: 'Todos' },
  { id: 'x3', titulo: 'Célula desta quinta', texto: 'Estudo 12 já está disponível para baixar.', quando: 'há 2 dias', link: '#/celula', para: 'Célula Esperança' },
  { id: 'x4', titulo: 'Resumo da mensagem de domingo', texto: 'Perdeu? Leia em 2 minutos.', quando: 'há 3 dias', link: '#/mensagens', para: 'Todos' },
];

export const ASSEMBLEIA = {
  titulo: 'Assembleia ordinária de dezembro',
  data: '2026-12-14', hora: '19:30', local: 'Templo principal (e pelo app)',
  quorum: 30, aptos: 280, presentes: 96,
  pauta: [
    { id: 'a1', titulo: 'Aprovação das contas de 2026', desc: 'Relatório da tesouraria enviado aos membros.' },
    { id: 'a2', titulo: 'Orçamento de 2027', desc: 'Proposta com prioridade para a reforma do salão.' },
    { id: 'a3', titulo: 'Recepção de novos membros', desc: 'Lista de 14 pessoas que concluíram o curso.' },
  ],
  votosExemplo: { a1: { sim: 71, nao: 4, abstencao: 6 }, a2: { sim: 63, nao: 11, abstencao: 7 }, a3: { sim: 80, nao: 0, abstencao: 1 } },
};

export const HISTORICO_OFERTAS = [
  { data: diasAtras(3), tipo: 'Oferta', valor: 50 },
  { data: diasAtras(8), tipo: 'Dízimo', valor: 420 },
  { data: diasAtras(24), tipo: 'Missões', valor: 30 },
  { data: diasAtras(38), tipo: 'Dízimo', valor: 420 },
  { data: diasAtras(52), tipo: 'Oferta', valor: 40 },
];
export const CAMPANHA = { nome: 'Reforma do salão', meta: 30000, arrecadado: 18640 };

/* ---------- Painel da liderança ---------- */
const NOMES = ['Ana Souza', 'Marcos Souza', 'Juliana Martins', 'Pedro Henrique Lima', 'Sônia Lopes', 'Rafael Teixeira', 'Camila Rocha', 'Jorge Pereira', 'Lia Mendes', 'Bruno Alves', 'Fernanda Dias', 'Roberto Nunes', 'Patrícia Gomes', 'Eduardo Ramos', 'Cláudia Freitas', 'Tiago Moreira', 'Larissa Castro', 'Antônio Ribeiro', 'Helena Barbosa', 'Gustavo Pinto', 'Vera Lúcia Santos', 'Diego Carvalho', 'Marta Oliveira', 'Samuel Costa'];
const CEL = ['Célula Esperança', 'Célula Ágape', 'Célula Vida', 'Célula Raízes'];
const STATUS = ['Membro', 'Membro', 'Membro', 'Membro', 'Congregado', 'Membro', 'Membro', 'Membro', 'Congregado', 'Membro', 'Membro', 'Membro'];
const AUSENCIA = [3, 3, 5, 3, 21, 10, 3, 40, 3, 17, 3, 6, 28, 3, 3, 15, 3, 60, 3, 3, 19, 3, 3, 3];
export const MEMBROS = NOMES.map((nome, i) => ({
  id: `m${i + 1}`,
  nome,
  status: STATUS[i % STATUS.length],
  celula: CEL[i % CEL.length],
  ministerio: MINISTERIOS[i % MINISTERIOS.length].nome,
  familia: i < 2 ? 'Família Souza' : `Família ${nome.split(' ').pop()}`,
  aniversario: `${String((i * 7) % 28 + 1).padStart(2, '0')}/${String((i % 12) + 1).padStart(2, '0')}`,
  ultimaPresenca: diasAtras(AUSENCIA[i]),
  desde: String(2010 + (i % 15)),
}));
export const ANIVERSARIANTES_SEMANA = [
  { nome: 'Juliana Martins', dia: 'Hoje' }, { nome: 'Tiago Moreira', dia: 'Qui' }, { nome: 'Marta Oliveira', dia: 'Sáb' },
];
export const VISITANTES = [
  { nome: 'Renato C.', quando: 'Dom passado', origem: 'Convite de amigo', etapa: 'Contatado', resp: 'Recepção' },
  { nome: 'Aline P.', quando: 'Dom passado', origem: 'Instagram', etapa: 'Novo', resp: '—' },
  { nome: 'Família Prado (4)', quando: 'Há 2 semanas', origem: 'Passou na frente', etapa: 'Foi a uma célula', resp: 'Célula Vida' },
  { nome: 'Wesley M.', quando: 'Há 3 semanas', origem: 'Culto de Jovens', etapa: 'Curso de membros', resp: 'Secretaria' },
];
export const FREQUENCIA = [
  { s: '26/10', v: 231 }, { s: '02/11', v: 244 }, { s: '09/11', v: 238 }, { s: '16/11', v: 252 },
  { s: '23/11', v: 229 }, { s: '30/11', v: 247 }, { s: '07/12', v: 263 }, { s: 'Hoje', v: 0 },
];
export const RELATORIOS_CELULA = [
  { celula: 'Célula Esperança', data: diasAtras(5), presentes: 11, visitantes: 2, obs: 'Oração pela família da Sônia.' },
  { celula: 'Célula Ágape', data: diasAtras(6), presentes: 8, visitantes: 0, obs: '' },
  { celula: 'Célula Vida', data: diasAtras(3), presentes: 15, visitantes: 4, obs: 'Dois visitantes querem conhecer o culto.' },
  { celula: 'Célula Raízes', data: null, presentes: 0, visitantes: 0, obs: 'Relatório não enviado' },
];
export const LANCAMENTOS = [
  { data: diasAtras(1), desc: 'Dízimos · culto de domingo', categoria: 'Dízimos', tipo: 'entrada', valor: 18420 },
  { data: diasAtras(1), desc: 'Ofertas · culto de domingo', categoria: 'Ofertas', tipo: 'entrada', valor: 4310 },
  { data: diasAtras(2), desc: 'Missões · oferta mensal', categoria: 'Missões', tipo: 'entrada', valor: 2150 },
  { data: diasAtras(3), desc: 'Conta de energia', categoria: 'Manutenção', tipo: 'saida', valor: 1890 },
  { data: diasAtras(4), desc: 'Cestas básicas (ação social)', categoria: 'Ação social', tipo: 'saida', valor: 3200 },
  { data: diasAtras(6), desc: 'Sustento missionário', categoria: 'Missões', tipo: 'saida', valor: 2000 },
  { data: diasAtras(8), desc: 'Dízimos · culto de domingo', categoria: 'Dízimos', tipo: 'entrada', valor: 17980 },
  { data: diasAtras(9), desc: 'Material Kids', categoria: 'Ministérios', tipo: 'saida', valor: 640 },
  { data: diasAtras(10), desc: 'Campanha reforma do salão', categoria: 'Campanhas', tipo: 'entrada', valor: 3900 },
  { data: diasAtras(12), desc: 'Folha de pagamento', categoria: 'Pessoal', tipo: 'saida', valor: 9800 },
];
export const DIZIMOS_MEMBROS = MEMBROS.slice(0, 10).map((m, i) => ({ nome: m.nome, mes: [420, 380, 0, 650, 210, 0, 300, 1200, 150, 500][i], ano: [5040, 4560, 1200, 7800, 2520, 0, 3600, 14400, 1800, 6000][i] }));
export const PATRIMONIO = [
  { etiqueta: 'PAT-001', item: 'Mesa de som digital', local: 'Templo', estado: 'Ativo' },
  { etiqueta: 'PAT-014', item: 'Projetor', local: 'Salão anexo', estado: 'Ativo' },
  { etiqueta: 'PAT-022', item: 'Cadeiras (lote de 50)', local: 'Depósito', estado: 'Ativo' },
  { etiqueta: 'PAT-031', item: 'Notebook da secretaria', local: 'Secretaria', estado: 'Em conserto' },
];
export const RESERVAS = [
  { sala: 'Salão anexo', quando: 'Sáb 14h às 17h', quem: 'Ministério de Jovens', status: 'Confirmada' },
  { sala: 'Sala 3', quando: 'Ter 19h às 21h', quem: 'Curso de noivos', status: 'Confirmada' },
  { sala: 'Projetor', quando: 'Qui 20h', quem: 'Célula Vida', status: 'Aguardando' },
];
export const KIDS_NA_SALA = [
  { crianca: 'Davi R.', sala: 'Kids 2', entrada: '09:58', resp: 'Camila R.', alerta: 'Alergia a amendoim', codigo: '4821' },
  { crianca: 'Sofia L.', sala: 'Kids 1', entrada: '10:02', resp: 'Sônia L.', alerta: '', codigo: '1937' },
  { crianca: 'Miguel T.', sala: 'Kids 3', entrada: '10:05', resp: 'Rafael T.', alerta: 'Usa bombinha (asma)', codigo: '7710' },
  { crianca: 'Laura P.', sala: 'Kids 1', entrada: '10:07', resp: 'Lia M.', alerta: '', codigo: '3058' },
];
export const PEDIDOS_EXEMPLO = [
  { tema: 'familia', texto: 'Pela restauração do meu casamento.', nome: '', quando: 'hoje', mural: false },
  { tema: 'saude', texto: 'Minha mãe faz exame na terça.', nome: 'Rosa', quando: 'hoje', mural: true },
  { tema: 'financas', texto: 'Entrevista de emprego na sexta.', nome: '', quando: 'semana', mural: true },
  { tema: 'familia', texto: '', nome: '', quando: 'hoje', mural: false },
  { tema: 'gratidao', texto: 'Meu filho voltou para a igreja!', nome: 'Paulo', quando: 'hoje', mural: true },
  { tema: 'saude', texto: '', nome: '', quando: 'hoje', mural: false },
  { tema: 'libertacao', texto: '', nome: '', quando: 'semana', mural: false },
  { tema: 'familia', texto: 'Pelos meus netos.', nome: '', quando: 'hoje', mural: true },
];

/* ---------- Post-its: de onde veio cada tela e o que decidir ---------- */
export const NOTAS = {
  entrar: { origem: ['Novo'], ideia: 'A maior reclamação do sistema atual é não conseguir entrar. Aqui: só o WhatsApp, um código de 4 números e pronto. Sem CPF, sem senha. Ou entra como visitante.', decidir: ['Código por WhatsApp custa centavos por envio. Alternativa grátis: link mágico por e-mail.', 'Quem aprova que a pessoa é membro? Sugestão: secretaria, depois.'] },
  inicio: { origem: ['Churchgether', 'Arena', 'Eklesia'], ideia: 'Tudo o que dá motivo para abrir hoje: check-in do culto, devocional, próximo culto, escala pendente e avisos. Check-in e sequência vêm do Churchgether; avisos e agenda dos dois; o tom de "jornal" vem do link da cadeira.', decidir: ['Check-in só no horário do culto e perto da igreja, ou com o QR do telão?', 'Quantos avisos no máximo? Sugestão: 3.'] },
  agenda: { origem: ['Eklesia', 'Churchgether', 'Arena'], ideia: 'Agenda com filtro e inscrição dentro do app (o Churchgether manda para link externo; o Eklesia tem inscrição paga). "Adicionar à agenda" vem do link da cadeira.', decidir: ['Inscrição paga na v1 ou depois? Exige conta no Mercado Pago ou Stripe.'] },
  evento: { origem: ['Eklesia', 'Arena'], ideia: 'Inscrição grátis em 1 toque; paga com Pix (simulado). O ingresso sai com QR para conferir na porta.', decidir: ['Quem confere os ingressos na porta?', 'Reembolso: qual a regra?'] },
  jornal: { origem: ['Arena', 'Churchgether', 'Eklesia'], ideia: '"Jornal da Arena" (do link da cadeira) + mural da comunidade com reações (Churchgether). Os ministérios também postam.', decidir: ['Membros podem postar ou só ministérios? Se membros, quem modera?', 'Comentários: sim ou não? Sugestão: não, só reações.'] },
  biblia: { origem: ['Churchgether', 'Eklesia', 'Arena', 'Novo'], ideia: 'Nenhum dos dois apps tem Bíblia completa. Aqui juntamos devocional do dia (link da cadeira), planos de leitura (alguns apps do Eklesia), jornadas com progresso (Churchgether) e salas de devocional (link da cadeira).', decidir: ['Qual tradução? Versões modernas exigem licença. Domínio público ou licença aberta são grátis.', 'Quem escreve o devocional do dia?'] },
  ler: { origem: ['Novo'], ideia: 'Leitor simples com letra grande e modo escuro. Trechos de exemplo em domínio público.', decidir: ['Áudio da Bíblia (para quem não lê bem)? Fica para depois.'] },
  mensagens: { origem: ['Arena', 'Eklesia', 'Churchgether'], ideia: '"Perdeu o culto?" do link da cadeira + vídeos e áudios (Eklesia) + materiais para baixar (os dois).', decidir: ['Quem escreve o resumo e até quando? Sugestão: Mídia, até segunda.'] },
  oracao: { origem: ['Arena', 'Eklesia', 'Churchgether'], ideia: 'Formulário do link da cadeira (tema em 1 toque, anônimo por padrão). Mural de oração é novo e opcional: só aparece se a pessoa marcar, sem nome.', decidir: ['Mural na v1 ou depois?', 'Prazo para apagar os pedidos (LGPD): 30 dias?'] },
  ofertar: { origem: ['Arena', 'Eklesia', 'Churchgether'], ideia: 'Pix em 2 toques (link da cadeira), campanhas (Eklesia), histórico e informe anual para imposto de renda (novo).', decidir: ['Mesma chave para dízimo, oferta e missões?', 'Histórico precisa de Pix dinâmico ou de lançamento da tesouraria para funcionar.'] },
  celula: { origem: ['Eklesia', 'Arena'], ideia: 'Encontrar célula, próximo encontro, estudo da semana e, para o líder, presença e relatório pelo celular (Eklesia). O Churchgether não tem células.', decidir: ['Endereço das casas só para quem participa (segurança).'] },
  ministerios: { origem: ['Arena', 'Eklesia'], ideia: '"Quero servir" vira conversa no WhatsApp com a liderança (link da cadeira) e entra numa lista no painel.', decidir: ['Um número para todos ou o líder de cada ministério?'] },
  escalas: { origem: ['Eklesia', 'Churchgether'], ideia: 'Ver, aceitar, recusar e pedir troca pelo celular. O líder vê na hora quem confirmou.', decidir: ['Troca precisa de aprovação do líder?'] },
  kids: { origem: ['Eklesia', 'Churchgether'], ideia: 'Check-in com QR, etiqueta com código, ficha médica e quem pode buscar (Eklesia é bem completo nisso).', decidir: ['Tem impressora de etiquetas? Modelo térmico custa a partir de R$ 300.', 'Ficha médica de criança é dado sensível (LGPD): só a equipe Kids do dia vê.'] },
  ensino: { origem: ['Eklesia'], ideia: 'Turmas, presença, material e próxima aula. Inscrição em novas turmas.', decidir: ['A EBD acontece hoje? Com quantas turmas?'] },
  carteirinha: { origem: ['Churchgether', 'Eklesia'], ideia: 'Carteirinha no celular com QR (Churchgether tem para membro; Eklesia, para líderes de convenção).', decidir: ['Para que será usada? Ceia, assembleia, desconto em parceiros?'] },
  jornada: { origem: ['Churchgether'], ideia: 'Presença, sequência, conquistas e retrospectiva do ano. Tudo particular: SEM ranking público, para ninguém se sentir comparado. Dá para desligar em Configurações.', decidir: ['Liberar a retrospectiva em dezembro para compartilhar no Instagram?'] },
  notificacoes: { origem: ['Eklesia', 'Churchgether'], ideia: 'Avisos para todos ou só para um grupo (célula, ministério). No app pelo link, o celular recebe aviso igual a um app de loja (Android e iPhone com o app salvo na tela).', decidir: ['Limite de avisos por semana, para não virar spam.'] },
  perfil: { origem: ['Eklesia', 'Churchgether'], ideia: 'O membro mesmo atualiza os dados e a família (Eklesia), escolhe o que os outros veem e pode apagar a conta (Churchgether, LGPD).', decidir: ['Quais dados são obrigatórios? Sugestão: só nome e WhatsApp.'] },
  assembleia: { origem: ['Eklesia'], ideia: 'Pauta, presença por QR ou app, voto secreto e resultado. Só o Eklesia tem.', decidir: ['O estatuto permite voto pelo app?', 'Vale a pena para 1 ou 2 assembleias por ano?'] },
  'primeira-vez': { origem: ['Arena', 'Eklesia'], ideia: 'O visitante deixa nome e WhatsApp em 30 segundos e cai direto na lista de acompanhamento do painel.', decidir: ['Quem responde o visitante e em quanto tempo?'] },
  contato: { origem: ['Arena'], ideia: 'Todos os canais oficiais num lugar só (do link da cadeira).', decidir: [] },
  mais: { origem: ['Novo'], ideia: 'Barra de baixo com só 5 itens; o resto fica aqui, em grupos com nome claro. Para cargos, aparece o atalho do painel.', decidir: ['Algum item merece subir para a barra de baixo?'] },
  configuracoes: { origem: ['Novo', 'Churchgether'], ideia: 'Letra maior, modo escuro (pedido de usuário do Churchgether), avisos e a opção de desligar conquistas.', decidir: [] },
  mapa: { origem: ['Novo'], ideia: 'Para a Naya, o pastor e a líder de Mídia decidirem juntos o que entra na v1. As mudanças ficam salvas neste aparelho e dá para copiar a lista.', decidir: ['Marcar uma reunião de 1 hora para passar a lista.'] },
  'g-visao': { origem: ['Churchgether', 'Eklesia'], ideia: 'Números do domingo e, principalmente, QUEM SUMIU (14 dias sem check-in, do Churchgether). Aniversariantes da semana (pedido antigo de usuários do Eklesia).', decidir: ['14 dias é o prazo certo? Quem recebe o alerta: líder da célula ou pastor?'] },
  'g-membros': { origem: ['Eklesia', 'Churchgether'], ideia: 'Lista, ficha, família, status e o funil do visitante até virar membro.', decidir: ['Quais status existem? (membro, congregado, afastado, transferido…)'] },
  'g-celulas': { origem: ['Eklesia'], ideia: 'Relatórios das células, presença e quem não enviou.', decidir: [] },
  'g-escalas': { origem: ['Eklesia', 'Churchgether', 'Novo'], ideia: 'Montar a escala tocando nas pessoas, com aviso automático de conflito (mesma pessoa em duas funções ou num dia em que avisou que não pode).', decidir: ['Quanto tempo antes a escala sai? Sugestão: 15 dias.'] },
  'g-eventos': { origem: ['Eklesia'], ideia: 'Inscritos, pagamentos, vagas e lista de presença.', decidir: [] },
  'g-comunicacao': { origem: ['Eklesia', 'Churchgether'], ideia: 'Aviso no app para todos ou para um grupo, com opção de WhatsApp (simulado).', decidir: ['WhatsApp oficial (API) tem custo por mensagem. Começar só com aviso no app?'] },
  'g-conteudo': { origem: ['Eklesia', 'Churchgether', 'Arena'], ideia: 'A Mídia publica devocional, notícia e resumo do culto sem mexer em código. Publicar aqui faz aparecer no app do membro (teste!).', decidir: ['Quem pode publicar sem aprovação?'] },
  'g-oracao': { origem: ['Arena'], ideia: 'A "visão da equipe" do link da cadeira: contagem por tema e frase pronta para a primeira oração. Textos só para pastor e intercessão.', decidir: ['A secretaria vê só a contagem. Está certo?'] },
  'g-financeiro': { origem: ['Eklesia'], ideia: 'Entradas, saídas, categorias, dízimos por pessoa (só tesouraria vê nomes), relatórios e recibos. O Churchgether não faz financeiro.', decidir: ['A tesouraria já usa planilha ou outro sistema? Talvez só integrar.', 'Pastor deve ver dízimo por pessoa? Aqui: só totais.'] },
  'g-kids': { origem: ['Eklesia'], ideia: 'Quem está em cada sala, alertas de saúde e saída só com o código do responsável.', decidir: [] },
  'g-ebd': { origem: ['Eklesia'], ideia: 'Turmas, chamada e material.', decidir: [] },
  'g-assembleia': { origem: ['Eklesia'], ideia: 'Pauta, quórum, votação e rascunho da ata.', decidir: [] },
  'g-patrimonio': { origem: ['Eklesia'], ideia: 'Bens com etiqueta e reserva de salas e equipamentos.', decidir: ['Precisa mesmo? Talvez uma planilha resolva.'] },
  'g-relatorios': { origem: ['Eklesia', 'Churchgether'], ideia: 'Frequência, crescimento, células e finanças em uma página, para a reunião de liderança.', decidir: [] },
  'g-usuarios': { origem: ['Novo'], ideia: 'Quem vê o quê, por cargo. O Eklesia não mostra isso de forma clara. Troque o "Ver como" no topo para testar.', decidir: ['Revisar esta tabela com o pastor.'] },
  'g-configuracoes': { origem: ['Novo'], ideia: 'Dados da igreja, chave Pix, módulos ligados e prazos de apagar dados.', decidir: [] },
};

/* ---------- Mapa de funcionalidades ---------- */
/* ek = Eklesia, cg = Churchgether, ar = link da cadeira (wireframe Arena). v1 = proposta inicial. */
const L = (area, func, ek, cg, ar, v1, porque) => ({ area, func, ek, cg, ar, v1, porque });
export const MAPA = [
  L('Acesso', 'Entrar só com WhatsApp e código (sem senha, sem CPF)', 0, 0, 0, 'Essencial', 'É a maior queixa do sistema atual. Sem isso, a adesão não sobe.'),
  L('Acesso', 'Usar como visitante, sem cadastro', 0, 0, 1, 'Essencial', 'O link da cadeira já funciona assim. Ninguém deve travar na porta.'),
  L('Acesso', 'Cadastro pelo próprio membro, com aprovação da secretaria', 0, 1, 0, 'Essencial', 'Tira o trabalho da secretaria de cadastrar e mandar senha.'),
  L('Acesso', 'App instalado pelo link, sem loja', 0, 0, 1, 'Essencial', 'Custo zero e atualização na hora. Funciona em Android e iPhone.'),
  L('Acesso', 'App com nome da igreja nas lojas (Apple/Google)', 1, 1, 0, 'Talvez não', 'Custa taxa anual e demora meses para aprovar. O link resolve.'),
  L('Acesso', 'Letra maior e modo escuro', 0, 0, 0, 'Essencial', 'Inclui os mais velhos. Pedido também feito por usuários do Churchgether.'),
  L('Acesso', 'Excluir conta e baixar meus dados (LGPD)', 0, 1, 0, 'Essencial', 'Obrigação legal e sinal de confiança.'),
  L('Vida diária', 'Devocional do dia', 1, 0, 1, 'Essencial', 'Principal motivo para abrir o app todo dia.'),
  L('Vida diária', 'Bíblia dentro do app', 0, 0, 0, 'Essencial', 'Ninguém mais tem. Usar tradução de domínio público ou com licença aberta.'),
  L('Vida diária', 'Planos de leitura bíblica', 1, 0, 0, 'Essencial', 'Hábito diário com pouco esforço da equipe (planos prontos).'),
  L('Vida diária', 'Jornadas devocionais (ex.: 21 dias de oração)', 0, 1, 0, 'Essencial', 'Une a igreja num mesmo propósito e cria rotina.'),
  L('Vida diária', 'Salas/grupos de devocional', 0, 0, 1, 'Essencial', 'Já existem no WhatsApp. É só um link.'),
  L('Vida diária', 'Sequência de presença e leitura', 0, 1, 0, 'Essencial', 'Incentivo leve, particular e que pode ser desligado.'),
  L('Vida diária', 'Conquistas particulares', 0, 1, 0, 'Depois', 'Bom reforço, mas não é o que trava a adesão.'),
  L('Vida diária', 'Ranking entre membros', 0, 1, 0, 'Talvez não', 'Pode constranger e criar comparação.'),
  L('Vida diária', 'Retrospectiva do ano para compartilhar', 0, 1, 0, 'Depois', 'Ótimo para dezembro e para o Instagram, quando já houver dados.'),
  L('Culto', 'Check-in do culto pelo celular', 0, 1, 0, 'Essencial', 'Sem presença não dá para perceber quem está sumindo.'),
  L('Culto', 'Resumo da mensagem', 0, 0, 1, 'Essencial', 'Quem faltou não fica de fora. Pouco trabalho por semana.'),
  L('Culto', 'Pregações em vídeo e áudio', 1, 0, 0, 'Essencial', 'Só links do YouTube: custo zero.'),
  L('Culto', 'Culto ao vivo dentro do app', 1, 0, 0, 'Depois', 'Abrir o YouTube resolve na v1.'),
  L('Culto', 'Materiais para baixar', 1, 1, 0, 'Essencial', 'Estudo da célula e slides em um lugar só.'),
  L('Culto', 'Manifesto e quem somos', 1, 0, 1, 'Essencial', 'Já está escrito no link da cadeira.'),
  L('Comunidade', 'Jornal / notícias da igreja', 1, 0, 1, 'Essencial', 'O "jornal digital" é a ideia central do link da cadeira.'),
  L('Comunidade', 'Mural da comunidade com reações', 0, 1, 0, 'Depois', 'Precisa de alguém para moderar.'),
  L('Comunidade', 'Feed da rede (várias unidades)', 0, 1, 0, 'Talvez não', 'A Arena tem uma unidade.'),
  L('Comunidade', 'Recados e conversa entre membros', 1, 0, 0, 'Talvez não', 'O WhatsApp já faz isso; moderar dá trabalho.'),
  L('Comunidade', 'Contatos e profissionais da igreja', 1, 0, 0, 'Talvez não', 'Risco de privacidade e de uso comercial.'),
  L('Comunicação', 'Avisos no celular para todos ou por grupo', 1, 1, 0, 'Essencial', 'Substitui parte dos avisos do púlpito e dos grupos.'),
  L('Comunicação', 'WhatsApp automático (aniversário, lembretes)', 1, 0, 0, 'Depois', 'A API oficial cobra por mensagem.'),
  L('Comunicação', 'E-mail e SMS', 1, 0, 0, 'Talvez não', 'Pouca leitura e SMS tem custo.'),
  L('Agenda', 'Agenda da igreja', 1, 1, 1, 'Essencial', 'Todos têm. Básico.'),
  L('Agenda', 'Adicionar evento na agenda do celular', 0, 0, 1, 'Essencial', 'Lembrete automático, sem custo.'),
  L('Agenda', 'Inscrição grátis em eventos', 1, 0, 1, 'Essencial', 'Organiza lugares e lista de presença.'),
  L('Agenda', 'Inscrição paga (acampamento, conferência)', 1, 0, 0, 'Depois', 'Precisa de conta no Mercado Pago ou Stripe.'),
  L('Agenda', 'Certificado de participação', 1, 0, 0, 'Talvez não', 'Uso raro.'),
  L('Agenda', 'Reserva de salas e equipamentos', 1, 0, 0, 'Depois', 'Útil quando muitos ministérios disputam espaço.'),
  L('Cuidado', 'Pedido de oração', 1, 1, 1, 'Essencial', 'Cuidado pastoral; todos têm.'),
  L('Cuidado', 'Visão da equipe: contagem por tema e frase para o púlpito', 0, 0, 1, 'Essencial', 'Ideia própria da Arena; ninguém mais faz.'),
  L('Cuidado', 'Mural de oração (opcional, sem nome)', 0, 0, 0, 'Depois', 'Bonito, mas exige moderação.'),
  L('Cuidado', 'Pedido de visita pastoral', 1, 0, 0, 'Depois', 'Pode começar pelo WhatsApp.'),
  L('Cuidado', 'Primeira vez: visitante deixa contato', 1, 0, 1, 'Essencial', 'Não perder quem chega.'),
  L('Cuidado', 'Acompanhamento do visitante até virar membro', 1, 0, 0, 'Essencial', 'Sem dono, o visitante some.'),
  L('Cuidado', 'Alerta de quem está sumido (14 dias)', 0, 1, 0, 'Essencial', 'É o que faz o app valer para o pastor.'),
  L('Cuidado', 'Agenda de atendimentos do pastor', 1, 0, 0, 'Depois', 'Hoje é feito por WhatsApp.'),
  L('Pessoas', 'Cadastro de membros e ficha', 1, 1, 0, 'Essencial', 'Base de tudo.'),
  L('Pessoas', 'Famílias ligadas', 1, 0, 0, 'Essencial', 'Necessário para Kids e para o cuidado.'),
  L('Pessoas', 'Perfil editado pelo próprio membro, com privacidade', 1, 1, 0, 'Essencial', 'Dados sempre atualizados sem a secretaria.'),
  L('Pessoas', 'Aniversariantes do dia e da semana', 1, 0, 0, 'Essencial', 'Pedido antigo de líderes; fácil de fazer.'),
  L('Pessoas', 'Carteirinha digital com QR', 1, 1, 0, 'Depois', 'Definir antes para que serve.'),
  L('Células', 'Encontrar uma célula perto', 1, 0, 1, 'Essencial', 'Porta de entrada do visitante.'),
  L('Células', 'Presença e relatório pelo líder no celular', 1, 0, 0, 'Essencial', 'Substitui papel e mensagens soltas.'),
  L('Células', 'Estudo da semana para as células', 1, 0, 0, 'Essencial', 'Um PDF por semana.'),
  L('Células', 'Discipulado (encontros e conteúdos)', 1, 0, 0, 'Depois', 'Depende de como a Arena faz discipulado.'),
  L('Servir', 'Ministérios e "quero servir"', 1, 0, 1, 'Essencial', 'Transforma vontade em conversa com o líder.'),
  L('Servir', 'Escalas com aceitar, recusar e trocar', 1, 1, 0, 'Essencial', 'Tira a escala do grupo de WhatsApp.'),
  L('Servir', 'Aviso automático de conflito na escala', 0, 0, 0, 'Essencial', 'Evita furo no culto.'),
  L('Kids', 'Check-in infantil com QR e etiqueta', 1, 1, 0, 'Depois', 'Precisa de impressora e de treinar a equipe.'),
  L('Kids', 'Ficha médica e alergias', 1, 0, 0, 'Depois', 'Dado sensível de criança: fazer com cuidado.'),
  L('Kids', 'Saída só com código do responsável', 1, 0, 0, 'Depois', 'Segurança. Junto com o check-in infantil.'),
  L('Ensino', 'EBD: turmas, presença e material', 1, 0, 0, 'Depois', 'Confirmar se existe EBD hoje.'),
  L('Ofertar', 'Pix: copiar chave', 0, 0, 1, 'Essencial', 'Já funciona no link da cadeira.'),
  L('Ofertar', 'Pix com valor (copia e cola dinâmico)', 0, 0, 0, 'Depois', 'Precisa de integração com banco ou intermediário.'),
  L('Ofertar', 'Cartão e contribuição recorrente', 1, 1, 0, 'Talvez não', 'Taxas altas; Pix resolve para a maioria.'),
  L('Ofertar', 'Campanhas com meta e barra de progresso', 1, 0, 0, 'Depois', 'Motiva, mas precisa de números atualizados.'),
  L('Ofertar', 'Histórico e informe anual do membro', 0, 0, 0, 'Depois', 'Depende de lançar quem deu quanto.'),
  L('Tesouraria', 'Entradas, saídas e categorias', 1, 0, 0, 'Depois', 'Ver o que a tesouraria usa hoje.'),
  L('Tesouraria', 'Dízimos por pessoa com privacidade', 1, 1, 0, 'Depois', 'Só a tesouraria vê nomes.'),
  L('Tesouraria', 'Recibos', 0, 0, 0, 'Depois', 'Junto com o informe anual.'),
  L('Tesouraria', 'Contas a pagar, orçamento e contabilidade', 1, 0, 0, 'Talvez não', 'Sistema contábil próprio faz melhor.'),
  L('Assembleia', 'Assembleia com presença e voto pelo app', 1, 0, 0, 'Talvez não', 'Uso 1 ou 2 vezes ao ano; conferir estatuto.'),
  L('Assembleia', 'Enquetes rápidas', 1, 0, 0, 'Depois', 'Útil para ouvir a igreja.'),
  L('Administração', 'Patrimônio com etiqueta', 1, 0, 0, 'Talvez não', 'Planilha resolve.'),
  L('Administração', 'Biblioteca (empréstimo de livros)', 1, 0, 0, 'Talvez não', 'Pouco uso.'),
  L('Administração', 'Convenção / várias igrejas', 1, 1, 0, 'Talvez não', 'Não é o caso da Arena.'),
  L('Administração', 'Site da igreja', 1, 0, 0, 'Talvez não', 'O próprio app pelo link faz esse papel.'),
  L('Liderança', 'Visão geral (frequência, visitantes, sumidos)', 1, 1, 0, 'Essencial', 'O que o pastor olha toda segunda.'),
  L('Liderança', 'Relatórios para reunião', 1, 1, 0, 'Depois', 'A visão geral cobre o começo.'),
  L('Liderança', 'Resumos com inteligência artificial', 0, 1, 0, 'Talvez não', 'Custa e não é prioridade.'),
  L('Liderança', 'Permissões por cargo', 1, 0, 0, 'Essencial', 'Protege dados de oração, saúde e dízimo.'),
  L('Liderança', 'Publicar conteúdo sem mexer em código', 1, 1, 0, 'Essencial', 'A Mídia precisa de autonomia.'),
  L('Liderança', 'Compartilhar o link e convidar', 0, 0, 1, 'Essencial', 'Crescimento de graça, pelo WhatsApp.'),
].map((l, i) => ({ id: `f${i + 1}`, ...l }));
