// O buscador fictício da Central, os registros públicos e o mapa da cidade

export type Site = 'oesteagora' | 'rioclarense' | 'wikiloca' | 'retrato' | 'guialocal' | 'renascer' | 'conecta';

export interface Page {
  id: string;
  site: Site;
  title: string;
  url: string;
  date?: string;
  img?: string;
  imgCaption?: string;
  body: string[];
  pins?: { after: number; ev: string }[];
  keywords: string[];
  snippet: string;
}

export const SITE_NAMES: Record<Site, string> = {
  oesteagora: 'Oeste Agora',
  rioclarense: 'O Rioclarense',
  wikiloca: 'Wikiloca',
  retrato: 'Retrato',
  guialocal: 'Guia Local',
  renascer: 'Instituto Renascer',
  conecta: 'Conecta Pro',
};

export const PAGES: Page[] = [
  {
    id: 'w_desaparecida',
    site: 'oesteagora',
    url: 'oesteagora.com.br/policia/estudante-desaparecida',
    title: 'Estudante de 22 anos está desaparecida em Rio Claro do Oeste',
    date: 'Segunda, 16/03',
    img: 'lena_retrato',
    imgCaption: 'Helena Kessler, 22 anos (foto: arquivo da família)',
    body: [
      'A estudante de Jornalismo Helena Kessler, de 22 anos, está desaparecida desde a noite de sexta-feira (13). Ela foi vista pela última vez por volta das 23h na Praça da Matriz, durante a Festa do Rio, onde trabalhava como fotógrafa credenciada.',
      'Segundo a família, Helena não levou roupas nem documentos. "Ela não sumiria assim. Ela ia comigo ao cemitério no sábado, no aniversário da avó", disse a mãe, Marli Kessler.',
      'Quem tiver informações pode procurar a delegacia da cidade ou ligar para o 190.',
    ],
    pins: [{ after: 0, ev: 'ev_cartaz' }],
    keywords: ['helena', 'kessler', 'lena', 'desaparecida', 'desaparecimento', 'sumiu', 'estudante', 'marli'],
    snippet: 'A estudante de Jornalismo Helena Kessler está desaparecida desde a noite de sexta-feira (13)...',
  },
  {
    id: 'w_obituario',
    site: 'rioclarense',
    url: 'orioclarense.com.br/falecimentos/2019/irma-kessler',
    title: 'Falecimento: Irma Kessler (1941–2019)',
    date: 'Sábado, 03/08/2019',
    img: 'irma_obituario',
    body: [
      'Faleceu ontem, aos 78 anos, dona Irma Kessler, nascida em Rio Claro do Oeste em 14 de março de 1941.',
      'Viúva de Arno Kessler, viveu cinquenta anos no sítio da família, na Linha Tigre, onde criou vacas de leite e plantou o ipê-amarelo que, todo setembro, enche de flores a estrada de chão. Era conhecida pela cuca de banana e pelo coral da capela São Roque.',
      'Deixa a filha Marli e os netos Helena e Caio. O sepultamento será hoje, às 16h, no Cemitério Municipal.',
    ],
    pins: [{ after: 1, ev: 'ev_obituario' }],
    keywords: ['irma', 'irma kessler', 'vó irma', 'vo irma', 'avó', 'avo', 'falecimento', 'obituario', 'obituário', 'kessler', 'arno'],
    snippet: 'Faleceu ontem, aos 78 anos, dona Irma Kessler, nascida em Rio Claro do Oeste em 14 de março de 1941...',
  },
  {
    id: 'w_delegado',
    site: 'oesteagora',
    url: 'oesteagora.com.br/policia/delegado-vontade-propria',
    title: 'Delegado diz que estudante saiu por vontade própria',
    date: 'Quinta, 19/03',
    body: [
      'O delegado Otávio Brandt, responsável pela delegacia de Rio Claro do Oeste, afirmou nesta quinta-feira (19) que a estudante Helena Kessler "saiu por vontade própria, possivelmente com o ex-namorado".',
      '"Ela é maior de idade. Não há nenhum indício de crime", disse o delegado. Segundo ele, uma amiga confirmou que Helena deixou a festa para encontrar o ex.',
      'A mãe, Marli Kessler, contesta. "Ninguém foi atrás. Ninguém olhou o celular dela, as câmeras, nada", disse.',
    ],
    pins: [{ after: 0, ev: 'ev_caso_encerrado' }],
    keywords: ['delegado', 'brandt', 'otavio', 'otávio', 'otavio brandt', 'otávio brandt', 'policia', 'polícia', 'vontade propria', 'vontade própria', 'investigacao', 'investigação', 'delegacia'],
    snippet: 'O delegado Otávio Brandt afirmou que a estudante "saiu por vontade própria, possivelmente com o ex-namorado"...',
  },
  {
    id: 'w_diego',
    site: 'retrato',
    url: 'retrato.app/diegobortolini',
    title: '@diegobortolini · Diego Bortolini',
    img: 'diego_story',
    imgCaption: 'Destaque "sexta 🚚" · Posto Trevo, Vila Faxinal',
    body: [
      'Mecânico · Oficina Bortolini · Rio Claro do Oeste. 612 seguidores.',
      'Destaque "sexta 🚚" (sexta-feira, 13/03), local marcado: Posto Trevo, Vila Faxinal (40 km de Rio Claro). Stories às 22:31, 23:18, 00:47 e 01:10, com os amigos e os caminhões no pátio.',
      'Último post (15/03): "eu não fiz nada. tô ajudando a procurar a Lena. quem souber de algo fala comigo."',
    ],
    pins: [{ after: 1, ev: 'ev_story_diego' }],
    keywords: ['diego', 'bortolini', 'diego bortolini', 'diegobortolini', 'oficina bortolini', 'ex-namorado', 'ex namorado'],
    snippet: 'Mecânico · Oficina Bortolini. Destaque "sexta 🚚": stories no Posto Trevo, Vila Faxinal...',
  },
  {
    id: 'w_wiki',
    site: 'wikiloca',
    url: 'wikiloca.org/Rio_Claro_do_Oeste',
    title: 'Rio Claro do Oeste',
    img: 'enchente',
    imgCaption: 'A enchente de 17 de outubro, há dois anos',
    body: [
      'Rio Claro do Oeste é um município do oeste de Santa Catarina, com cerca de 21 mil habitantes, conhecido pela Festa do Rio, realizada todo mês de março na Praça da Matriz.',
      'História. O rio que corta a cidade se chamava Rio Tigre até 1962, quando a barragem da usina mudou seu curso e ele passou a ser chamado de Rio Claro. O antigo nome sobrevive na comunidade rural da Linha Tigre, ao norte, acessada pela Ponte Velha.',
      'Enchente. Em 17 de outubro, há dois anos, a maior enchente da história da cidade desalojou 312 famílias. O Instituto Renascer, criado no mesmo mês, arrecadou doações para a reconstrução.',
      'Geografia. A cidade é cortada pela ferrovia de carga, que passa ao lado da rodoviária, a três quadras da Igreja Matriz.',
    ],
    keywords: [
      'rio claro', 'rio claro do oeste', 'cidade', 'historia', 'história', 'barragem', 'enchente', 'rio tigre', 'tigre', 'wikiloca',
      'usina', 'ferrovia', 'trem', 'municipio', 'município',
    ],
    snippet: 'Rio Claro do Oeste é um município do oeste de Santa Catarina... O rio se chamava Rio Tigre até 1962...',
  },
  {
    id: 'w_linha_tigre',
    site: 'wikiloca',
    url: 'wikiloca.org/Linha_Tigre',
    title: 'Linha Tigre',
    body: [
      'Linha Tigre é uma comunidade rural de Rio Claro do Oeste, a cerca de 6 km da Ponte Velha por estrada de chão. Tem a capela São Roque, um campo de futebol e pequenas propriedades de gado de leite.',
      'O nome vem do antigo Rio Tigre, como o Rio Claro era chamado antes da barragem de 1962.',
    ],
    keywords: ['linha tigre', 'sao roque', 'são roque', 'capela', 'comunidade rural'],
    snippet: 'Comunidade rural de Rio Claro do Oeste, a cerca de 6 km da Ponte Velha por estrada de chão...',
  },
  {
    id: 'w_ponte',
    site: 'wikiloca',
    url: 'wikiloca.org/Ponte_Velha',
    title: 'Ponte Velha (Rio Claro do Oeste)',
    img: 'ponte_velha',
    body: [
      'A Ponte Velha, de 1958, é a única ligação entre a cidade e as linhas rurais do norte (Linha Tigre e Linha Bonita). A trilha do rio, usada por pescadores e corredores, sai da Praça da Matriz e acompanha a margem até a ponte.',
    ],
    keywords: ['ponte', 'ponte velha', 'trilha', 'trilha do rio', 'linha bonita'],
    snippet: 'A Ponte Velha é a única ligação entre a cidade e as linhas rurais do norte...',
  },
  {
    id: 'w_renascer_news',
    site: 'oesteagora',
    url: 'oesteagora.com.br/cidade/renascer-48-casas',
    title: 'Instituto Renascer anuncia 48 casas para famílias atingidas pela enchente',
    date: 'há um ano',
    img: 'rogerio_cheque',
    imgCaption: 'Rogério Vanz, presidente do Instituto Renascer, na assinatura do contrato',
    body: [
      'O Instituto Renascer assinou contrato de R$ 4,3 milhões com a Construtora Vale Forte para erguer 48 casas no Loteamento Esperança. A entrega está prevista para daqui a oito meses.',
      '"Nenhuma família vai ficar para trás", disse o presidente do instituto, Rogério Vanz, que também é chefe de gabinete da prefeitura.',
    ],
    pins: [{ after: 0, ev: 'ev_promessa_casas' }],
    keywords: [
      'renascer', 'instituto renascer', 'casas', 'doacoes', 'doações', 'vale forte', 'construtora', 'construtora vale forte', 'rogerio', 'rogério',
      'vanz', 'rogerio vanz', 'rogério vanz', 'loteamento', 'loteamento esperanca', 'loteamento esperança', 'esperanca', 'esperança', 'celso vale',
    ],
    snippet: 'O Instituto Renascer assinou contrato de R$ 4,3 milhões com a Construtora Vale Forte para erguer 48 casas...',
  },
  {
    id: 'w_renascer_site',
    site: 'renascer',
    url: 'renascer.org.br/quem-somos',
    title: 'Quem somos · Instituto Renascer',
    body: [
      'O Instituto Renascer nasceu da solidariedade depois da enchente. Nossa missão: devolver um lar a cada família.',
      'Equipe. Presidente: Rogério Vanz (chefe de gabinete da Prefeitura). Tesouraria: cargo vago. Contabilidade: Patrícia Lunardi (até janeiro). Motorista e serviços gerais: Sandro Mattei.',
      'Doe pelo Pix: doacoes@renascer.org.br',
    ],
    pins: [{ after: 1, ev: 'ev_sandro_renascer' }],
    keywords: ['sandro', 'mattei', 'sandro mattei', 'tatu', 'equipe', 'quem somos', 'renascer', 'instituto renascer', 'lunardi', 'patricia', 'patrícia', 'patricia lunardi', 'patrícia lunardi'],
    snippet: 'Equipe. Presidente: Rogério Vanz. Contabilidade: Patrícia Lunardi (até janeiro). Motorista: Sandro Mattei...',
  },
  {
    id: 'w_festa',
    site: 'oesteagora',
    url: 'oesteagora.com.br/cidade/festa-do-rio-8-mil',
    title: 'Festa do Rio reúne 8 mil pessoas na Praça da Matriz',
    date: 'Sábado, 14/03',
    img: 'festa_palco',
    body: [
      'A 31ª Festa do Rio reuniu cerca de 8 mil pessoas na noite de sexta-feira (13). Às 22h, o chefe de gabinete Rogério Vanz discursou no palco e anunciou que as obras do Loteamento Esperança "serão retomadas em breve".',
      'A festa terminou à 1h, sem ocorrências policiais registradas.',
    ],
    pins: [{ after: 0, ev: 'ev_rogerio_festa' }],
    keywords: ['festa', 'festa do rio', 'festival', 'praca da matriz', 'praça da matriz', 'discurso', 'palco'],
    snippet: 'Às 22h, o chefe de gabinete Rogério Vanz discursou no palco...',
  },
  {
    id: 'w_cafe',
    site: 'guialocal',
    url: 'guialocal.com/rio-claro-do-oeste/cafe-da-rodoviaria',
    title: 'Café da Rodoviária · ★ 4,3 (57 avaliações)',
    img: 'cafe_rodoviaria',
    body: [
      'Av. Brasil, 12 · ao lado da rodoviária e da linha do trem · aberto das 6h às 20h.',
      'Roberto S. ★★★★☆ "O trem de carga passa todo dia às 15h. Pontual que nem relógio, kkk."',
      'Vera M. ★★★★★ "Dá pra ouvir o sino da Matriz daqui. Pão de queijo quentinho."',
      'Patrícia L. ★★★★★ "Meu cantinho depois do expediente no Instituto. Ninguém incomoda." (há 2 meses)',
    ],
    pins: [{ after: 3, ev: 'ev_cafe_review' }],
    keywords: ['cafe', 'café', 'cafe da rodoviaria', 'café da rodoviária', 'rodoviaria', 'rodoviária', 'cafe rodo', 'café rodô', 'rodo', 'rodô'],
    snippet: 'Av. Brasil, 12 · ao lado da rodoviária e da linha do trem...',
  },
  {
    id: 'w_loteamento',
    site: 'guialocal',
    url: 'guialocal.com/rio-claro-do-oeste/loteamento-esperanca',
    title: 'Loteamento Esperança · ★ 1,2',
    img: 'loteamento',
    body: [
      'Dona Cida ★☆☆☆☆ "Prometeram 48 casas. Tem fundação e mato. Continuo pagando aluguel."',
      'Jair P. ★☆☆☆☆ "Máquina nenhuma desde o ano passado."',
    ],
    pins: [{ after: 0, ev: 'ev_casas_vazias' }],
    keywords: ['loteamento', 'loteamento esperanca', 'loteamento esperança', 'esperanca', 'esperança', 'obras', 'fundacao', 'fundação'],
    snippet: 'Prometeram 48 casas. Tem fundação e mato...',
  },
  {
    id: 'w_cunhados',
    site: 'oesteagora',
    url: 'oesteagora.com.br/social/churrasco-inauguracao-renascer',
    title: 'Coluna Social: churrasco de inauguração do Instituto Renascer',
    date: 'há dois anos',
    img: 'churrasco_cunhados',
    imgCaption: 'Os cunhados Otávio Brandt e Rogério Vanz',
    body: [
      'O delegado Otávio Brandt e o cunhado, Rogério Vanz, comandaram a churrasqueira na inauguração do Instituto Renascer. "Família unida, cidade unida", brincou o delegado.',
    ],
    pins: [{ after: 0, ev: 'ev_cunhado' }],
    keywords: ['brandt', 'otavio brandt', 'otávio brandt', 'cunhado', 'cunhados', 'churrasco', 'inauguracao', 'inauguração', 'coluna social', 'vanz'],
    snippet: 'O delegado Otávio Brandt e o cunhado, Rogério Vanz, comandaram a churrasqueira...',
  },
  {
    id: 'w_marta',
    site: 'oesteagora',
    url: 'oesteagora.com.br/autores/marta-cerutti',
    title: 'Marta Cerutti · Repórter',
    img: 'marta_retrato',
    body: [
      'Repórter investigativa do Oeste Agora há 19 anos. Venceu o Prêmio Catarinense de Jornalismo com a série "Merenda de Papel", que levou à condenação de três servidores.',
    ],
    keywords: ['marta', 'cerutti', 'marta cerutti', 'oeste agora', 'jornalista', 'reporter', 'repórter'],
    snippet: 'Repórter investigativa do Oeste Agora há 19 anos...',
  },
  {
    id: 'w_patricia',
    site: 'conecta',
    url: 'conectapro.com/in/patricia-lunardi',
    title: 'Patrícia Lunardi · Contadora',
    body: ['Contadora (CRC/SC). Experiência: Instituto Renascer (contabilidade, até janeiro), Escritório Lunardi & Filhos.', '"Números não mentem. Pessoas sim."'],
    keywords: ['patricia lunardi', 'patrícia lunardi', 'lunardi', 'contadora'],
    snippet: 'Contadora. Experiência: Instituto Renascer (contabilidade, até janeiro)...',
  },
  {
    id: 'w_valeforte',
    site: 'conecta',
    url: 'conectapro.com/empresa/construtora-vale-forte',
    title: 'Construtora Vale Forte Ltda.',
    body: ['Sócio-administrador: Celso Vale. Fundada há três anos. Obras concluídas: nenhuma registrada.', 'Endereço: sala comercial no centro de Rio Claro do Oeste.'],
    keywords: ['vale forte', 'construtora vale forte', 'celso', 'celso vale'],
    snippet: 'Sócio-administrador: Celso Vale. Obras concluídas: nenhuma registrada.',
  },
];

export const SEARCH_TIPS: Record<string, string> = {
  'nuvem-protecao': 'Nenhuma página encontrada. Para saber quem registrou um endereço de site, use a Consulta de domínio, em Registros.',
  'nuvem-protecao.com.br': 'Nenhuma página encontrada. Para saber quem registrou um endereço de site, use a Consulta de domínio, em Registros.',
  alcides: 'Nada na internet. Pessoas da zona rural costumam aparecer só no Cadastro rural, em Registros.',
  'alcides pertile': 'Nada na internet. Pessoas da zona rural costumam aparecer só no Cadastro rural, em Registros.',
  'qjt': 'Placas se consultam em Registros > Consulta de placa.',
  'olhos do rio': 'Perfil privado. Só quem segue consegue ver.',
  'olhos.do.rio': 'Perfil privado. Só quem segue consegue ver.',
  'sitio': 'Tente o nome da família ou da comunidade. Propriedades rurais aparecem no Cadastro rural, em Registros.',
  'sítio': 'Tente o nome da família ou da comunidade. Propriedades rurais aparecem no Cadastro rural, em Registros.',
};

export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9.@\- ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function search(q: string): { pages: Page[]; tip?: string } {
  const nq = norm(q);
  if (nq.length < 3) return { pages: [] };
  const hits = PAGES.filter((p) =>
    p.keywords.some((k) => {
      const nk = norm(k);
      return nk.length >= 3 && (nq === nk || nq.includes(nk) || (nk.includes(nq) && nq.length >= 5 && nq.split(' ').length > 1));
    }),
  );
  const tip = SEARCH_TIPS[nq] ?? Object.entries(SEARCH_TIPS).find(([k]) => nq.includes(norm(k)))?.[1];
  return { pages: hits, tip: hits.length ? undefined : tip };
}

// Registros públicos
export const PLATES = [
  { plate: 'QJT-0811', car: 'Fiat Uno · vermelho · 2009', owner: 'Maria Bernardi', city: 'Xaxim' },
  { plate: 'QJT-5841', car: 'Picape · branca · 2017', owner: 'Sandro Mattei', city: 'Rio Claro do Oeste' },
  { plate: 'QJT-2861', car: 'Moto 160 cc · preta · 2021', owner: 'Joel Antunes', city: 'Vila Faxinal' },
  { plate: 'QJT-3842', car: 'Sedã · prata · 2015', owner: 'Ana Paula Kunz', city: 'Rio Claro do Oeste' },
  { plate: 'MKS-4410', car: 'Hatch · azul · 2012', owner: 'Rafael Zanin', city: 'Chapecó' },
  { plate: 'RDC-1187', car: 'Caminhonete · verde · 2003', owner: 'Alcides Pertile', city: 'Rio Claro do Oeste' },
  { plate: 'QKA-9023', car: 'SUV · preto · 2022', owner: 'Rogério Vanz', city: 'Rio Claro do Oeste' },
];
export const PLATE_EVIDENCE: Record<string, string> = { 'QJT-5841': 'ev_picape_sandro' };

export const DOMAINS: Record<string, { owner: string; created: string; email: string; ev?: string }> = {
  'nuvem-protecao.com.br': { owner: 'R. Vanz', created: '18/02 (este ano)', email: 'rv.gabinete@mailbr.com', ev: 'ev_dominio_vanz' },
  'oesteagora.com.br': { owner: 'Oeste Agora Comunicação Ltda.', created: '2009', email: 'redacao@oesteagora.com.br' },
  'renascer.org.br': { owner: 'Instituto Renascer', created: 'há dois anos', email: 'contato@renascer.org.br' },
  'nuvem.com': { owner: 'Nuvem Serviços Digitais S.A.', created: '2008', email: 'legal@nuvem.com' },
  'cofre.mail': { owner: 'Cofre Mail (serviço de e-mail privado)', created: '2019', email: 'abuse@cofre.mail' },
  'rioclarodooeste.sc.gov.br': { owner: 'Prefeitura de Rio Claro do Oeste', created: '2001', email: 'ti@rioclarodooeste.sc.gov.br' },
};

export const RURAL = [
  { lote: '12', linha: 'Linha Tigre', nome: 'Família Zanella', area: '18 ha', tel: '—' },
  { lote: '13', linha: 'Linha Tigre', nome: 'Capela São Roque (comunidade)', area: '1 ha', tel: '—' },
  { lote: '14', linha: 'Linha Tigre', nome: 'Sítio Kessler · Irma Kessler (espólio)', area: '12 ha', tel: '—' },
  { lote: '15', linha: 'Linha Tigre', nome: 'Alcides Pertile', area: '22 ha', tel: '(49) 9 9113-1187' },
  { lote: '3', linha: 'Linha Bonita', nome: 'Família Bach', area: '30 ha', tel: '(49) 9 9850-4412' },
  { lote: '7', linha: 'Linha Bonita', nome: 'Celso Vale', area: '40 ha', tel: '(49) 9 9100-7788' },
];

// Mapa (coordenadas do SVG 1000 x 700)
export interface Place {
  id: string;
  name: string;
  x: number;
  y: number;
  info: string;
  kind: 'centro' | 'rio' | 'rural' | 'casa' | 'trem';
  hidden?: boolean; // só aparece depois de descoberto
}
export const PLACES: Place[] = [
  { id: 'praca', name: 'Praça da Matriz', x: 470, y: 380, info: 'Onde acontece a Festa do Rio. A Igreja Matriz fica de frente para a praça. O caixa 24h fica na esquina.', kind: 'centro' },
  { id: 'igreja', name: 'Igreja Matriz', x: 500, y: 345, info: 'O sino bate as horas, das 7h às 21h.', kind: 'centro' },
  { id: 'prefeitura', name: 'Prefeitura', x: 420, y: 340, info: 'Gabinete do prefeito e do chefe de gabinete, Rogério Vanz.', kind: 'centro' },
  { id: 'delegacia', name: 'Delegacia', x: 560, y: 330, info: 'Delegacia de Polícia Civil. Delegado: Otávio Brandt.', kind: 'centro' },
  { id: 'renascer', name: 'Instituto Renascer', x: 395, y: 410, info: 'Sede do Instituto Renascer, numa casa alugada atrás da prefeitura.', kind: 'centro' },
  { id: 'rodoviaria', name: 'Rodoviária', x: 520, y: 470, info: 'Rodoviária, ao lado da linha do trem de carga.', kind: 'trem' },
  { id: 'cafe', name: 'Café da Rodoviária', x: 548, y: 492, info: 'Café ao lado da rodoviária e dos trilhos, a três quadras da Igreja Matriz.', kind: 'trem' },
  { id: 'casa_lena', name: 'Casa da Lena', x: 330, y: 290, info: 'Onde mora Dona Marli com Caio.', kind: 'casa' },
  { id: 'casa_julia', name: 'Casa da Júlia', x: 610, y: 270, info: 'Rua das Araucárias.', kind: 'casa' },
  { id: 'oficina', name: 'Oficina Bortolini', x: 250, y: 470, info: 'Oficina mecânica do Diego.', kind: 'casa' },
  { id: 'loteamento', name: 'Loteamento Esperança', x: 760, y: 560, info: 'Onde as 48 casas deveriam estar. Só há fundações.', kind: 'casa' },
  { id: 'ponte', name: 'Ponte Velha', x: 830, y: 175, info: 'Ligação com as linhas rurais do norte. Dali sai a estrada de chão para a Linha Tigre.', kind: 'rio' },
  { id: 'linha_tigre', name: 'Linha Tigre', x: 900, y: 70, info: 'Comunidade rural, 6 km de estrada de chão depois da Ponte Velha. Capela São Roque.', kind: 'rural' },
  { id: 'sitio', name: 'Sítio Kessler (lote 14)', x: 930, y: 48, info: 'Sítio da família Kessler, fechado desde 2019. Ao lado, a propriedade de Alcides Pertile (lote 15).', kind: 'rural', hidden: true },
];

export const ROUTES: { a: string; b: string; trail?: string; road: string; ev?: string }[] = [
  { a: 'praca', b: 'ponte', trail: '8,1 km pela trilha do rio (cerca de 2h30 a pé)', road: '14,2 km pela estrada', ev: 'ev_trilha' },
  { a: 'ponte', b: 'linha_tigre', road: '6,3 km de estrada de chão' },
  { a: 'praca', b: 'rodoviaria', road: '0,9 km' },
  { a: 'praca', b: 'loteamento', road: '3,4 km' },
  { a: 'praca', b: 'casa_lena', road: '1,8 km' },
  { a: 'praca', b: 'oficina', road: '2,6 km' },
  { a: 'praca', b: 'casa_julia', road: '1,5 km' },
  { a: 'igreja', b: 'cafe', road: '0,6 km (três quadras)' },
];

export const COORDS: { lat: number; lng: number; place: string; label: string; ev?: string }[] = [
  { lat: -26.8123, lng: -52.4017, place: 'sitio', label: 'Linha Tigre, lote 14 · Sítio Kessler', ev: 'ev_coord_sitio' },
  { lat: -26.8655, lng: -52.4322, place: 'praca', label: 'Praça da Matriz' },
  { lat: -26.8391, lng: -52.4096, place: 'ponte', label: 'Ponte Velha' },
];
