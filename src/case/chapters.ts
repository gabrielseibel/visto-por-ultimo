import type { GameState } from '../engine/types';
import { has, solved } from './npc';
import { KEY_EVIDENCE } from './evidence';

export interface Objective {
  id: string;
  text: string;
  done: (s: GameState) => boolean;
  hints: [string, string, string];
}

export interface Chapter {
  n: number;
  title: string;
  question: string;
  intro: string[];
  closing: string[];
  theory?: { q: string; options: string[]; correct: string };
  objectives: Objective[];
  gate: (s: GameState) => boolean;
}

const keysSaved = (s: GameState) => s.pendrive.filter((e) => KEY_EVIDENCE.includes(e)).length;

export const CHAPTERS: Chapter[] = [
  {
    n: 0,
    title: 'Prólogo · O brique',
    question: 'De quem é este celular?',
    intro: [
      'Domingo, 22 de março. Brique da praça de Rio Claro do Oeste.',
      'Um homem de boné, com pressa, vende um celular por R$ 250. "Era do meu sobrinho. Tá com senha, mas é só resetar." Ele some numa picape branca antes de vocês contarem o troco.',
      'Em casa, vocês colocam o aparelho para carregar. A tela acende. E as notificações começam a chegar.',
    ],
    closing: [
      'O celular desbloqueia.',
      'Dezenas de mensagens que ninguém leu. Ligações perdidas da mãe. E uma conversa que termina numa sexta-feira à noite, às 23:14.',
      'A dona deste celular é Helena Kessler. Ela está desaparecida há nove dias.',
    ],
    objectives: [
      {
        id: 'o0_pin',
        text: 'Desbloquear o celular',
        done: (s) => s.phone.unlocked,
        hints: [
          'Leiam as notificações na tela de bloqueio: alguém deixou um recado sobre a senha.',
          'A Central pode pesquisar a avó da Lena no Buscador. O sobrenome está no cartaz.',
          'Busquem "Irma Kessler": ela nasceu em 14 de março. O PIN é 1403.',
        ],
      },
    ],
    gate: (s) => s.phone.unlocked,
  },
  {
    n: 1,
    title: 'Capítulo 1 · Visto por último às 23:14',
    question: 'Ela fugiu com o Diego?',
    intro: [
      'A mãe acha que foi o ex-namorado. A Júlia disse à polícia que a Lena foi embora com ele. O delegado encerrou o assunto.',
      'Mas uma mensagem foi apagada às 23:05. E o Diego jura que tem como provar onde estava.',
    ],
    closing: [
      'O Diego estava a 40 km dali. E a história de que a Lena fugiu com ele foi inventada pela própria Lena.',
      'Ela pediu à melhor amiga que mentisse. Ela queria que alguém procurasse no lugar errado.',
      '"Não confia em ninguém da prefeitura."',
    ],
    theory: { q: 'Por que a Lena sumiu?', options: ['Fugiu com o Diego', 'Foi levada à força', 'Fugiu de alguém', 'Sofreu um acidente'], correct: 'Fugiu de alguém' },
    objectives: [
      {
        id: 'o1_diego',
        text: 'Descobrir onde o Diego estava na sexta',
        done: (s) => solved(s, 'ded_diego_alibi'),
        hints: [
          'O Diego diz que tem prova de onde estava. Onde as pessoas mostram onde estão?',
          'Central: pesquisem o nome completo do Diego no Buscador. Celular: vejam a hora da última mensagem da Lena para a Júlia.',
          'Fixem "Stories do Diego na sexta" e "Última mensagem: 23:14" e liguem os dois no mural.',
        ],
      },
      {
        id: 'o1_apagada',
        text: 'Recuperar o que a Lena apagou',
        done: (s) => solved(s, 'ded_despiste'),
        hints: [
          'Na conversa com a Júlia, uma mensagem foi apagada. Apagado nem sempre é perdido.',
          'Celular: o código de backup está em Configurações. Analista: o leitor de backup fica no Laboratório e pede o código e o horário.',
          'Código K7Q-29X, horário 23:05. Depois liguem o áudio recuperado com o áudio da mãe acusando o Diego.',
        ],
      },
    ],
    gate: (s) => solved(s, 'ded_diego_alibi') && solved(s, 'ded_despiste'),
  },
  {
    n: 2,
    title: 'Capítulo 2 · Ela não foi de carro',
    question: 'O que aconteceu depois da festa?',
    intro: [
      'A Lena estava com medo de alguém da prefeitura. Às 22:40 ela tirou uma última foto, tremida, atrás do palco.',
      'Depois disso, o celular continuou contando passos. Muitos passos.',
    ],
    closing: [
      'A Lena saiu a pé pela trilha do rio, sozinha, até a Ponte Velha. Ninguém a levou.',
      'E o homem de boné que vendeu o celular para vocês tem nome: Sandro Mattei, motorista do Instituto Renascer.',
      'No canto da tela, um aviso discreto: "214 itens aguardando sincronização com a Nuvem."',
    ],
    theory: {
      q: 'Quem vendeu o celular para vocês?',
      options: ['Um ladrão qualquer', 'Alguém da família', 'Alguém envolvido no sumiço', 'O ex-namorado'],
      correct: 'Alguém envolvido no sumiço',
    },
    objectives: [
      {
        id: 'o2_pe',
        text: 'Descobrir como ela saiu da festa',
        done: (s) => solved(s, 'ded_a_pe'),
        hints: [
          'O celular sabe quanto a Lena andou naquela noite.',
          'Celular: apps Saúde e Mapas. Central: no Mapa, meçam a distância da Praça até a Ponte Velha.',
          'Liguem "11.200 passos", "Trilha do rio: 8,1 km" e "Último sinal: Ponte Velha".',
        ],
      },
      {
        id: 'o2_placa',
        text: 'Identificar a picape da foto',
        done: (s) => solved(s, 'ded_picape'),
        hints: [
          'A última foto da Câmera está tremida, mas o Laboratório pode tratá-la.',
          'Analista: ajustem nitidez, contraste e exposição até a placa aparecer. Central: a Consulta de placa aceita "?" no lugar dos números que faltam.',
          'Pesquisem QJT-?8?1. Depois liguem a placa parcial, a picape do Sandro e o vendedor do brique.',
        ],
      },
      {
        id: 'o2_renascer',
        text: 'Descobrir para quem o vendedor trabalha',
        done: (s) => solved(s, 'ded_sandro_renascer'),
        hints: [
          'Quem é Sandro Mattei? Onde ele trabalha?',
          'Central: pesquisem o nome dele no Buscador.',
          'A página do Instituto Renascer mostra a equipe. Liguem "Picape QJT-5841" com "Sandro trabalha no Renascer".',
        ],
      },
    ],
    gate: (s) => solved(s, 'ded_a_pe') && solved(s, 'ded_picape') && solved(s, 'ded_sandro_renascer'),
  },
  {
    n: 3,
    title: 'Capítulo 3 · A matéria',
    question: 'Por que alguém quer este celular de volta?',
    intro: [
      'A Lena estudava Jornalismo e guardava um segredo para o TCC. Alguém passava documentos para ela.',
      'Parte do que ela guardou só existe na Nuvem. Ligar o Wi-Fi traz tudo de volta, mas também avisa a quem estiver olhando.',
    ],
    closing: [
      'O Instituto Renascer recebeu doações para 48 casas e pagou R$ 4,3 milhões a uma construtora que não ergueu nenhuma.',
      'Era essa a matéria da Lena. E o homem por trás dela, Rogério Vanz, está dentro da conta dela desde fevereiro.',
      'Configurações > Nuvem: "Acesso remoto agora · Prefeitura de Rio Claro do Oeste". Alguém está olhando para este celular neste exato momento.',
    ],
    theory: {
      q: 'Quem está por trás de tudo?',
      options: ['Diego Bortolini', 'Júlia Prates', 'Rogério Vanz', 'Sandro Mattei', 'Ninguém: ela fugiu sozinha'],
      correct: 'Rogério Vanz',
    },
    objectives: [
      {
        id: 'o3_conta',
        text: 'Descobrir como invadiram a conta da Lena',
        done: (s) => solved(s, 'ded_conta'),
        hints: [
          'Como alguém entrou na conta da Lena? Procurem e-mails antigos.',
          'E-mails com mais de 30 dias só aparecem com o Wi-Fi ligado (cuidado com o rastro). Central: Registros tem Consulta de domínio.',
          'Liguem "E-mail falso da Nuvem" com "Dono do domínio: R. Vanz".',
        ],
      },
      {
        id: 'o3_desvio',
        text: 'Reconstituir a matéria da Lena',
        done: (s) => solved(s, 'ded_desvio'),
        hints: [
          'A Lena guardava documentos em lugares que não parecem cofres.',
          'A nota "senhas" fala do cofre da Calculadora+. A data da enchente está na enciclopédia da cidade. O arquivo protegido do e-mail vai para o Laboratório.',
          'Cofre: 0171 e "=". Senha do arquivo: tigre. Liguem o contrato (ou a promessa das casas), as planilhas e o Loteamento Esperança vazio.',
        ],
      },
    ],
    gate: (s) => solved(s, 'ded_desvio') && solved(s, 'ded_conta'),
  },
  {
    n: 4,
    title: 'Capítulo 4 · Duas Lenas',
    question: 'Quem está falando com vocês?',
    intro: [
      'O celular voltou para a rede e alguém percebeu.',
      'Duas pessoas vão escrever dizendo que são a Lena. Uma delas está mentindo, e tem acesso a tudo o que está na Nuvem.',
    ],
    closing: [
      'A Lena está viva. Ou, pelo menos, vocês decidiram em quem acreditar.',
      'E o delegado que mandou vocês entregarem o celular é cunhado do homem que a Lena estava investigando.',
      'Ela não pode voltar enquanto eles tiverem tudo. E eles não vão esperar.',
    ],
    theory: { q: 'A Lena está viva?', options: ['Sim', 'Não', 'Não dá para saber'], correct: 'Sim' },
    objectives: [
      {
        id: 'o4_lenas',
        text: 'Descobrir qual é a Lena verdadeira',
        done: (s) => has(s, 'lena_decidida'),
        hints: [
          'Liguem o Wi-Fi do celular: mensagens novas chegaram no Zapp.',
          'Perguntem coisas que nunca foram para a Nuvem: o que foi apagado, o que só existe no aparelho. A decisão fica na aba Conversas da mesa.',
          'A Lena verdadeira sabe do áudio apagado das 23:05 e do cofre. É o final 1187.',
        ],
      },
      {
        id: 'o4_delegado',
        text: 'Entender a pressa do delegado',
        done: (s) => solved(s, 'ded_delegado'),
        hints: [
          'Por que o delegado encerrou o caso tão rápido?',
          'Contato: perguntem ao Caio. Central: pesquisem o nome completo do delegado no Buscador.',
          'Liguem "Delegado é cunhado do Vanz" com "Caso tratado como fuga".',
        ],
      },
    ],
    gate: (s) => has(s, 'lena_decidida') && solved(s, 'ded_delegado'),
  },
  {
    n: 5,
    title: 'Capítulo 5 · Antes do sol',
    question: 'Onde ela está e a quem entregar as provas?',
    intro: [
      'Madrugada de segunda-feira. A Nuvem agendou a limpeza remota deste celular.',
      'Quando o contador zerar, tudo o que está no aparelho some. Vocês têm um pendrive com espaço para 5 provas.',
      'A Lena deixou pistas de onde iria se escondesse. Encontrem-na antes deles.',
    ],
    closing: [],
    theory: { q: 'Onde a Lena está?', options: ['No sítio da avó', 'Em Chapecó', 'Na casa da Júlia', 'Fora do estado'], correct: 'No sítio da avó' },
    objectives: [
      {
        id: 'o5_local',
        text: 'Descobrir onde a Lena está',
        done: (s) => solved(s, 'ded_local'),
        hints: [
          'A Lena deixou pistas de onde se esconderia em lugares que só ela usava: música, teclado, fotos antigas.',
          'A playlist "pra quando eu sumir" tem outra ordem no backup. O teclado aprende palavras. A foto original do sítio, na Nuvem, tem coordenadas para o Mapa.',
          'Liguem duas destas: "A playlist diz LINHA TIGRE", "O teclado lembra", "Coordenadas do sítio", "O vizinho Alcides".',
        ],
      },
      {
        id: 'o5_pendrive',
        text: 'Salvar pelo menos 3 provas-chave no pendrive',
        done: (s) => keysSaved(s) >= 3,
        hints: [
          'Antes da limpeza remota, salvem as provas mais fortes no pendrive (botão no cartão do mural).',
          'Documentos assinados, fotos e registros valem mais que suspeitas.',
          'Provas-chave: foto nítida do envelope, planilhas, contrato, dono do domínio e áudio recuperado.',
        ],
      },
      {
        id: 'o5_dossie',
        text: 'Votar juntos e enviar o dossiê',
        done: (s) => !!s.ending,
        hints: [
          'Abram a aba Dossiê: todos precisam votar igual em cada pergunta.',
          'Pensem em quem é confiável. Quem encerrou o caso? Quem quer as provas?',
          'Lena: sítio da avó, na Linha Tigre. Quem busca: Júlia ou Dona Marli. Dossiê: Promotoria ou Marta, com 3 provas-chave.',
        ],
      },
    ],
    gate: (s) => !!s.ending,
  },
];

export const ROLE_INFO = {
  celular: { name: 'Celular', icon: '📱', desc: 'Segura o celular da Lena. Só você vê o aparelho: leia e descreva em voz alta.' },
  central: { name: 'Central', icon: '🗺️', desc: 'Buscador, mapa e registros públicos. É o anfitrião da sala e guarda o jogo.' },
  analista: { name: 'Analista', icon: '🔬', desc: 'Laboratório: trata fotos e áudios, lê backups e abre arquivos protegidos.' },
  contato: { name: 'Contato', icon: '💬', desc: 'Conversa com a mãe, a Júlia, o Diego e outros. Decide em quem confiar.' },
} as const;

export const FINAL_QUESTIONS = [
  {
    id: 'culpado',
    q: 'Quem está por trás do sumiço da Lena?',
    options: [
      { v: 'rogerio', t: 'Rogério Vanz' },
      { v: 'sandro', t: 'Sandro Mattei' },
      { v: 'diego', t: 'Diego Bortolini' },
      { v: 'brandt', t: 'Delegado Otávio Brandt' },
    ],
  },
  {
    id: 'local',
    q: 'Onde a Lena está?',
    options: [
      { v: 'sitio', t: 'No sítio da avó, na Linha Tigre' },
      { v: 'chapeco', t: 'Em Chapecó, na casa de uma amiga' },
      { v: 'faxinal', t: 'Com o Diego, em Vila Faxinal' },
      { v: 'ponte', t: 'Escondida perto da Ponte Velha' },
    ],
  },
  {
    id: 'busca',
    q: 'Quem vai buscá-la?',
    options: [
      { v: 'julia', t: 'Júlia' },
      { v: 'mae', t: 'Dona Marli' },
      { v: 'brandt', t: 'Delegado Brandt' },
    ],
  },
  {
    id: 'dossie',
    q: 'Para quem vai o dossiê?',
    options: [
      { v: 'promotoria', t: 'Promotoria de Justiça' },
      { v: 'marta', t: 'Marta Cerutti (Oeste Agora)' },
      { v: 'brandt', t: 'Delegado Brandt' },
      { v: 'redes', t: 'Postar tudo nas redes' },
    ],
  },
  {
    id: 'fonte',
    q: 'Incluir o nome da fonte (Patrícia) no dossiê?',
    only: 'ded_fonte',
    options: [
      { v: 'nao', t: 'Não, proteger a fonte' },
      { v: 'sim', t: 'Sim, com nome e tudo' },
    ],
  },
] as const;
