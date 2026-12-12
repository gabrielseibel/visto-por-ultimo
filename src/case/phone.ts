// Conteúdo do celular da Lena (Orbe OS)

export interface Msg {
  from: 'me' | 'them' | 'day';
  text?: string;
  time?: string;
  author?: string; // em grupos
  audio?: { dur: string; transcript: string };
  img?: string;
  deleted?: boolean;
  pin?: string; // evidência que pode ser fixada a partir desta mensagem
}

export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  initials?: string;
  color?: string;
  group?: boolean;
  msgs: Msg[];
}

const d = (text: string): Msg => ({ from: 'day', text });
const t = (time: string, text: string, extra: Partial<Msg> = {}): Msg => ({ from: 'them', time, text, ...extra });
const m = (time: string, text: string, extra: Partial<Msg> = {}): Msg => ({ from: 'me', time, text, ...extra });
const g = (time: string, author: string, text: string): Msg => ({ from: 'them', time, author, text });

export const CHATS: Chat[] = [
  {
    id: 'julia',
    name: 'Júlia 💛',
    avatar: 'julia_retrato',
    msgs: [
      d('Quarta, 11/03'),
      t('19:02', 'amanhã tem aula do Anselmo?'),
      m('19:10', 'tem. tu leva o chimarrão kkk'),
      t('19:11', 'fechado'),
      d('Sexta, 13/03'),
      t('20:12', 'passo aí 20:50, te arruma'),
      m('20:13', 'to pronta faz uma hora 📸'),
      t('20:49', 'cheguei'),
      m('22:45', 'ju preciso sair daqui'),
      t('22:45', 'q? tá tudo bem?'),
      m('22:46', 'depois te explico. não posta nada da festa, tá?'),
      t('22:46', 'lena tu tá me assustando'),
      m('23:05', '', { deleted: true, pin: 'ev_msg_apagada' }),
      t('23:06', '????? apagou pq'),
      t('23:06', 'onde tu tá??'),
      m('23:14', 'fica tranquila. faz o que eu te pedi. te amo', { pin: 'ev_visto_2314' }),
      d('Sábado, 14/03'),
      t('08:12', 'lena???'),
      t('09:40', 'tua mãe me ligou. tu não voltou pra casa'),
      t('14:03', 'a polícia veio aqui'),
      t('14:05', 'eu disse o que tu pediu.'),
      d('Segunda, 16/03'),
      t('22:31', 'não consigo dormir'),
      t('22:32', 'se tu tá bem só manda um ponto'),
      d('Sábado, 21/03'),
      t('18:20', 'se alguém achar esse celular: a senha dela é o aniversário da vó Irma. por favor liga pra mim. Júlia (49) 9 9921-3345', {
        pin: 'ev_julia_senha',
      }),
    ],
  },
  {
    id: 'mae',
    name: 'Mãe',
    avatar: 'mae_lena',
    msgs: [
      d('Quinta, 12/03'),
      t('07:30', 'filha leva casaco hoje vai esfriar'),
      m('07:41', 'tá mãe 💛'),
      t('12:10', '', {
        audio: {
          dur: '0:23',
          transcript:
            'Lena, o aniversário da vó é sábado. Vamo levar flor no cemitério de manhã? Ela ia fazer oitenta e cinco. Me responde.',
        },
      }),
      m('12:15', 'vamo sim mãe. 10h?'),
      d('Sábado, 14/03'),
      t('07:02', 'filha tu dormiu na Júlia?'),
      t('09:15', 'LENA'),
      t('09:16', 'me liga agora'),
      t('11:40', '', {
        audio: {
          dur: '0:41',
          transcript:
            'Helena, a Júlia disse que tu foi embora com o Diego. Eu não acredito. Foi aquele guri, o Diego, eu sei que foi. Ele nunca prestou. Me liga, filha. Por favor.',
        },
        pin: 'ev_mae_diego',
      }),
      d('Domingo, 15/03'),
      t('06:50', 'fui na delegacia. o delegado nem me olhou na cara'),
      d('Quinta, 19/03'),
      t('10:20', 'o delegado disse que tu foi embora por vontade própria. que tu é maior de idade.'),
      t('10:21', 'eu sei que tu não ia sumir assim. tu não ia perder o aniversário da vó.'),
      d('Sábado, 21/03'),
      t('21:47', 'Filha, por favor, só me diz que tu tá bem'),
    ],
  },
  {
    id: 'diego',
    name: 'Diego',
    avatar: 'diego_retrato',
    msgs: [
      d('Segunda, 09/03'),
      t('23:12', 'tu tá estranha. não responde mais'),
      m('23:30', 'tô trabalhando, Diego'),
      t('23:31', 'quem é esse cara que te liga às 23h?', { pin: 'ev_briga_diego' }),
      m('23:33', 'é trabalho. para.'),
      t('23:33', 'trabalho às 23h??'),
      m('23:35', 'a gente terminou, lembra? não te devo explicação'),
      t('23:40', 'tá bom. se cuida'),
      d('Domingo, 15/03'),
      t('16:22', 'lena a polícia veio na oficina'),
      t('16:23', 'tua mãe acha que fui eu. a júlia disse que tu tava comigo'),
      t('16:23', 'eu tava em Vila Faxinal com os guri, tá nos meus stories'),
      t('16:25', 'me responde pelo amor de deus'),
    ],
  },
  {
    id: 'caio',
    name: 'Caio (mano)',
    avatar: 'caio_retrato',
    msgs: [
      d('Terça, 17/03'),
      t('23:58', 'mana'),
      t('23:58', 'o delegado brandt nem ouviu a ju direito'),
      t('23:59', 'falou pra mãe que tu foi embora e que "moça dessa idade faz isso"'),
      t('23:59', 'a mãe não come'),
      t('23:59', 'volta'),
      d('Sexta, 20/03'),
      t('02:14', 'eu fui na ponte velha hj. não sei pq. tu gostava de tirar foto lá'),
    ],
  },
  {
    id: 'anselmo',
    name: 'Prof. Anselmo',
    initials: 'PA',
    color: '#6b7a8f',
    msgs: [
      d('Quarta, 11/03'),
      t('18:40', 'Helena, li teu e-mail. A pauta é forte, mas sem documento é só acusação. E cuidado: essa gente tem amigos. Passa na minha sala segunda.'),
      m('18:52', 'obrigada prof. a fonte vai me mandar o resto essa semana'),
    ],
  },
  {
    id: 'turma',
    name: 'Jornalismo 7ª fase',
    initials: 'J7',
    color: '#8a6bbf',
    group: true,
    msgs: [
      d('Terça, 10/03'),
      g('20:01', 'Rafa', 'alguém pegou o slide do Anselmo?'),
      g('20:03', 'Bia', 'Lena e o tema do TCC? tu tá misteriosa'),
      m('20:09', 'segredo de estado kkk sai em maio'),
      g('20:10', 'Rafa', 'kkkkk jornalista investigativa'),
      d('Domingo, 15/03'),
      g('10:12', 'Bia', 'gente alguém sabe da Lena??'),
      g('10:30', 'Rafa', 'vi no grupo da cidade que ela sumiu na festa'),
      g('10:31', 'Bia', '🙏🙏'),
    ],
  },
];

export interface Contact {
  name: string;
  number: string;
}
export const CONTACTS: Contact[] = [
  { name: 'Mãe', number: '(49) 9 9905-2210' },
  { name: 'Júlia 💛', number: '(49) 9 9921-3345' },
  { name: 'Caio (mano)', number: '(49) 9 9177-0402' },
  { name: 'Diego', number: '(49) 9 8812-7764' },
  { name: 'Prof. Anselmo', number: '(49) 9 9930-6618' },
  { name: 'Marta Cerutti', number: '(49) 9 9946-2071' },
  { name: 'Delegacia RCO', number: '(49) 3433-0190' },
];

export const RECENT_CALLS = [
  { who: 'Mãe', when: 'Sáb 21/03, 21:45', n: 3 },
  { who: 'Júlia 💛', when: 'Sáb 21/03, 18:22', n: 1 },
  { who: 'Caio (mano)', when: 'Sex 20/03, 02:10', n: 1 },
  { who: 'Diego', when: 'Dom 15/03, 16:20', n: 2 },
  { who: 'Número privado', when: 'Qui 12/03, 23:47', n: 1 },
  { who: 'Número privado', when: 'Seg 09/03, 23:02', n: 1 },
];

export const VOICEMAILS = [
  {
    id: 'vm_mae',
    who: 'Mãe',
    when: 'Seg 16/03, 08:02',
    dur: '0:38',
    transcript:
      'Lena... a polícia disse que tu foi embora. Eu não acredito, filha. Teu quarto tá do jeito que tu deixou. Eu fiz cuca de banana. Volta pra casa. Só volta.',
  },
  {
    id: 'vm_fonte',
    who: 'Número privado',
    when: 'Qui 12/03, 23:48',
    dur: '0:21',
    transcript:
      'Sou eu, das planilhas. Não liga pra cá. Ele trocou a senha do sistema do instituto, acho que desconfia de mim. Toma cuidado com a tua conta da Nuvem. Não usa a Nuvem pra nada.',
    pin: 'ev_recado_fonte',
  },
];

export interface Post {
  id: string;
  img: string;
  date: string;
  caption: string;
  likes: number;
  comments?: { who: string; text: string }[];
  pin?: string;
}
export const POSTS: Post[] = [
  {
    id: 'p_loteamento',
    img: 'loteamento',
    date: '02/03',
    caption: 'Loteamento Esperança, dois anos depois da enchente. Cadê as 48 casas? 🧱 #rioclarodooeste',
    likes: 214,
    comments: [
      { who: 'rogerio.vanz.oficial', text: 'As obras serão retomadas em breve. Informe-se pelos canais oficiais.' },
      { who: 'dona.cida.esperanca', text: 'continuo pagando aluguel 😢' },
    ],
    pin: 'ev_casas_vazias',
  },
  {
    id: 'p_ponte',
    img: 'ponte_velha',
    date: '20/02',
    caption: 'fim de tarde na Ponte Velha. dali pra frente é estrada de chão até a casa da vó 🌉',
    likes: 98,
  },
  {
    id: 'p_rio',
    img: 'rio_cheio',
    date: '12/01',
    caption: 'o rio subiu de novo e as famílias do Esperança continuam de aluguel',
    likes: 131,
  },
  {
    id: 'p_ipe',
    img: 'sitio_vo',
    date: '14/09',
    caption: '#tbt vó Irma e o ipê, 2011. todo setembro ele floresce e eu volto 💛',
    likes: 176,
  },
  { id: 'p_facul', img: 'lena_faculdade', date: '05/12', caption: '7ª fase ✔️ falta pouco', likes: 88 },
];

export const STORIES = [
  { id: 's_festa', img: 'festa_palco', date: 'Sex 13/03, 21:10', caption: 'credencial de fotógrafa 📸 #festadorio' },
];

export const DMS = [
  {
    id: 'olhos',
    name: '@olhos.do.rio',
    msgs: [
      d('15/02'),
      t('22:40', 'Você é a estudante que perguntou do Loteamento na sessão da Câmara?'),
      m('22:52', 'sou. quem é você?'),
      t('22:55', 'Alguém que fez os pagamentos. Tenho documentos.'),
      t('22:56', 'Te mando por e-mail, protegido. A senha é o nome do rio antes da barragem.'),
      d('08/03'),
      t('19:12', 'Ele sabe que alguém está perguntando.'),
      d('12/03'),
      t('23:50', 'Não use a Nuvem. Ele tem gente que entende de computador.'),
      d('13/03'),
      t('21:58', 'Ele vai estar na festa. Cuidado.', { pin: 'ev_dm_festa' }),
    ] as Msg[],
  },
  {
    id: 'juliadm',
    name: '@juliaprates',
    msgs: [d('10/03'), t('13:20', 'olha esse meme kkkkk'), m('13:31', 'KKKKKKK socorro')] as Msg[],
  },
];

export interface Photo {
  id: string;
  img: string;
  when: string;
  album: 'camera' | 'familia' | 'vo' | 'facul' | 'nuvem';
  info?: string;
  lab?: boolean;
  pin?: string;
}
export const PHOTOS: Photo[] = [
  { id: 'IMG_2240', img: 'cam_borrada', when: 'Sex 13/03, 22:40', album: 'camera', info: 'Rio Claro do Oeste · tremida · 4032×3024', lab: true },
  { id: 'IMG_2231', img: 'festa_multidao', when: 'Sex 13/03, 21:41', album: 'camera', info: 'Praça da Matriz' },
  { id: 'IMG_2224', img: 'festa_palco', when: 'Sex 13/03, 21:20', album: 'camera', info: 'Praça da Matriz' },
  { id: 'IMG_2219', img: 'festa_selfie', when: 'Sex 13/03, 21:03', album: 'camera', info: 'Praça da Matriz' },
  { id: 'IMG_2101', img: 'loteamento', when: 'Seg 02/03, 16:12', album: 'camera', info: 'Loteamento Esperança' },
  { id: 'IMG_2044', img: 'ponte_velha', when: 'Sex 20/02, 18:31', album: 'camera', info: 'Ponte Velha' },
  { id: 'FAM_01', img: 'mae_lena', when: '2025', album: 'familia' },
  { id: 'FAM_02', img: 'wallpaper_ipe', when: 'set. 2018', album: 'familia', info: 'eu e a vó 💛' },
  { id: 'FAM_03', img: 'caio_retrato', when: '2025', album: 'familia' },
  {
    id: 'VO_2011',
    img: 'sitio_vo',
    when: 'set. 2011',
    album: 'vo',
    info: 'sitio_da_vo_2011.jpg · 640×480 · Localização: indisponível neste aparelho (original na Nuvem)',
  },
  { id: 'FAC_01', img: 'lena_faculdade', when: 'dez. 2025', album: 'facul' },
  {
    id: 'NUV_2240',
    img: 'nuvem_envelope',
    when: 'Sex 13/03, 22:40',
    album: 'nuvem',
    info: 'IMG_2240_original.jpg · versão sem tremor (estabilização da Nuvem)',
    pin: 'ev_foto_envelope',
  },
  {
    id: 'NUV_VO',
    img: 'sitio_vo',
    when: 'set. 2011',
    album: 'nuvem',
    info: 'sitio_da_vo_2011_original.jpg · 3264×2448 · Localização: -26.8123, -52.4017',
  },
];

export const ALBUMS: { id: Photo['album']; name: string }[] = [
  { id: 'camera', name: 'Câmera' },
  { id: 'familia', name: 'Família' },
  { id: 'vo', name: 'Vó Irma' },
  { id: 'facul', name: 'Faculdade' },
  { id: 'nuvem', name: 'Nuvem' },
];

export interface Email {
  id: string;
  from: string;
  addr: string;
  subject: string;
  date: string;
  body: string;
  old?: boolean; // mais de 30 dias: só aparece com Wi-Fi
  pin?: string;
  attachment?: string;
  opened?: string;
}
export const EMAILS: Email[] = [
  {
    id: 'em_marta',
    from: 'Marta Cerutti',
    addr: 'marta@oesteagora.com.br',
    subject: 'Re: pauta Renascer',
    date: '12/03',
    body:
      'Helena,\n\nRecebi tua mensagem. Se tiver as planilhas e algum documento assinado, eu publico, com o teu nome junto do meu.\n\nNão manda nada pela Nuvem. Me entrega em mãos, ou leva direto para a Promotoria.\n\nMarta Cerutti\nOeste Agora',
    pin: 'ev_marta',
  },
  {
    id: 'em_anselmo',
    from: 'Prof. Anselmo Dutra',
    addr: 'anselmo.dutra@unioeste.edu.br',
    subject: 'Re: TCC',
    date: '11/03',
    body:
      'Helena,\n\nA pauta é forte. Mas lembre: sem documento é só acusação. E proteja a fonte acima de tudo, inclusive de você mesma.\n\nPassa na minha sala segunda, 14h.\n\nAnselmo',
  },
  {
    id: 'em_credencial',
    from: 'Prefeitura · Eventos',
    addr: 'eventos@rioclarodooeste.sc.gov.br',
    subject: 'Credenciamento: fotógrafa Festa do Rio',
    date: '05/03',
    body:
      'Prezada Helena Kessler,\n\nConfirmamos sua credencial nº 027 como fotógrafa oficial da Festa do Rio.\n\nAcesso: área técnica atrás do palco.\nHorário: sexta, 13/03, das 20h à 01h.\nObservação: às 22h haverá pronunciamento do chefe de gabinete, Sr. Rogério Vanz.\n\nAtenciosamente,\nSetor de Eventos',
    pin: 'ev_credencial',
  },
  {
    id: 'em_facul',
    from: 'Coordenação de Jornalismo',
    addr: 'jornalismo@unioeste.edu.br',
    subject: 'Calendário de TCC 2026',
    date: '01/03',
    body: 'Prezados formandos,\n\nA entrega da versão final do TCC será em 15 de maio. Bancas na primeira quinzena de junho.\n\nCoordenação',
  },
  {
    id: 'em_banco',
    from: 'Banco Pinhão',
    addr: 'nao-responda@bancopinhao.com.br',
    subject: 'Seu extrato de fevereiro chegou',
    date: '26/02',
    body: 'Olá, Helena! Seu extrato de fevereiro está disponível no app. Banco Pinhão: do jeito do Sul.',
  },
  {
    id: 'em_phishing',
    from: 'Nuvem · Segurança',
    addr: 'seguranca@nuvem-protecao.com.br',
    subject: '⚠️ Atividade incomum na sua conta',
    date: '20/02',
    old: true,
    body:
      'Olá, Helena.\n\nDetectamos uma tentativa de acesso à sua conta Nuvem a partir de um dispositivo desconhecido.\n\nPara evitar o bloqueio, confirme sua identidade em até 24 horas:\n\nhttps://nuvem-protecao.com.br/verificar\n\nEquipe de Segurança Nuvem',
    opened: 'Você abriu este link em 20/02 às 22:14 e digitou sua senha.',
    pin: 'ev_phishing',
  },
  {
    id: 'em_olhos',
    from: 'olhos.do.rio',
    addr: 'olhos.do.rio@cofre.mail',
    subject: 'o que eu falei',
    date: '15/02',
    old: true,
    body:
      'Segue o arquivo. Está protegido.\n\nA senha é o nome do rio antes da barragem, tudo minúsculo.\n\nApague este e-mail depois de baixar.',
    attachment: 'renascer.zip · 2,1 MB',
  },
  {
    id: 'em_anselmo2',
    from: 'Prof. Anselmo Dutra',
    addr: 'anselmo.dutra@unioeste.edu.br',
    subject: 'TCC: tema',
    date: '10/02',
    old: true,
    body: 'Helena, gostei da ideia de investigar a reconstrução depois da enchente. Mas escolha bem com quem vai falar. Cidade pequena, todo mundo é parente de alguém.',
  },
];

export const NOTES = [
  {
    id: 'n_senhas',
    title: 'senhas 🔒',
    date: '28/02',
    body: 'banco: o PIN de trás pra frente\ncofre da calculadora: dia e mês da enchente, de trás pra frente\nnuvem: TROCAR A SENHA!!! (ainda não troquei)',
  },
  {
    id: 'n_pauta',
    title: 'pauta renascer',
    date: '09/03',
    body: '48 casas prometidas · R$ 4,3 mi · Vale Forte\nLoteamento Esperança: só fundação\nP. tem as planilhas → pedir contrato\nNÃO usar a Nuvem pra nada da pauta\nMarta (Oeste Agora) topa publicar',
  },
  { id: 'n_1003', title: '10/03', date: '10/03', body: '15h café rodô com P.\nlevar gravador\nnão chamar pelo nome' },
  {
    id: 'n_festa',
    title: 'festa 13/03',
    date: '13/03',
    body: 'bateria externa ✔\ncartão SD ✔\nlente 50mm ✔\ncredencial ✔\nficar perto do palco às 22h (ele discursa)',
  },
  { id: 'n_teclado', title: 'teclado', date: '06/03', body: 'lembrar: o teclado aprende tudo que a gente digita, até o que a gente apaga. limpar o dicionário.' },
  { id: 'n_ruim', title: 'se der ruim', date: '12/03', body: 'onde o ipê floresce.', pin: 'ev_nota_ipe' },
];

export const RECORDINGS = [
  {
    id: 'rec_p',
    title: 'entrevista_P_10-03',
    date: '10/03, 15:02',
    dur: '3:12',
    lab: true,
    transcript:
      '[barulho de café, xícaras]\nLena: Então as notas são todas da mesma semana?\nP. (voz baixa): Todas. Quarenta e oito casas. Nenhuma entregue. Eu fiz os pagamentos com a assinatura dele.\nLena: Dele quem?\nP.: Tu sabe quem.\n[ruído alto ao fundo]\nLena: Tu me passa as planilhas?\nP.: Por e-mail. Protegido. E depois esquece que me conhece.\n[ruído alto ao fundo, a gravação fica confusa]',
  },
  {
    id: 'rec_vo',
    title: 'vo_irma_2018',
    date: 'set. 2018',
    dur: '1:04',
    transcript:
      '[passarinhos, vento]\nIrma: ...e quando o ipê florescer, tu vem me ver no sítio, Lena?\nLena (14 anos): Venho, vó. Todo setembro.\nIrma: Promete?\nLena: Prometo.',
    pin: 'ev_audio_vo',
  },
  {
    id: 'rec_ideia',
    title: 'ideia_pauta',
    date: '03/03, 23:40',
    dur: '0:32',
    transcript: 'Lena: Lembrar de perguntar pro Anselmo se dá pra usar documento vazado. E proteger a fonte. Proteger a fonte.',
  },
];

export const BANK = {
  balance: 'R$ 1.183,40',
  items: [
    { date: '13/03 22:58', desc: 'Saque · Caixa 24h Praça da Matriz', value: '− R$ 600,00', pin: 'ev_saque' },
    { date: '13/03 20:41', desc: 'Débito · Farmácia Central', value: '− R$ 23,90' },
    { date: '10/03 15:47', desc: 'Débito · Café da Rodoviária', value: '− R$ 18,50' },
    { date: '06/03 10:02', desc: 'Pix recebido · Prefeitura de Rio Claro do Oeste (cachê fotografia)', value: '+ R$ 450,00' },
    { date: '02/03 09:15', desc: 'Pix enviado · Mãe', value: '− R$ 120,00' },
  ],
};

export const HISTORY = [
  { date: '12/03 23:58', q: 'como saber se meu celular está sendo rastreado' },
  { date: '12/03 23:51', q: 'trocar senha nuvem sem acesso ao email' },
  { date: '11/03 21:10', q: 'lei de proteção ao sigilo da fonte jornalismo' },
  { date: '10/03 22:30', q: 'construtora vale forte cnpj sócios' },
  { date: '09/03 00:12', q: 'delegado brandt rio claro do oeste cunhado' },
  { date: '05/03 19:44', q: 'previsão do tempo sexta festa do rio' },
];

export const STEPS_1303 = [
  { h: '08h', v: 420 },
  { h: '10h', v: 980 },
  { h: '12h', v: 1310 },
  { h: '14h', v: 640 },
  { h: '16h', v: 520 },
  { h: '18h', v: 390 },
  { h: '20h', v: 1240 },
  { h: '22h', v: 1170 },
  { h: '23h', v: 3420 },
  { h: '00h', v: 4380 },
  { h: '01h', v: 3220 },
  { h: '02h', v: 180 },
];

export const PLAYLISTS = [
  {
    id: 'pl_sumir',
    name: 'pra quando eu sumir',
    tracks: [
      { t: 'Antes do Sol', a: 'Marina Bach', added: '06/03' },
      { t: 'Estrada de Chão', a: 'Banda Pinhal', added: '11/03' },
      { t: 'Garoa', a: 'Lia Kunz', added: '09/03' },
      { t: 'Horizonte Baixo', a: 'Teo Ramires', added: '05/03' },
      { t: 'Inverno no Peito', a: 'Clara Vidal', added: '03/03' },
      { t: 'Ipê Amarelo', a: 'Duo Serrano', added: '08/03' },
      { t: 'Lua de Outubro', a: 'Banda Pinhal', added: '02/03' },
      { t: 'Noite de Geada', a: 'Os Andarilhos', added: '04/03' },
      { t: 'Rastro', a: 'Os Andarilhos', added: '10/03' },
      { t: 'Tudo que Ficou', a: 'Rio Seco', added: '07/03' },
    ],
  },
  {
    id: 'pl_estrada',
    name: 'estrada',
    tracks: [
      { t: 'BR-282', a: 'Os Andarilhos', added: '' },
      { t: 'Serra Acima', a: 'Duo Serrano', added: '' },
      { t: 'Mate Amargo', a: 'Banda Pinhal', added: '' },
    ],
  },
];

// Dicionário pessoal do teclado (prefixos mostram estas sugestões)
export const KEYBOARD_WORDS = [
  'sítio', 'sinal', 'saudade', 'sim', 'Alcides', 'amanhã', 'aqui', 'Linha Tigre', 'Lena', 'lente', 'ipê', 'Irma', 'planilhas',
  'pauta', 'Renascer', 'rodô', 'mãe', 'Marta', 'Júlia', 'tranquila', 'trilha', 'tô', 'ponte', 'proteger', 'fonte', 'festa',
  'café', 'casas', 'contrato', 'cuidado', 'delegado', 'Diego', 'vó', 'vaca', 'estrada', 'escondida', 'onde', 'ok', 'nuvem',
  'não', 'hoje', 'gravador', 'enchente', 'ele', 'bateria', 'boa',
];
export const KEYBOARD_SECRET = ['sítio', 'Alcides', 'Linha Tigre'];

export const AGENDA = [
  { date: '10/03', time: '15:00', title: '☕ P.' },
  { date: '13/03', time: '20:00', title: 'Festa do Rio · credencial 027' },
  { date: '14/03', time: '10:00', title: 'Aniversário da vó Irma 🌼 cemitério com a mãe' },
  { date: '16/03', time: '14:00', title: 'Prof. Anselmo' },
  { date: '18/03', time: '09:00', title: 'Entregar fotos da festa · prefeitura' },
  { date: '15/05', time: '', title: 'Entrega do TCC' },
  { date: '14/09', time: '', title: '🌼 ipê · sítio (todo ano)' },
];

export const BACKUP_CODE = 'K7Q-29X';
export const PIN = '1403';
export const BANK_PIN = '3041';
export const VAULT_CODE = '0171';
export const ZIP_PASSWORDS = ['tigre', 'riotigre', 'rio tigre'];

export const PHONE_TIMES = ['16:47', '18:05', '20:32', '22:16', '01:43', '04:08'];
export const PHONE_DATES = ['dom., 22 de março', 'dom., 22 de março', 'dom., 22 de março', 'dom., 22 de março', 'seg., 23 de março', 'seg., 23 de março'];

export const VAULT_FILES = {
  contrato: {
    img: 'contrato_foto',
    transcription:
      'CONTRATO DE EMPREITADA\nContratante: Instituto Renascer\nContratada: Construtora Vale Forte Ltda.\nObjeto: construção de 48 unidades habitacionais no Loteamento Esperança\nValor global: R$ 4.300.000,00\nPrazo de entrega: 8 meses\nAssinam: Rogério Vanz (presidente) · Celso Vale (sócio-administrador)',
  },
  rascunho:
    'RASCUNHO · não publicar\n\nDois anos depois da enchente, 312 famílias de Rio Claro do Oeste esperam por casas que já foram pagas. O Instituto Renascer, presidido pelo chefe de gabinete da prefeitura, Rogério Vanz, transferiu R$ 4,3 milhões à Construtora Vale Forte. No Loteamento Esperança, só há fundações e mato.\n\nFaltam: prova de quem recebeu o dinheiro de volta. (festa?)',
};
