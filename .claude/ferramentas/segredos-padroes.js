// Padrões de chaves secretas que nunca podem ir para o repositório.
// A chave pública do Supabase (anon) é permitida: só a "service_role" é bloqueada.
// Ideia adaptada do ECC (github.com/affaan-m/ECC, licença MIT): procurar segredos
// antes de salvar e avisar só o arquivo e a linha, nunca o valor.

const PADROES = [
  { nome: 'Chave secreta do Stripe', re: /\b(?:sk|rk)_(?:live|test)_[0-9A-Za-z]{10,}/ },
  { nome: 'Chave secreta do Supabase', re: /\bsb_secret_[0-9A-Za-z_-]{10,}/ },
  { nome: 'Token do GitHub', re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{40,}/ },
  { nome: 'Chave da API da Anthropic', re: /\bsk-ant-[A-Za-z0-9_-]{20,}/ },
  { nome: 'Chave da API da OpenAI', re: /\bsk-(?!ant-)(?:proj-)?[A-Za-z0-9_-]{32,}/ },
  { nome: 'Chave da AWS', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { nome: 'Chave privada', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/ },
  { nome: 'Token de acesso do Mercado Pago', re: /\b(?:APP_USR|TEST)-\d{10,}-\d{6}-[0-9a-f]{32}-\d{6,}\b/ },
  { nome: 'Token do Slack', re: /\bxox[baprs]-[0-9A-Za-z-]{10,}/ },
];

const JWT = /eyJ[A-Za-z0-9_-]{10,}\.(eyJ[A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}/g;

function jwtServiceRole(linha) {
  for (const m of linha.matchAll(JWT)) {
    try {
      const dados = JSON.parse(Buffer.from(m[1], 'base64url').toString('utf8'));
      if (dados && dados.role === 'service_role') return true;
    } catch (_) { /* não é um JWT válido: ignorar */ }
  }
  return false;
}

// Devolve o nome do tipo de segredo encontrado na linha, ou null.
function segredoNaLinha(linha) {
  for (const p of PADROES) if (p.re.test(linha)) return p.nome;
  if (jwtServiceRole(linha)) return 'Chave "service_role" do Supabase';
  return null;
}

module.exports = { segredoNaLinha };
