/* Teste de compatibilidade para casais — perguntas, contas e link.
   Sem tela aqui: este arquivo pode ser testado no Node (node core.test.js). */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CC = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const VERSION = 1;

  /* ---------- seções ---------- */
  const SECTIONS = [
    { id: 'big5', title: 'Personalidade', icon: '🌱', minutes: 4,
      intro: 'Como você costuma ser no dia a dia. Não existe resposta certa: responda como você é, não como gostaria de ser.' },
    { id: 'apego', title: 'Jeito de se vincular', icon: '🤝', minutes: 3,
      intro: 'Como você se sente sobre proximidade, confiança e distância na relação. Pense em como você é com {p}.' },
    { id: 'comun', title: 'Comunicação e conflitos', icon: '💬', minutes: 3,
      intro: 'Como você conversa, discorda e faz as pazes. Seja honesto(a): ninguém vai ver suas respostas uma por uma.' },
    { id: 'amor', title: 'Linguagens do amor', icon: '💝', minutes: 2,
      intro: 'Escolha o que faz você se sentir mais amado(a). As duas opções são boas: vá no que pesa mais para você. É uma ferramenta de conversa, não um teste científico.' },
    { id: 'valores', title: 'Valores e planos de vida', icon: '🏡', minutes: 3,
      intro: 'Filhos, dinheiro, casa, família e rotina. Aqui não importa o "certo", e sim o quanto vocês pensam parecido.' },
    { id: 'fe', title: 'Fé e relacionamento cristão', icon: '✝️', minutes: 3,
      intro: 'Como a fé faz parte da sua vida e de como você quer viver a relação. Vale para qualquer tradição cristã. Se a fé não é central para você hoje, responda com sinceridade: isso também é um bom tema de conversa.' }
  ];

  const LIKERT = ['Discordo totalmente', 'Discordo', 'Nem concordo nem discordo', 'Concordo', 'Concordo totalmente'];

  /* ---------- perguntas ----------
     s: seção · k: o que mede · r: invertida (concordar = menos do traço)
     Itens escritos para este teste, inspirados em conceitos públicos (IPIP, ECR-R, Gottman, Chapman). */
  const Q = [
    // Personalidade (Big Five) — E energia social, A gentileza, C organização, S estabilidade, O abertura
    { s: 'big5', k: 'E', t: 'Me sinto à vontade puxando conversa com pessoas que não conheço.' },
    { s: 'big5', k: 'A', t: 'Me importo de verdade com o que os outros estão sentindo.' },
    { s: 'big5', k: 'C', t: 'Gosto de deixar as coisas organizadas e no lugar.' },
    { s: 'big5', k: 'S', t: 'Consigo manter a calma quando as coisas dão errado.' },
    { s: 'big5', k: 'O', t: 'Gosto de experimentar coisas novas: lugares, comidas, ideias.' },
    { s: 'big5', k: 'E', t: 'Em festas e encontros, gosto de estar no meio das conversas.' },
    { s: 'big5', k: 'A', t: 'Às vezes sou duro(a) ou frio(a) com as pessoas sem perceber.', r: true },
    { s: 'big5', k: 'C', t: 'Costumo deixar tarefas para a última hora.', r: true },
    { s: 'big5', k: 'S', t: 'Fico preocupado(a) com muitas coisas ao mesmo tempo.', r: true },
    { s: 'big5', k: 'O', t: 'Prefiro a rotina conhecida a novidades.', r: true },
    { s: 'big5', k: 'E', t: 'Em grupo, prefiro ficar mais na minha.', r: true },
    { s: 'big5', k: 'A', t: 'Gosto de ajudar, mesmo quando isso me dá trabalho.' },
    { s: 'big5', k: 'C', t: 'Cumpro o que prometo, mesmo nas pequenas coisas.' },
    { s: 'big5', k: 'S', t: 'Me irrito com facilidade.', r: true },
    { s: 'big5', k: 'O', t: 'Me pego pensando em ideias, histórias ou em como as coisas poderiam ser diferentes.' },
    { s: 'big5', k: 'E', t: 'Depois de muito tempo com gente, preciso ficar sozinho(a) para recarregar.', r: true },
    { s: 'big5', k: 'A', t: 'Os problemas dos outros não me interessam muito.', r: true },
    { s: 'big5', k: 'C', t: 'Esqueço compromissos ou deixo coisas pela metade com frequência.', r: true },
    { s: 'big5', k: 'S', t: 'Raramente me sinto ansioso(a) ou tenso(a).' },
    { s: 'big5', k: 'O', t: 'Conversas sobre ideias e assuntos profundos me cansam.', r: true },

    // Apego — X ansiedade, V evitação
    { s: 'apego', k: 'X', t: 'Tenho medo de que {p} perca o interesse por mim.' },
    { s: 'apego', k: 'V', t: 'Prefiro não mostrar a {p} como me sinto lá no fundo.' },
    { s: 'apego', k: 'X', t: 'Quando {p} demora a responder, começo a imaginar que algo está errado.' },
    { s: 'apego', k: 'V', t: 'Fico desconfortável quando {p} quer muita proximidade emocional.' },
    { s: 'apego', k: 'X', t: 'Preciso ouvir com frequência que sou amado(a) para me sentir seguro(a).' },
    { s: 'apego', k: 'V', t: 'Me sinto à vontade contando com {p} quando preciso.', r: true },
    { s: 'apego', k: 'X', t: 'Fico com receio de gostar mais de {p} do que {p} gosta de mim.' },
    { s: 'apego', k: 'V', t: 'Quando estou mal, tendo a me fechar em vez de procurar {p}.' },
    { s: 'apego', k: 'X', t: 'Raramente me preocupo com a possibilidade de ser deixado(a).', r: true },
    { s: 'apego', k: 'V', t: 'Conto para {p} praticamente tudo o que se passa comigo.', r: true },
    { s: 'apego', k: 'X', t: 'Quando a gente discute, fico com medo de que a relação acabe.' },
    { s: 'apego', k: 'V', t: 'É fácil para mim pedir conforto ou ajuda a {p}.', r: true },

    // Comunicação e conflito — r: true nos comportamentos que machucam (concordar = menos saudável)
    { s: 'comun', k: 'crit', t: 'Quando algo me incomoda, costumo começar com "você sempre" ou "você nunca".', r: true },
    { s: 'comun', k: 'mapa', t: 'Sei quais são as maiores preocupações e sonhos de {p} neste momento.' },
    { s: 'comun', k: 'desp', t: 'Em discussões, já revirei os olhos, fui irônico(a) ou zombei de {p}.', r: true },
    { s: 'comun', k: 'repa', t: 'No meio de uma briga, consigo fazer uma pausa, um carinho ou uma piada para baixar a tensão.' },
    { s: 'comun', k: 'defe', t: 'Quando {p} reclama de algo, minha primeira reação é me justificar.', r: true },
    { s: 'comun', k: 'admi', t: 'Digo com frequência o que admiro em {p}.' },
    { s: 'comun', k: 'retr', t: 'Quando a conversa esquenta, me calo ou saio de perto sem dizer nada.', r: true },
    { s: 'comun', k: 'crit', t: 'Às vezes reclamo do jeito de {p} ser, e não só do que aconteceu.', r: true },
    { s: 'comun', k: 'mapa', t: 'Pergunto com interesse sobre o dia de {p} e lembro dos detalhes.' },
    { s: 'comun', k: 'desp', t: 'Às vezes me sinto superior a {p} quando discordamos.', r: true },
    { s: 'comun', k: 'repa', t: 'Quando {p} tenta fazer as pazes, eu aceito com facilidade.' },
    { s: 'comun', k: 'defe', t: 'Tenho dificuldade de admitir a minha parte num problema.', r: true },
    { s: 'comun', k: 'admi', t: 'Mesmo chateado(a), consigo lembrar das qualidades de {p}.' },
    { s: 'comun', k: 'retr', t: 'Prefiro evitar uma conversa difícil a enfrentá-la.', r: true },

    // Linguagens do amor — escolha forçada. P palavras, T tempo, R presentes, S serviço, F toque
    { s: 'amor', type: 'choice', a: 'Ouvir de {p}: "tenho orgulho de você"', ka: 'P', b: 'Passar uma tarde inteira com {p}, sem celular', kb: 'T' },
    { s: 'amor', type: 'choice', a: 'Ganhar uma lembrancinha que mostra que {p} pensou em mim', ka: 'R', b: 'Receber uma mensagem carinhosa no meio do dia', kb: 'P' },
    { s: 'amor', type: 'choice', a: 'Ser elogiado(a) por algo que fiz', ka: 'P', b: '{p} resolver por mim uma tarefa chata', kb: 'S' },
    { s: 'amor', type: 'choice', a: 'Um abraço demorado', ka: 'F', b: 'Ouvir "eu te amo" dito com calma, olhando nos olhos', kb: 'P' },
    { s: 'amor', type: 'choice', a: 'Um passeio só nosso', ka: 'T', b: 'Uma surpresa embrulhada', kb: 'R' },
    { s: 'amor', type: 'choice', a: '{p} me ajudar com algo que eu estava adiando', ka: 'S', b: 'Uma conversa longa e sem pressa', kb: 'T' },
    { s: 'amor', type: 'choice', a: 'Fazer alguma coisa juntos, lado a lado', ka: 'T', b: 'Ficar abraçados no sofá ou andar de mãos dadas', kb: 'F' },
    { s: 'amor', type: 'choice', a: '{p} cuidar de tudo quando estou cansado(a)', ka: 'S', b: 'Um presente escolhido com cuidado no meu aniversário', kb: 'R' },
    { s: 'amor', type: 'choice', a: 'Receber flores, um doce ou um bilhete', ka: 'R', b: 'Um carinho no cabelo ou um beijo inesperado', kb: 'F' },
    { s: 'amor', type: 'choice', a: 'Ser recebido(a) com um abraço apertado', ka: 'F', b: 'Chegar em casa e ver que {p} arrumou algo por mim', kb: 'S' },

    // Valores e planos de vida — o que importa é a distância entre os dois
    { s: 'valores', k: 'filhos', t: 'Quero ter filhos.' },
    { s: 'valores', k: 'quando', t: 'Se tivermos filhos, gostaria que viessem logo nos primeiros anos de casados.' },
    { s: 'valores', k: 'poupar', t: 'Prefiro guardar dinheiro a gastar agora com experiências e conforto.' },
    { s: 'valores', k: 'conta', t: 'Depois de casados, o dinheiro dos dois deve ir para uma conta só, do casal.' },
    { s: 'valores', k: 'compras', t: 'Compras grandes devem ser decididas sempre a dois.' },
    { s: 'valores', k: 'perto', t: 'Me vejo morando perto da minha família.' },
    { s: 'valores', k: 'mudar', t: 'Toparia mudar de cidade ou de país por uma boa oportunidade.' },
    { s: 'valores', k: 'carreira', t: 'Minha carreira é uma prioridade alta na minha vida, mesmo que exija muito tempo.' },
    { s: 'valores', k: 'familia', t: 'Acho normal que nossas famílias participem bastante das nossas decisões.' },
    { s: 'valores', k: 'agenda', t: 'Gosto de ter a agenda cheia de compromissos e encontros com amigos.' },
    { s: 'valores', k: 'tarefas', t: 'As tarefas da casa devem ser divididas de forma igual entre os dois.' },
    { s: 'valores', k: 'arrumada', t: 'Uma casa arrumada todos os dias é muito importante para mim.' },
    { s: 'valores', k: 'lazer', t: 'Nas folgas, prefiro descansar em casa a sair e passear.' },
    { s: 'valores', k: 'espaco', t: 'É importante ter tempo só meu, para amigos ou hobbies, mesmo num relacionamento.' },

    // Fé e relacionamento cristão
    { s: 'fe', k: 'centro', t: 'Quero que a fé seja o centro do nosso relacionamento.' },
    { s: 'fe', k: 'orar', t: 'Gostaria de orar junto com {p} com frequência.' },
    { s: 'fe', k: 'biblia', t: 'Gosto da ideia de ler a Bíblia ou um devocional junto com {p}.' },
    { s: 'fe', k: 'igreja', t: 'Participar juntos de uma igreja ou comunidade é importante para mim.' },
    { s: 'fe', k: 'tradicao', t: 'Para mim, tudo bem se tivermos igrejas ou tradições cristãs diferentes.' },
    { s: 'fe', k: 'perdao', t: 'Quando {p} me magoa, consigo perdoar sem ficar trazendo o assunto de volta.' },
    { s: 'fe', k: 'graca', t: 'Peço perdão com facilidade quando erro.' },
    { s: 'fe', k: 'amor', t: 'Procuro ser paciente e não guardar rancor, mesmo nos dias difíceis.' },
    { s: 'fe', k: 'servir', t: 'Gosto de servir {p} no dia a dia, mesmo quando ninguém vê.' },
    { s: 'fe', k: 'entrega', t: 'Acredito que, no casamento, os dois devem colocar o bem do outro antes do próprio.' },
    { s: 'fe', k: 'pureza', t: 'Ter limites claros para a intimidade física, de acordo com a nossa fé, é importante para mim.' },
    { s: 'fe', k: 'dizimo', t: 'Dizimar ou ofertar com regularidade faz parte de como quero cuidar do nosso dinheiro.' },
    { s: 'fe', k: 'filhosfe', t: 'Se tivermos filhos, quero criá-los dentro da fé.' },
    { s: 'fe', k: 'conselho', t: 'Estou disposto(a) a buscar conselho pastoral ou mentoria de casais quando precisarmos.' }
  ];

  /* ---------- textos de resultado ---------- */
  const TRAITS = {
    E: { name: 'Energia social', desc: 'Se a pessoa se recarrega no meio de gente (mais alto) ou no sossego e em grupos pequenos (mais baixo).',
      high: 'Os dois gostam de gente e de movimento. Fica fácil planejar encontros; só cuidem para sobrar tempo a dois.',
      low: 'Os dois se recarregam no sossego. Vocês provavelmente curtem programas tranquilos; cuidem para não se isolar dos amigos.',
      mid: 'Vocês têm um ritmo social parecido, o que facilita combinar os fins de semana.',
      diff: 'Um se recarrega com gente e o outro no sossego. Isso pode se complementar muito bem: um abre portas, o outro traz calma.',
      tip: 'Antes de festas e encontros, combinem quanto tempo ficar e um sinal discreto para ir embora.' },
    A: { name: 'Gentileza', desc: 'Cuidado com os sentimentos dos outros e vontade de cooperar.',
      high: 'Os dois tendem a cuidar e a ceder. É uma ótima base para a convivência; só não deixem de dizer o que incomoda.',
      low: 'Os dois são mais diretos. Sinceridade é bom, mas combinem de cuidar do tom nas conversas difíceis.',
      mid: 'Vocês têm um jeito parecido de tratar as pessoas, o que costuma ajudar na convivência.',
      diff: 'Um é mais direto e o outro mais cuidadoso. O mais direto pode suavizar o tom; o mais gentil pode dizer o que precisa, sem medo.',
      tip: 'Agradeçam em voz alta os pequenos cuidados do dia a dia.' },
    C: { name: 'Organização', desc: 'Planejamento, pontualidade e cumprir combinados.',
      high: 'Os dois gostam de planejar e cumprir combinados. A casa e as contas tendem a andar bem; deixem espaço para o improviso.',
      low: 'Os dois são mais flexíveis. A vida fica leve, mas contas e prazos pedem um sistema simples combinado entre vocês.',
      mid: 'Vocês têm um nível de organização parecido, o que evita muitas brigas de rotina.',
      diff: 'Um gosta de tudo planejado e o outro é mais flexível. Isso costuma aparecer em horários, tarefas da casa e dinheiro.',
      tip: 'Dividam as tarefas pelo que cada um faz melhor e combinem o que é inegociável para quem é mais organizado.' },
    S: { name: 'Estabilidade emocional', desc: 'Facilidade de manter a calma diante do estresse e das preocupações.',
      high: 'Os dois costumam manter a calma. Isso ajuda muito nas fases difíceis.',
      low: 'Os dois sentem o estresse com intensidade. Criem juntos rituais de calma: caminhar, orar, respirar e pausar antes de decidir.',
      mid: 'Vocês reagem ao estresse de um jeito parecido, o que ajuda a se entenderem nos dias pesados.',
      diff: 'Um sente as preocupações com mais intensidade. O mais calmo pode acolher sem minimizar ("entendo que isso te preocupa"); o mais sensível pode dizer do que precisa.',
      tip: 'Perguntem um ao outro: "nos dias ruins, o que mais te ajuda: conversar, um abraço ou um tempo sozinho(a)?"' },
    O: { name: 'Abertura a novidades', desc: 'Curiosidade e gosto por ideias, lugares e experiências novas.',
      high: 'Os dois gostam de novidade. Viagens, projetos e conversas profundas devem render muito.',
      low: 'Os dois valorizam o conhecido. Isso traz estabilidade; de vez em quando, topem uma pequena aventura juntos.',
      mid: 'Vocês têm uma curiosidade parecida, então costumam topar os mesmos programas.',
      diff: 'Um busca novidade e o outro prefere o conhecido. O curioso traz aventura; o mais tradicional traz segurança.',
      tip: 'Alternem: um programa novo, um programa de sempre.' }
  };
  const TRAIT_ORDER = ['E', 'A', 'C', 'S', 'O'];

  const ATTACH = {
    seguro: { name: 'Seguro', desc: 'Se sente à vontade com proximidade e também com espaço. Confia sem precisar de confirmação o tempo todo.' },
    ansioso: { name: 'Ansioso', desc: 'Ama com intensidade e precisa de sinais de que está tudo bem. Silêncio e distância podem acender um alarme por dentro.' },
    evitativo: { name: 'Evitativo', desc: 'Valoriza a independência e tende a se fechar quando as emoções ficam fortes. Precisa de espaço para se sentir seguro(a).' },
    misto: { name: 'Misto', desc: 'Deseja proximidade, mas também tem receio dela. Pode alternar entre buscar o outro e se afastar.' }
  };
  const ATTACH_PAIRS = {
    'seguro+seguro': 'Os dois se sentem seguros na relação. Vocês tendem a conversar com abertura e a se reaproximar rápido depois das brigas. Continuem cuidando disso com tempo de qualidade.',
    'seguro+ansioso': 'Quem é mais seguro pode ser um porto tranquilo para quem é mais ansioso. Sinais simples de carinho e previsibilidade ("vou chegar às 20h") acalmam muito.',
    'seguro+evitativo': 'Quem é mais seguro pode respeitar o espaço do outro sem levar para o lado pessoal. Quem é mais evitativo pode ir se abrindo aos poucos, num ritmo que dê para sustentar.',
    'seguro+misto': 'Quem é mais seguro traz estabilidade para quem oscila entre buscar e se afastar. Paciência e combinados claros ajudam a criar confiança.',
    'ansioso+ansioso': 'Os dois precisam de muita confirmação. Isso cria muita proximidade, mas os dois podem se preocupar ao mesmo tempo. Combinem formas de tranquilizar um ao outro.',
    'ansioso+evitativo': 'Essa é uma combinação comum e tem um ciclo conhecido: um busca mais quando sente distância, e o outro se afasta quando se sente pressionado. Dá para quebrar o ciclo: quem busca pode pedir com calma ("preciso de um abraço"); quem se afasta pode avisar que volta ("preciso de 20 minutos e já venho").',
    'ansioso+misto': 'Os dois sentem forte o medo de perder o outro, e um deles também tem receio de proximidade. Falar abertamente sobre esses medos, sem acusação, aproxima muito.',
    'evitativo+evitativo': 'Os dois valorizam independência. Raramente vão se sufocar, mas podem ficar distantes sem perceber. Marquem momentos fixos para conversar sobre sentimentos.',
    'evitativo+misto': 'Um prefere espaço e o outro oscila entre buscar e se afastar. Sem perceber, vocês podem evitar os assuntos importantes. Um ritual semanal de conversa ajuda.',
    'misto+misto': 'Os dois desejam proximidade e também têm receio dela. Com paciência, vocês podem ser lugar seguro um para o outro. Aqui, uma ajuda de fora (mentoria ou terapia de casal) pode fazer muita diferença.'
  };

  const COMM = {
    crit: { name: 'Falar sem criticar', bad: true, horse: 'Crítica',
      tip: 'Troque "você nunca…" por "eu me senti… quando… e preciso de…". Falar do fato e do que você sente abre a conversa; atacar o jeito do outro fecha.' },
    desp: { name: 'Respeito nas discussões', bad: true, horse: 'Desprezo',
      tip: 'Ironia, deboche e revirar os olhos são os sinais que mais machucam. O remédio é o oposto: criar o hábito de agradecer e valorizar o outro todo dia.' },
    defe: { name: 'Assumir a própria parte', bad: true, horse: 'Defensividade',
      tip: 'Antes de se justificar, procure a parte que é sua: "você tem razão nisso, desculpa". Isso desarma a briga mais rápido do que qualquer argumento.' },
    retr: { name: 'Ficar na conversa', bad: true, horse: 'Retraimento',
      tip: 'Se a cabeça "desligar", tudo bem fazer uma pausa, mas avise: "preciso de 20 minutos para me acalmar e já volto". E volte.' },
    repa: { name: 'Fazer as pazes', tip: 'Combinem um gesto ou palavra de paz (um toque na mão, um "vamos recomeçar?") e aceitem quando o outro usar.' },
    mapa: { name: 'Conhecer o mundo do outro', tip: 'Uma vez por semana, perguntem: "o que está te preocupando? o que você está esperando com alegria?"' },
    admi: { name: 'Admiração e carinho', tip: 'Digam todo dia uma coisa específica que vocês admiram ou agradecem no outro.' }
  };
  const COMM_ORDER = ['crit', 'desp', 'defe', 'retr', 'repa', 'mapa', 'admi'];

  const LOVE = {
    P: { name: 'Palavras de afirmação', how: 'Elogios sinceros, "tenho orgulho de você", bilhetes e mensagens carinhosas. Críticas duras machucam mais {n}.' },
    T: { name: 'Tempo de qualidade', how: 'Atenção total: celular longe, conversa sem pressa, um passeio só de vocês. Cancelar encontros pesa mais para {n}.' },
    R: { name: 'Presentes', how: 'Lembranças simples que mostram "pensei em você": um doce, uma flor, algo que {n} comentou que queria. O valor não importa, o cuidado sim.' },
    S: { name: 'Atos de serviço', how: 'Ajudar no que pesa: resolver uma tarefa, preparar algo, cuidar quando {n} estiver cansado(a). Promessas não cumpridas pesam mais.' },
    F: { name: 'Toque físico', how: 'Abraços, mãos dadas, um carinho ao passar. Distância física em momentos difíceis pesa mais para {n}.' }
  };
  const LOVE_ORDER = ['P', 'T', 'R', 'S', 'F'];

  const VALUES = {
    filhos: { topic: 'Ter filhos', ask: ['Vocês se imaginam com filhos? Quantos?', 'O que faríamos se um quisesse e o outro não, ou se não viessem naturalmente?'] },
    quando: { topic: 'Quando ter filhos', ask: ['Que fase da vida parece a certa para ter filhos?', 'O que precisa estar no lugar antes: casa, dinheiro, trabalho?'] },
    poupar: { topic: 'Gastar ou guardar', ask: ['Quanto do que ganhamos queremos guardar todo mês?', 'Que tipo de gasto vale a pena para cada um de nós?'] },
    conta: { topic: 'Dinheiro junto ou separado', ask: ['Conta conjunta, separada ou uma mistura dos dois?', 'Como cada um viu os pais lidarem com dinheiro?'] },
    compras: { topic: 'Decisões de compras grandes', ask: ['A partir de que valor uma compra deve ser decidida a dois?', 'Como lidar com dívidas que um de nós já tem?'] },
    perto: { topic: 'Morar perto da família', ask: ['Onde nos vemos morando daqui a cinco anos?', 'Quão perto das nossas famílias queremos estar?'] },
    mudar: { topic: 'Mudar de cidade', ask: ['Se surgisse uma proposta em outra cidade, como decidiríamos?', 'O que nos prende onde estamos hoje?'] },
    carreira: { topic: 'Espaço da carreira', ask: ['Quanto tempo e energia cada um quer dar ao trabalho?', 'Como apoiaremos o crescimento profissional um do outro?'] },
    familia: { topic: 'Família de origem nas decisões', ask: ['Que decisões são só nossas, e onde queremos ouvir nossas famílias?', 'Como vamos dividir datas especiais entre as duas famílias?'] },
    agenda: { topic: 'Vida social', ask: ['Quantos compromissos por semana parecem bons para cada um?', 'Como equilibrar tempo com amigos e tempo a dois?'] },
    tarefas: { topic: 'Divisão das tarefas da casa', ask: ['Que tarefas cada um gosta mais (ou detesta menos) de fazer?', 'Como dividiremos a casa quando a rotina apertar?'] },
    arrumada: { topic: 'Casa arrumada', ask: ['O que é "casa arrumada" para cada um?', 'O que incomoda de verdade, e o que dá para deixar passar?'] },
    lazer: { topic: 'Jeito de descansar', ask: ['Como seria um fim de semana perfeito para cada um?', 'Dá para alternar programas de casa e de rua?'] },
    espaco: { topic: 'Tempo só seu', ask: ['Quanto tempo sozinho(a) ou com amigos cada um precisa por semana?', 'Como pedir esse tempo sem o outro se sentir rejeitado(a)?'] }
  };

  /* Versículos em texto adaptado (paráfrase fiel), com a referência para ler na sua tradução preferida. */
  const FAITH = {
    centro: { topic: 'A fé no centro da relação', ref: 'Eclesiastes 4:12', verse: 'Um cordão de três dobras não se rompe com facilidade.',
      reflection: 'Quando o casal coloca Deus no meio, os dois não carregam a relação sozinhos.',
      practice: 'Perguntem: "o que significa, na prática, Deus ser o centro da nossa relação?"' },
    orar: { topic: 'Orar juntos', ref: 'Mateus 18:20', verse: 'Onde dois ou três estão reunidos em meu nome, ali estou no meio deles.',
      reflection: 'Orar juntos é uma das formas mais simples de intimidade: vocês ouvem o coração um do outro diante de Deus.',
      practice: 'Esta semana, orem juntos por dois minutos antes de dormir ou por mensagem, um pelo outro.' },
    biblia: { topic: 'A Palavra no dia a dia', ref: 'Salmos 119:105', verse: 'A tua palavra é lâmpada para os meus pés e luz para o meu caminho.',
      reflection: 'Ler a Bíblia juntos dá ao casal uma linguagem comum para as decisões.',
      practice: 'Escolham um livro curto (Filipenses, por exemplo) e leiam um capítulo por semana, comentando o que tocou cada um.' },
    igreja: { topic: 'Igreja e comunidade', ref: 'Hebreus 10:24-25', verse: 'Pensemos em como estimular uns aos outros ao amor e às boas obras, sem deixar de nos reunir.',
      reflection: 'Uma comunidade sustenta o casal nas fases boas e nas difíceis.',
      practice: 'Conversem: "em que tipo de comunidade queremos criar raízes como casal?"' },
    tradicao: { topic: 'Tradições diferentes', ref: 'Efésios 4:2-3', verse: 'Sejam humildes, mansos e pacientes, suportando uns aos outros em amor, esforçando-se para manter a unidade do Espírito pelo vínculo da paz.',
      reflection: 'Casais de tradições diferentes podem viver a fé com unidade, desde que conversem com respeito sobre o que é essencial para cada um.',
      practice: 'Cada um conta o que mais valoriza na própria tradição e o que admira na do outro.' },
    perdao: { topic: 'Perdão', ref: 'Colossenses 3:13', verse: 'Suportem-se uns aos outros e perdoem as queixas que tiverem uns contra os outros. Assim como o Senhor os perdoou, perdoem também.',
      reflection: 'Perdoar não é fingir que não doeu; é decidir não cobrar a dívida de novo.',
      practice: 'Perguntem: "existe alguma mágoa antiga que ainda pesa entre nós?" e conversem com calma.' },
    graca: { topic: 'Pedir perdão', ref: 'Tiago 5:16', verse: 'Confessem os seus pecados uns aos outros e orem uns pelos outros, para serem curados.',
      reflection: 'Pedir perdão com sinceridade abre espaço para a graça agir na relação.',
      practice: 'Treinem uma frase simples para os dias difíceis: "eu errei, me perdoa?"' },
    amor: { topic: 'O amor que é paciente', ref: '1 Coríntios 13:4-7', verse: 'O amor é paciente, o amor é bondoso. Não guarda rancor. Tudo sofre, tudo crê, tudo espera, tudo suporta.',
      reflection: 'Esse amor é uma escolha diária, mais do que um sentimento.',
      practice: 'Leiam o trecho juntos e cada um escolhe uma característica para praticar esta semana.' },
    servir: { topic: 'Servir um ao outro', ref: 'Gálatas 5:13', verse: 'Sirvam uns aos outros pelo amor.',
      reflection: 'Nos pequenos serviços do dia a dia o amor fica visível.',
      practice: 'Perguntem: "o que eu posso fazer esta semana para deixar o seu dia mais leve?"' },
    entrega: { topic: 'Entrega mútua', ref: 'Efésios 5:21-33', verse: 'Sujeitem-se uns aos outros, por respeito a Cristo. Amem como Cristo amou a igreja e se entregou por ela.',
      reflection: 'O texto convida os dois a se doarem. Tradições cristãs entendem os papéis do casal de formas diferentes; o importante é vocês conversarem sobre como entendem isso.',
      practice: 'Conversem: "como imaginamos as decisões e as responsabilidades no nosso casamento?"' },
    pureza: { topic: 'Pureza e limites', ref: '1 Coríntios 6:19-20', verse: 'O corpo de vocês é templo do Espírito Santo. Portanto, glorifiquem a Deus no seu corpo.',
      reflection: 'Limites combinados com carinho protegem a relação e a consciência dos dois.',
      practice: 'Combinem com clareza os limites que querem viver e quem pode ajudar vocês a mantê-los.' },
    dizimo: { topic: 'Dízimo e generosidade', ref: '2 Coríntios 9:7', verse: 'Cada um dê conforme decidiu no coração, não com tristeza nem por obrigação, porque Deus ama quem dá com alegria.',
      reflection: 'A forma de lidar com a generosidade mostra onde está o coração do casal.',
      practice: 'Decidam juntos como querem ofertar e ajudar outras pessoas com o dinheiro de vocês.' },
    filhosfe: { topic: 'Criar os filhos na fé', ref: 'Provérbios 22:6', verse: 'Ensine a criança no caminho em que deve andar, e mesmo quando envelhecer não se desviará dele.',
      reflection: 'A fé dos filhos começa no exemplo dos pais, mais do que nas palavras.',
      practice: 'Perguntem: "que práticas de fé da nossa infância queremos repetir e quais queremos fazer diferente?"' },
    conselho: { topic: 'Conselho e mentoria', ref: 'Provérbios 15:22', verse: 'Os planos fracassam por falta de conselho, mas com muitos conselheiros dão certo.',
      reflection: 'Buscar ajuda não é sinal de fracasso; é sabedoria.',
      practice: 'Pensem em um casal mais experiente que vocês admiram e convidem para um café.' }
  };

  /* ---------- contas ---------- */
  const N = Q.length;

  function itemValue(q, v) { return q.r ? 6 - v : v; }
  function mean(list) { return list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0; }
  function to100(m) { return Math.round(((m - 1) / 4) * 100); }

  function groupMean(ans, section, key) {
    const vals = [];
    Q.forEach((q, i) => { if (q.s === section && q.k === key) vals.push(itemValue(q, ans[i])); });
    return mean(vals);
  }

  function attachStyle(anx, avo) {
    const hiX = anx >= 3.25;
    const hiV = avo >= 3.25;
    if (hiX && hiV) return 'misto';
    if (hiX) return 'ansioso';
    if (hiV) return 'evitativo';
    return 'seguro';
  }
  const ATTACH_ORDER = ['seguro', 'ansioso', 'evitativo', 'misto'];
  function pairKey(x, y) {
    return [x, y].sort((m, n) => ATTACH_ORDER.indexOf(m) - ATTACH_ORDER.indexOf(n)).join('+');
  }

  function loveCounts(ans) {
    const c = { P: 0, T: 0, R: 0, S: 0, F: 0 };
    Q.forEach((q, i) => { if (q.type === 'choice') c[ans[i] === 1 ? q.ka : q.kb] += 1; });
    return c;
  }
  function topLoves(c) {
    const max = Math.max(...LOVE_ORDER.map((k) => c[k]));
    return LOVE_ORDER.filter((k) => c[k] === max);
  }

  function pairItems(section, a, b) {
    const out = [];
    Q.forEach((q, i) => {
      if (q.s === section) out.push({ k: q.k, t: q.t, a: a[i], b: b[i], dist: Math.abs(a[i] - b[i]) });
    });
    return out;
  }

  function closeness(items) { return Math.round(100 - mean(items.map((x) => x.dist)) * 25); }

  function traitBand(a, b) {
    if (Math.abs(a - b) >= 35) return 'diff';
    if (a >= 60 && b >= 60) return 'high';
    if (a <= 40 && b <= 40) return 'low';
    return 'mid';
  }

  function computeResult(a, b) {
    const big5 = TRAIT_ORDER.map((k) => {
      const va = to100(groupMean(a, 'big5', k));
      const vb = to100(groupMean(b, 'big5', k));
      return { k, a: va, b: vb, band: traitBand(va, vb) };
    });
    const traitGap = mean(big5.map((t) => Math.abs(t.a - t.b) * (t.k === 'E' || t.k === 'O' ? 0.5 : 1)));
    const big5Score = Math.round(100 - traitGap);

    const ax = { anx: groupMean(a, 'apego', 'X'), avo: groupMean(a, 'apego', 'V') };
    const bx = { anx: groupMean(b, 'apego', 'X'), avo: groupMean(b, 'apego', 'V') };
    ax.style = attachStyle(ax.anx, ax.avo);
    bx.style = attachStyle(bx.anx, bx.avo);
    const pk = pairKey(ax.style, bx.style);
    const attachScore = pk === 'seguro+seguro' ? 90
      : pk.startsWith('seguro') ? 75
      : pk === 'ansioso+evitativo' ? 55 : 62;

    const comm = COMM_ORDER.map((k) => ({ k, a: to100(groupMean(a, 'comun', k)), b: to100(groupMean(b, 'comun', k)) }));
    const commScore = Math.round(mean(comm.map((c) => (c.a + c.b) / 2)));

    const la = loveCounts(a);
    const lb = loveCounts(b);
    const love = { a: la, b: lb, topA: topLoves(la), topB: topLoves(lb) };

    const values = pairItems('valores', a, b);
    const faith = pairItems('fe', a, b);
    const valuesScore = closeness(values);
    const faithScore = closeness(faith);

    const overall = Math.round(mean([big5Score, attachScore, commScore, valuesScore, faithScore]));

    return {
      big5, big5Score,
      attach: { a: ax, b: bx, pair: pk, text: ATTACH_PAIRS[pk] }, attachScore,
      comm, commScore,
      love,
      values, valuesScore,
      faith, faithScore,
      overall,
      strengths: findStrengths({ big5, ax, bx, comm, love, values, faith }),
      talks: findTalks({ big5, pk, comm, values, faith })
    };
  }

  function overallLabel(score) {
    if (score >= 80) return 'Muita sintonia';
    if (score >= 65) return 'Boa base, com temas para conversar';
    if (score >= 50) return 'Diferenças importantes para conversar com calma';
    return 'Um ótimo momento para conversar com profundidade';
  }

  function findStrengths(d) {
    const out = [];
    if (d.ax.style === 'seguro' && d.bx.style === 'seguro') out.push({ w: 9, title: 'Segurança um no outro', text: 'Os dois se sentem seguros na relação, o que facilita conversar e se reaproximar.' });
    d.comm.filter((c) => c.a >= 75 && c.b >= 75).forEach((c) => out.push({ w: 8, title: COMM[c.k].name, text: 'Os dois vão bem aqui. É uma força para proteger.' }));
    d.faith.filter((f) => f.dist === 0 && f.a >= 4 && f.k !== 'tradicao').forEach((f) => out.push({ w: 7, title: FAITH[f.k].topic, text: 'Vocês valorizam isso da mesma forma.' }));
    d.values.filter((v) => v.dist === 0).forEach((v) => out.push({ w: 6, title: VALUES[v.k].topic, text: 'Vocês responderam exatamente igual.' }));
    d.big5.filter((t) => t.band === 'high' && (t.k === 'A' || t.k === 'S')).forEach((t) => out.push({ w: 6, title: TRAITS[t.k].name, text: TRAITS[t.k].high }));
    if (d.love.topA.some((k) => d.love.topB.includes(k))) out.push({ w: 5, title: 'Mesma linguagem do amor', text: 'Vocês se sentem amados de um jeito parecido, então o carinho que um dá tende a chegar no outro.' });
    if (!out.length) out.push({ w: 1, title: 'Disposição para se conhecer', text: 'Vocês responderam um teste de 20 minutos para se entender melhor. Isso já diz muito sobre o cuidado de vocês.' });
    return out.sort((x, y) => y.w - x.w).slice(0, 5);
  }

  function findTalks(d) {
    const out = [];
    d.values.filter((v) => v.dist >= 2).forEach((v) => out.push({ w: v.dist * 10 + 2, section: 'Valores e planos', title: VALUES[v.k].topic, ask: VALUES[v.k].ask, k: v.k, a: v.a, b: v.b }));
    d.faith.filter((f) => f.dist >= 2).forEach((f) => out.push({ w: f.dist * 10 + 1, section: 'Fé', title: FAITH[f.k].topic, ask: [FAITH[f.k].practice], k: f.k, a: f.a, b: f.b }));
    d.comm.filter((c) => Math.min(c.a, c.b) <= 50).forEach((c) => out.push({ w: 25 + (50 - Math.min(c.a, c.b)) / 5, section: 'Comunicação', title: COMM[c.k].name, ask: [COMM[c.k].tip] }));
    if (d.pk === 'ansioso+evitativo') out.push({ w: 30, section: 'Vínculo', title: 'O ciclo de buscar e se afastar', ask: ['Quando eu me afasto ou busco demais, o que estou sentindo por dentro?', 'Que frase podemos combinar para pedir proximidade ou espaço sem brigar?'] });
    d.big5.filter((t) => t.band === 'diff').forEach((t) => out.push({ w: 18, section: 'Personalidade', title: TRAITS[t.k].name, ask: [TRAITS[t.k].tip] }));
    return out.sort((x, y) => y.w - x.w).slice(0, 5);
  }

  /* ---------- link (respostas codificadas no #hash) ---------- */
  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach((x) => { bin += String.fromCharCode(x); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(s) {
    const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '==='.slice((b64.length + 3) % 4));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function cleanName(n) { return String(n || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 30); }

  function validAnswers(ans) {
    if (!Array.isArray(ans) || ans.length !== N) return false;
    return ans.every((v, i) => (Q[i].type === 'choice' ? v === 1 || v === 2 : Number.isInteger(v) && v >= 1 && v <= 5));
  }

  function encode(data) {
    const arr = [VERSION, cleanName(data.a), cleanName(data.b), data.ra.join('')];
    if (data.rb) arr.push(data.rb.join(''));
    return b64urlEncode(JSON.stringify(arr));
  }

  function decode(payload) {
    try {
      const arr = JSON.parse(b64urlDecode(String(payload)));
      if (!Array.isArray(arr) || arr[0] !== VERSION) return null;
      const toAns = (s) => (typeof s === 'string' ? s.split('').map(Number) : null);
      const out = { a: cleanName(arr[1]), b: cleanName(arr[2]), ra: toAns(arr[3]) };
      if (!out.a || !out.b || !validAnswers(out.ra)) return null;
      if (arr.length > 4) {
        out.rb = toAns(arr[4]);
        if (!validAnswers(out.rb)) return null;
      }
      return out;
    } catch (e) {
      return null;
    }
  }

  return {
    VERSION, SECTIONS, LIKERT, Q, N, TRAITS, TRAIT_ORDER, ATTACH, COMM, COMM_ORDER, LOVE, LOVE_ORDER, VALUES, FAITH,
    computeResult, overallLabel, encode, decode, cleanName, validAnswers
  };
});
