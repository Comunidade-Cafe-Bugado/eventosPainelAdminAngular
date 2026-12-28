const TYPES = [
  'feat', // nova funcionalidade
  'fix', // correção de bug
  'docs', // documentação
  'style', // formatação, sem mudar comportamento
  'refactor', // reorganização, sem mudar comportamento
  'perf', // desempenho
  'test', // testes
  'build', // build e empacotamento
  'ci', // integração e entrega contínuas
  'chore', // manutenção
  'revert', // reversão de commit
]

// Não dá para detectar o idioma com certeza. Isto pega os começos em inglês mais
// comuns; ficam de fora palavras que também existem em português, como "remove".
const ENGLISH_START =
  /^(add(s|ed|ing)?|updat(es?|ed|ing)|fix(es|ed|ing)?|creat(es?|ed|ing)|chang(es?|ed|ing)|implement(s|ed|ing)?|improv(es?|ed|ing)|delet(es?|ed|ing)|removed|removing|renam(es?|ed|ing)|refactor(s|ed|ing)?|bump(s|ed)?|initial commit)\b/i

export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'subject-portugues': ({ subject }) => [
          !ENGLISH_START.test(subject ?? ''),
          'escreva a descrição em português. Exemplo: "feat(eventos): adiciona filtro por estado"',
        ],
        'sem-coautor': ({ raw }) => [
          !/^\s*co-authored-by\s*:/im.test(raw ?? ''),
          'não use Co-Authored-By nos commits deste projeto',
        ],
      },
    },
  ],
  rules: {
    'type-enum': [2, 'always', TYPES],
    'subject-max-length': [2, 'always', 72],
    'subject-portugues': [2, 'always'],
    'sem-coautor': [2, 'always'],
  },
  helpUrl: 'README.md',
}
