export interface Ending {
  id: string;
  title: string;
  tag: string;
  tone: 'good' | 'mixed' | 'bad';
  text: string[];
  lastMessage: { from: string; text: string };
}

export const ENDINGS: Record<string, Ending> = {
  manchete: {
    id: 'manchete',
    title: 'Manchete',
    tag: 'Lena segura e a matéria publicada',
    tone: 'good',
    text: [
      'Às 5:40, um carro sobe a estrada de chão da Linha Tigre com os faróis apagados. O ipê ainda não floresceu, mas a Lena reconhece o motor antes de ver quem dirige. Ela sai da casa do seu Alcides de pijama, descalça, chorando e rindo ao mesmo tempo.',
      'Às 8h, enquanto o delegado Brandt espera um celular que nunca chega, o dossiê está na mesa da Promotoria e na caixa de entrada da Marta Cerutti.',
      'Três semanas depois, o Oeste Agora publica: "O dinheiro das casas que nunca existiram". A assinatura é dupla: Marta Cerutti e Helena Kessler. Rogério Vanz é afastado do cargo e o contrato com a Vale Forte vira processo.',
      'Em setembro, o ipê do sítio floresce. A Lena volta, como prometeu à avó.',
    ],
    lastMessage: { from: 'Lena', text: 'vocês não me conheciam e mesmo assim vieram. obrigada. a matéria é de vocês também 💛' },
  },
  volta: {
    id: 'volta',
    title: 'Volta pra casa',
    tag: 'Lena segura, mas o caso é abafado',
    tone: 'mixed',
    text: [
      'A Lena volta para casa antes do sol nascer. Dona Marli não larga a mão da filha nem para passar o café.',
      'Mas as provas que chegaram não bastam, ou chegaram às mãos erradas. Sem documento, é só acusação, como dizia o professor Anselmo.',
      'O Instituto Renascer publica uma nota falando em "ataques políticos". As obras do Loteamento Esperança "serão retomadas em breve". Elas não são.',
      'A Lena está viva. A matéria, não.',
    ],
    lastMessage: { from: 'Lena', text: 'tô em casa. obrigada por isso. um dia eu termino essa matéria, prometo.' },
  },
  escolta: {
    id: 'escolta',
    title: 'Escolta',
    tag: 'O delegado a leva; as provas somem',
    tone: 'bad',
    text: [
      'O delegado Brandt chega ao sítio às 6h, com uma viatura e um sorriso cansado. "Tua mãe tava preocupada, menina."',
      'No caminho de volta, a viatura para na prefeitura antes de ir para casa. A Lena fica quarenta minutos numa sala com o cunhado do delegado.',
      'Ela volta para casa no fim da manhã. Não quer falar sobre o que conversaram. O notebook dela some do quarto na mesma semana.',
      'O caso é encerrado oficialmente: "a jovem retornou por vontade própria".',
    ],
    lastMessage: { from: 'Lena', text: 'não me procurem mais. por favor. é melhor assim.' },
  },
  sinal: {
    id: 'sinal',
    title: 'Sinal fraco',
    tag: 'Lena segue escondida, sozinha',
    tone: 'bad',
    text: [
      'Quem foi procurar a Lena foi ao lugar errado.',
      'No sítio da Linha Tigre, ela ouve carros passando na estrada de chão e prende a respiração a cada um. Nenhum deles para.',
      'Na terça-feira, o seu Alcides traz a notícia de que uma picape branca andou perguntando por ele no armazém. Naquela noite, a Lena vai embora de novo, a pé, para um lugar que nem o teclado do celular conhece.',
    ],
    lastMessage: { from: 'número desconhecido', text: 'obrigada por tentar. não me procurem mais. eles também estão procurando.' },
  },
  chegaram: {
    id: 'chegaram',
    title: 'Chegaram primeiro',
    tag: 'Lena precisa fugir de novo',
    tone: 'bad',
    text: [
      'Vocês contaram o lugar para a pessoa errada.',
      'Às 4:50, uma picape branca sobe a estrada da Linha Tigre. O cachorro do seu Alcides late antes de qualquer um ver os faróis, e é só por isso que a Lena consegue sair pelos fundos, pelo meio do milharal.',
      'Ninguém se machuca. Mas o sítio da avó deixou de ser seguro, e a Lena sumiu de novo, desta vez sem deixar pista nenhuma.',
    ],
    lastMessage: { from: '+55 49 9 8420-5530', text: 'obrigado pela ajuda ;)' },
  },
};

export const EPILOGUES: Record<string, { title: string; text: string }> = {
  protegida: {
    title: 'Fonte protegida',
    text: 'Patrícia Lunardi depõe na Promotoria, com proteção, e confirma cada linha das planilhas. O nome dela não aparece em lugar nenhum.',
  },
  queimada: {
    title: 'Fonte queimada',
    text: 'O nome da Patrícia circula pela cidade em menos de um dia. Ela perde o emprego no escritório, nega tudo e se muda. O caso perde a única testemunha de dentro.',
  },
  bode: {
    title: 'Bode expiatório',
    text: 'O nome do Diego foi parar onde não devia. Ele passa semanas sendo hostilizado na oficina, até a Lena gravar um vídeo dizendo que ele nunca teve nada a ver com isso.',
  },
  obrigada: {
    title: 'Obrigada',
    text: 'Dona Marli escreve para vocês uma semana depois: "Eu não sei o nome de vocês. Mas sempre que eu fizer cuca de banana, vou separar um pedaço."',
  },
};
