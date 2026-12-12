import type { GameState } from '../engine/types';

export const has = (s: GameState, f: string) => !!s.flags[f];
export const pinned = (s: GameState, ev: string) => s.mural.some((c) => c.id === ev);
export const solved = (s: GameState, d: string) => s.deductions.includes(d);
export const askedQ = (s: GameState, q: string) => s.asked.includes(q);

export interface Question {
  id: string;
  text: string;
  req?: (s: GameState) => boolean;
  answer: string[];
  gives?: string; // evidência que pode ser fixada
  flags?: string[];
}

export interface Npc {
  id: string;
  name: string;
  avatar?: string;
  initials?: string;
  color?: string;
  via: string; // como vocês falam com essa pessoa
  unlock: (s: GameState) => boolean;
  questions: Question[];
}

export const NPCS: Npc[] = [
  {
    id: 'julia',
    name: 'Júlia Prates',
    avatar: 'julia_retrato',
    via: 'Zapp, do celular de vocês · (49) 9 9921-3345',
    unlock: (s) => s.chapter >= 1,
    questions: [
      {
        id: 'j1',
        text: 'Oi, Júlia. Compramos o celular da Lena num brique hoje.',
        answer: ['COMO ASSIM??', 'quem vendeu???', 'vocês tão com ele agora? não apaguem nada pelo amor de deus'],
      },
      {
        id: 'j2',
        text: 'Quem vendeu foi um homem de boné, numa picape branca.',
        req: (s) => askedQ(s, 'j1'),
        answer: [
          'picape branca...',
          'tinha uma picape branca parada atrás do palco na festa',
          'a lena ficou olhando pra ela um tempão e depois me disse que precisava ir embora',
        ],
        gives: 'ev_picape_festa',
      },
      {
        id: 'j3',
        text: 'Ela te disse do que tinha medo?',
        req: (s) => askedQ(s, 'j1'),
        answer: ['não. só falou "gente da prefeitura"', 'ela tava fazendo um trabalho secreto da faculdade. nem pra mim ela contava'],
      },
      {
        id: 'j4',
        text: 'Ouvimos o áudio que ela te mandou às 23:05.',
        req: (s) => has(s, 'audio_recuperado'),
        answer: [
          '…',
          'ela me pediu pra mentir',
          'eu disse pra polícia que ela tinha ido embora com o Diego. o delegado nem anotou direito, só disse "então tá explicado"',
          'me arrependo todo dia',
        ],
        gives: 'ev_julia_mentiu',
      },
      {
        id: 'j5',
        text: 'Vocês saíram juntas da festa?',
        req: (s) => s.chapter >= 2 && askedQ(s, 'j1'),
        answer: ['não. ela saiu andando pro lado do rio, sozinha, a pé', 'eu fiquei esperando ela voltar até 1h da manhã'],
      },
      {
        id: 'j6',
        text: 'A Lena está viva. Falamos com ela.',
        req: (s) => has(s, 'lena_real'),
        answer: ['😭😭😭', 'graças a deus', 'onde ela tá? eu vou buscar ela agora mesmo, não importa onde. tenho carro.'],
        flags: ['julia_pronta'],
      },
    ],
  },
  {
    id: 'mae',
    name: 'Dona Marli (mãe)',
    avatar: 'mae_lena',
    via: 'Zapp, do celular de vocês · (49) 9 9905-2210',
    unlock: (s) => s.chapter >= 1,
    questions: [
      {
        id: 'm1',
        text: 'Dona Marli, nós encontramos o celular da Lena.',
        answer: ['Quem são vocês?', 'Pelo amor de Deus, onde vocês acharam?', 'A polícia não faz nada. O delegado diz que ela fugiu.'],
        flags: ['mae_contatada'],
      },
      {
        id: 'm2',
        text: 'A Lena tinha medo de alguém?',
        req: (s) => askedQ(s, 'm1'),
        answer: ['Ela andava estranha desde fevereiro. Trancava o quarto pra falar no telefone.', 'Eu achei que era o Diego. Ele é ciumento.'],
      },
      {
        id: 'm3',
        text: 'Por que a senhora acha que foi o Diego?',
        req: (s) => askedQ(s, 'm1'),
        answer: ['Porque a Júlia disse que ela foi com ele.', '…mas o Diego veio aqui chorando no domingo. Eu não sei mais o que pensar.'],
      },
      {
        id: 'm4',
        text: 'A Lena tinha algum lugar onde se sentia segura?',
        req: (s) => s.chapter >= 5 && askedQ(s, 'm1'),
        answer: [
          'O sítio da minha mãe, na Linha Tigre.',
          'Tá fechado desde que a mãe morreu, em 2019. O seu Alcides, o vizinho, cuida das vacas do lado.',
          'Ela ia lá todo setembro ver o ipê florir. A polícia nem pensou em ir lá.',
        ],
        gives: 'ev_mae_sitio',
      },
      {
        id: 'm5',
        text: 'A Lena está viva.',
        req: (s) => has(s, 'lena_real') && askedQ(s, 'm1'),
        answer: ['Meu Deus.', 'Meu Deus do céu.', 'Me digam onde ela está. Eu vou buscar minha filha, nem que seja a pé.'],
        flags: ['mae_pronta'],
      },
    ],
  },
  {
    id: 'diego',
    name: 'Diego Bortolini',
    avatar: 'diego_retrato',
    via: 'Zapp, do celular de vocês · (49) 9 8812-7764',
    unlock: (s) => s.chapter >= 1,
    questions: [
      { id: 'd1', text: 'Diego, achamos o celular da Lena.', answer: ['quem é?', 'vcs são da polícia?', 'eu não fiz nada com ela, juro'] },
      {
        id: 'd2',
        text: 'Onde tu tava na sexta à noite?',
        req: (s) => askedQ(s, 'd1'),
        answer: ['no posto do trevo em Vila Faxinal com os guri do caminhão', 'tá tudo nos meus stories, com horário. perfil aberto', 'a polícia nem olhou'],
      },
      {
        id: 'd3',
        text: 'Quem ligava pra Lena tarde da noite?',
        req: (s) => askedQ(s, 'd1'),
        answer: ['um número sem nome', 'ela chamava de "a fonte". eu achei que era outro cara e fiz papel de idiota', 'era coisa da faculdade, né?'],
        gives: 'ev_fonte_diego',
      },
      {
        id: 'd4',
        text: 'Tu conhece o Sandro Mattei?',
        req: (s) => s.chapter >= 2 && askedQ(s, 'd1'),
        answer: ['o Tatu? motorista do Renascer', 'levou a picape dele na oficina terça passada. pagou em dinheiro e tava nervoso', 'pediu pra eu não comentar com ninguém. agora comentei kkk'],
      },
    ],
  },
  {
    id: 'caio',
    name: 'Caio Kessler (irmão)',
    avatar: 'caio_retrato',
    via: 'Zapp, do celular de vocês · (49) 9 9177-0402',
    unlock: (s) => s.chapter >= 1,
    questions: [
      { id: 'c1', text: 'Caio, achamos o celular da tua irmã.', answer: ['sério??', 'vcs leram as coisas dela?', 'ela tava fazendo uma matéria. me fez jurar que não ia contar pra mãe'] },
      {
        id: 'c2',
        text: 'Que matéria?',
        req: (s) => askedQ(s, 'c1'),
        answer: ['sobre as casas da enchente', 'ela dizia que o dinheiro sumiu', 'falou que se publicasse ia dar "BO grande na prefeitura"'],
      },
      {
        id: 'c3',
        text: 'O que tu sabe do delegado Brandt?',
        req: (s) => s.chapter >= 3 && askedQ(s, 'c1'),
        answer: ['que ele não fez nada', 'e que ele é cunhado do Vanz. todo mundo aqui sabe', 'eles fazem churrasco juntos todo domingo'],
        gives: 'ev_cunhado',
      },
    ],
  },
  {
    id: 'marta',
    name: 'Marta Cerutti (Oeste Agora)',
    avatar: 'marta_retrato',
    via: 'E-mail e Zapp · marta@oesteagora.com.br',
    unlock: (s) => s.chapter >= 3,
    questions: [
      {
        id: 'mt1',
        text: 'Marta, somos amigos da Lena. Estamos com o celular dela.',
        answer: ['Como eu sei que vocês não são deles?', 'Me digam uma coisa que só quem viu o celular dela saberia.'],
      },
      {
        id: 'mt2',
        text: 'Ela te escreveu no dia 12, sobre as planilhas.',
        req: (s) => askedQ(s, 'mt1'),
        answer: [
          'Ok. Acredito em vocês.',
          'Eu publico se houver documento: contrato, pagamentos, alguma prova de quem recebeu.',
          'Não me mandem nada pela Nuvem. Entreguem em mãos, ou direto para a Promotoria.',
        ],
      },
      {
        id: 'mt3',
        text: 'O delegado quer o celular de volta.',
        req: (s) => s.chapter >= 4 && askedQ(s, 'mt1'),
        answer: ['Não entreguem.', 'O Brandt é cunhado do Vanz. A Promotoria é o caminho seguro. Eu vou junto, se precisar.'],
        gives: 'ev_cunhado',
      },
    ],
  },
  {
    id: 'patricia',
    name: '@olhos.do.rio (Patrícia)',
    initials: 'OR',
    color: '#2f6f73',
    via: 'Mensagem direta no Retrato, da conta de vocês',
    unlock: (s) => solved(s, 'ded_fonte'),
    questions: [
      {
        id: 'p1',
        text: 'Patrícia? Sabemos que você é @olhos.do.rio. Estamos com o celular da Lena.',
        answer: ['…', 'apaguem meu nome de tudo. por favor.', 'eu tenho filho pequeno.'],
      },
      {
        id: 'p2',
        text: 'Vamos te proteger. Você testemunharia?',
        req: (s) => askedQ(s, 'p1'),
        answer: ['só na Promotoria, com proteção. nunca nas redes.', 'se meu nome sair em post ou no jornal antes, eu nego tudo e vocês perdem a testemunha.'],
        flags: ['patricia_aceita'],
      },
      {
        id: 'p3',
        text: 'A Lena falou com você depois da festa?',
        req: (s) => askedQ(s, 'p1'),
        answer: ['um recado no sábado de manhã, de um número que eu não conhecia:', '"tô segura. onde a vó plantou." não entendi nada.'],
      },
    ],
  },
];

// Duas Lenas (capítulo 4): perguntas feitas do Zapp do celular, respondidas pelos dois números
export interface DLQuestion {
  id: string;
  text: string;
  req?: (s: GameState) => boolean;
  real: string[];
  fake: string[];
}
export const LENA_REAL = { id: 'lena_1187', name: '+55 49 9 9113-1187', short: 'final 1187' };
export const LENA_FAKE = { id: 'lena_5530', name: '+55 49 9 8420-5530', short: 'final 5530' };

export const DL_INTRO = {
  real: ['quem tá com esse celular?', 'se vocês forem eles, nem respondam.'],
  fake: ['Oi!!! Sou eu, a Lena 😭 perdi meu chip, tô no celular de uma amiga', 'quem achou meu celular? onde vocês tão? posso passar pegar hoje mesmo 🙏'],
};

export const DL_QUESTIONS: DLQuestion[] = [
  { id: 'dl_avo', text: 'Qual o nome da tua avó?', real: ['Irma. por que isso?'], fake: ['vó Irma 💛 por quê?'] },
  { id: 'dl_festa', text: 'Em que festa tu sumiu?', real: ['na festa do rio. vocês são da polícia?'], fake: ['Na Festa do Rio, sexta. Foi horrível 😭'] },
  {
    id: 'dl_audio',
    text: 'O que tu mandou pra Júlia às 23:05?',
    req: (s) => has(s, 'audio_recuperado'),
    real: ['um áudio. pedi pra ela dizer que eu tinha ido com o Diego.', 'apaguei na hora. como vocês sabem disso?'],
    fake: ['uma foto nossa da festa! por quê?'],
  },
  {
    id: 'dl_cofre',
    text: 'Qual a senha do cofre da tua calculadora?',
    req: (s) => has(s, 'cofre_aberto'),
    real: ['o dia da enchente de trás pra frente.', 'vocês abriram? então viram o contrato.'],
    fake: ['cofre? não uso isso kkk', 'me diz o que tem no meu celular que eu digo se é meu'],
  },
  {
    id: 'dl_foto',
    text: 'O que tu fotografou atrás do palco?',
    req: (s) => has(s, 'placa_ok') || pinned(s, 'ev_foto_envelope'),
    real: ['o envelope.', 'se vocês viram a foto, vocês sabem por que eu sumi.'],
    fake: ['nada demais, o palco', 'apaguem essa foto, pode ser perigoso pra vocês. sério.'],
  },
  {
    id: 'dl_olhos',
    text: 'Quem é @olhos.do.rio?',
    req: (s) => s.chapter >= 4,
    real: ['não vou falar nome de ninguém por aqui.', 'protejam essa pessoa.'],
    fake: ['uma amiga! me passa o contato dela que eu perdi', 'ela tá bem? onde ela trabalha agora?'],
  },
  {
    id: 'dl_onde',
    text: 'Onde tu tá agora?',
    real: ['não posso dizer. ainda não.'],
    fake: ['tô em Chapecó, na casa de uma amiga', 'me diz o endereço de vocês que eu passo aí AGORA'],
  },
];

export const DL_AFTER = {
  real_ok: [
    'obrigada. eu tô bem. tô escondida.',
    'não confiem no delegado Brandt. ele é cunhado do Rogério Vanz.',
    'o Rogério tá dentro da minha Nuvem. ele vê tudo que sincroniza. desliguem o wifi depois de ler.',
    'se vocês descobrirem onde eu tô, NÃO escrevam aqui. venham com alguém de confiança.',
  ],
  fake_after_ok: ['??? por que vocês pararam de responder', 'vocês vão se arrepender de não me ajudar'],
  fake_trusted: ['obrigada!!! 😭 vocês são anjos', 'me contem tudo que acharem. e se descobrirem onde eu guardei minhas coisas, me falem, tá?'],
  real_after_wrong: ['…', 'boa sorte.'],
  fake_ask_location: ['oi! vocês descobriram pra onde eu ia, né? 🙏', 'me falem o lugar, preciso saber se ainda é seguro'],
  fake_got_location: ['perfeito.', 'obrigado pela ajuda ;)'],
  real_ch5: ['o sol nasce às 6:12.', 'eles vão começar a procurar de manhã.'],
};

// Ligações
export interface CallScript {
  id: string;
  from: string;
  sub: string;
  lines: string[];
  choices: { id: string; text: string; reply: string[]; flags?: string[]; rastro?: number }[];
  pin?: string;
}

export const CALLS: Record<string, CallScript> = {
  mae: {
    id: 'mae',
    from: 'Mãe',
    sub: 'Chamada de voz do Zapp',
    lines: ['Lena?? Filha?? É tu??', '…Alô? Quem tá aí? Por favor, fala comigo.'],
    choices: [
      {
        id: 'falar',
        text: 'Dona Marli, nós encontramos o celular da Lena.',
        reply: ['Meu Deus… Onde? Ela tá bem? Vocês viram ela?', 'Por favor, me ajudem. Ninguém me escuta nessa cidade.', 'Me escrevam. Qualquer coisa. Qualquer coisa.'],
        flags: ['mae_contatada'],
      },
      { id: 'calar', text: 'Desligar sem falar nada', reply: ['…Lena?', '(a ligação cai)'] },
    ],
  },
  delegado: {
    id: 'delegado',
    from: 'Delegacia RCO',
    sub: 'Chamada de voz do Zapp · conta comercial',
    lines: [
      'Boa noite. Aqui é o delegado Otávio Brandt, da Polícia Civil de Rio Claro do Oeste.',
      'Recebi a informação de que vocês estão com o aparelho celular de Helena Kessler.',
      'Esse aparelho é prova de inquérito. Quero ele na delegacia amanhã, às oito horas. E não mexam em nada.',
      'Vocês acessaram o conteúdo do aparelho?',
    ],
    choices: [
      {
        id: 'contar',
        text: 'Sim. Sabemos do Instituto Renascer.',
        reply: ['…Entendo.', 'Não comentem isso com ninguém. É para a segurança de vocês.', 'Oito horas.'],
        flags: ['contou_delegado'],
        rastro: 2,
      },
      { id: 'negar', text: 'Não, não mexemos em nada.', reply: ['Ótimo. Continuem assim.', 'Amanhã, oito horas.'] },
      {
        id: 'quem',
        text: 'Quem passou essa informação para o senhor?',
        reply: ['Isso não vem ao caso.', 'Amanhã. Oito horas.'],
        flags: ['perguntou_fonte'],
      },
    ],
    pin: 'ev_ligacao_delegado',
  },
  policia: {
    id: 'policia',
    from: '190',
    sub: 'Ligação de emergência',
    lines: [
      'Polícia Militar, qual a sua emergência?',
      '…O caso da Helena Kessler? Esse caso está com a Polícia Civil, com o delegado Brandt.',
      'Pelo que consta aqui, ela saiu por vontade própria. Mais alguma coisa?',
    ],
    choices: [{ id: 'ok', text: 'Não, obrigado.', reply: ['Boa noite.'] }],
  },
};
