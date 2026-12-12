export interface Evidence {
  id: string;
  title: string;
  text: string;
  kind: 'pessoa' | 'lugar' | 'hora' | 'objeto' | 'doc';
  key?: boolean; // prova-chave para o dossiê
  img?: string;
}

const E = (id: string, kind: Evidence['kind'], title: string, text: string, extra: Partial<Evidence> = {}): Evidence => ({
  id,
  kind,
  title,
  text,
  ...extra,
});

export const EVIDENCE: Evidence[] = [
  // Prólogo
  E('ev_vendedor', 'pessoa', 'O vendedor do brique', 'Um homem de boné vendeu o celular por R$ 250 e foi embora numa picape branca.'),
  E('ev_cartaz', 'pessoa', 'Lena está desaparecida', 'Helena Kessler, 22, sumiu na sexta (13/03), por volta das 23h, durante a Festa do Rio.', { img: 'lena_retrato' }),
  E('ev_obituario', 'pessoa', 'Vó Irma', 'Irma Kessler nasceu em 14/03/1941 e viveu no sítio da família, na Linha Tigre, onde plantou um ipê-amarelo.', { img: 'irma_obituario' }),
  E('ev_julia_senha', 'objeto', 'Recado da Júlia', 'Júlia escreveu para o celular: a senha da Lena é o aniversário da vó Irma.'),
  // Capítulo 1
  E('ev_visto_2314', 'hora', 'Última mensagem: 23:14', 'A última mensagem enviada pela Lena foi às 23:14 de sexta, para a Júlia, ainda em Rio Claro.'),
  E('ev_msg_apagada', 'hora', 'Mensagem apagada às 23:05', 'Na conversa com a Júlia, uma mensagem de áudio das 23:05 foi apagada.'),
  E('ev_audio_recuperado', 'doc', 'Áudio recuperado (23:05)', '"Ju, se alguém perguntar, diz que eu fui embora com o Diego. Eu não fui. Não confia em ninguém da prefeitura."', { key: true }),
  E('ev_mae_diego', 'pessoa', 'A mãe acusa o Diego', 'Dona Marli tem certeza de que "aquele guri, o Diego" fez alguma coisa com a filha.'),
  E('ev_briga_diego', 'pessoa', 'Briga com o Diego', 'Na semana do sumiço, Diego cobrou: "quem é esse cara que te liga às 23h?"'),
  E('ev_story_diego', 'hora', 'Stories do Diego na sexta', 'Diego postou stories no Posto Trevo, em Vila Faxinal (40 km), das 22:31 à 01:10.', { img: 'diego_story' }),
  E('ev_julia_mentiu', 'pessoa', 'Júlia mentiu para a polícia', 'A pedido da Lena, Júlia disse à polícia que ela tinha ido embora com o Diego.'),
  E('ev_caso_encerrado', 'doc', 'Caso tratado como fuga', 'Em 19/03, o delegado Otávio Brandt disse que Lena saiu por vontade própria, "possivelmente com o ex-namorado".'),
  E('ev_dm_festa', 'hora', '"Ele vai estar na festa"', '@olhos.do.rio avisou às 21:58 da sexta: "Ele vai estar na festa. Cuidado."'),
  E('ev_credencial', 'doc', 'Credencial atrás do palco', 'A prefeitura credenciou Lena como fotógrafa da Festa do Rio, com acesso à área atrás do palco.'),
  E('ev_fonte_diego', 'pessoa', 'Ligações da "fonte"', 'Diego conta que a Lena recebia ligações tarde da noite de alguém que ela chamava de "a fonte".'),
  E('ev_nota_ipe', 'lugar', '"Se der ruim"', 'Nota da Lena, só no aparelho: "se der ruim: onde o ipê floresce."'),
  E('ev_audio_vo', 'lugar', 'Áudio da vó Irma', 'Gravação de 2018: "quando o ipê florescer, tu vem me ver no sítio, Lena?"'),
  // Capítulo 2
  E('ev_passos', 'hora', '11.200 passos', 'Entre 23:20 e 02:09, o celular contou 11.200 passos (8,1 km), em ritmo de caminhada.'),
  E('ev_ultimo_sinal', 'lugar', 'Último sinal: Ponte Velha', 'O último registro de localização do celular foi na Ponte Velha, às 02:09.', { img: 'ponte_velha' }),
  E('ev_trilha', 'lugar', 'Trilha do rio: 8,1 km', 'Da Praça da Matriz até a Ponte Velha são 8,1 km pela trilha do rio e 14,2 km pela estrada.'),
  E('ev_saque', 'hora', 'Saque de R$ 600 às 22:58', 'Lena sacou R$ 600 num caixa eletrônico da praça às 22:58, 18 minutos depois da foto atrás do palco.'),
  E('ev_placa_parcial', 'objeto', 'Placa parcial: QJT-?8?1', 'Tratada no laboratório, a foto das 22:40 mostra três homens, um entregando algo, e uma picape branca de placa QJT-?8?1.', { img: 'cam_borrada' }),
  E('ev_picape_sandro', 'pessoa', 'Picape QJT-5841', 'A picape branca QJT-5841 está no nome de Sandro Mattei, de Rio Claro do Oeste.'),
  E('ev_picape_festa', 'objeto', 'A picape atrás do palco', 'Júlia lembra de uma picape branca atrás do palco. A Lena ficou olhando para ela antes de pedir para ir embora.'),
  E('ev_sandro_renascer', 'pessoa', 'Sandro trabalha no Renascer', 'Sandro Mattei é motorista do Instituto Renascer, presidido por Rogério Vanz.'),
  // Capítulo 3
  E('ev_phishing', 'doc', 'E-mail falso da Nuvem', 'Em 20/02, Lena clicou num e-mail falso de "nuvem-protecao.com.br" e digitou a senha da conta.'),
  E('ev_dominio_vanz', 'doc', 'Dono do domínio: R. Vanz', 'O domínio nuvem-protecao.com.br foi registrado em 18/02 por "R. Vanz".', { key: true }),
  E('ev_acesso_prefeitura', 'lugar', 'Acesso remoto da prefeitura', 'A conta Nuvem da Lena está sendo acessada a partir da rede da Prefeitura de Rio Claro do Oeste.'),
  E('ev_contrato', 'doc', 'Contrato com a Vale Forte', 'Contrato do Instituto Renascer com a Construtora Vale Forte: 48 casas, R$ 4,3 milhões, assinado por Rogério Vanz.', { key: true, img: 'contrato_foto' }),
  E('ev_planilhas', 'doc', 'Planilhas do Renascer', 'Seis pagamentos à Vale Forte somam R$ 4,3 milhões. Casas entregues: 0. Três notas fiscais têm a mesma data e numeração seguida.', { key: true }),
  E('ev_casas_vazias', 'lugar', 'Loteamento Esperança vazio', 'Post da Lena: no Loteamento Esperança só há fundações. "Cadê as 48 casas?"', { img: 'loteamento' }),
  E('ev_promessa_casas', 'doc', 'A promessa das 48 casas', 'Há um ano, o Instituto Renascer anunciou 48 casas com a Vale Forte, com entrega em 8 meses.', { img: 'rogerio_cheque' }),
  E('ev_foto_envelope', 'objeto', 'Foto nítida: o envelope', 'Original na Nuvem da foto das 22:40: Rogério Vanz entrega um envelope a Sandro; um homem de colete da construtora observa.', { key: true, img: 'nuvem_envelope' }),
  E('ev_rogerio_festa', 'pessoa', 'Rogério na festa', 'Rogério Vanz discursou na Festa do Rio às 22h, segundo o Oeste Agora.'),
  E('ev_fundo_audio', 'lugar', 'Sons de fundo da entrevista', 'Na entrevista de 10/03, ao fundo: o sino da Matriz batendo 15h e um trem de carga passando.'),
  E('ev_cafe_review', 'pessoa', 'Avaliação de "Patrícia L."', 'No Café da Rodoviária, "Patrícia L." escreveu: "meu cantinho depois do expediente no Instituto".', { img: 'cafe_rodoviaria' }),
  E('ev_recado_fonte', 'doc', 'Recado da fonte', 'Caixa postal (12/03), número privado: "Sou eu, das planilhas... toma cuidado com a tua conta da Nuvem."'),
  E('ev_marta', 'pessoa', 'Marta quer publicar', 'A jornalista Marta Cerutti respondeu à Lena: "Se tiver as planilhas, eu publico. Não manda nada pela Nuvem."', { img: 'marta_retrato' }),
  // Capítulo 4
  E('ev_lena_viva', 'pessoa', 'A Lena está viva', 'O número com final 1187 respondeu o que só a Lena saberia. Ela está escondida e com medo.'),
  E('ev_impostor', 'pessoa', 'O final 5530 é um impostor', 'Quem escreve do final 5530 acerta o que está na Nuvem da Lena, mas não sabe o que nunca foi para lá.'),
  E('ev_cunhado', 'pessoa', 'Delegado é cunhado do Vanz', 'O delegado Otávio Brandt é cunhado de Rogério Vanz.', { img: 'churrasco_cunhados' }),
  E('ev_ligacao_delegado', 'hora', 'O delegado quer o celular', 'O delegado Brandt ligou exigindo o aparelho e não quis dizer quem contou que ele estava com vocês.'),
  // Capítulo 5
  E('ev_playlist_linha_tigre', 'lugar', 'A playlist diz LINHA TIGRE', 'Na ordem em que foram adicionadas, as iniciais das músicas de "pra quando eu sumir" formam LINHA TIGRE.'),
  E('ev_teclado', 'lugar', 'O teclado lembra', 'O teclado aprendeu palavras que a Lena digitou e apagou: "sítio", "Alcides", "Linha Tigre".'),
  E('ev_coord_sitio', 'lugar', 'Coordenadas do sítio', 'A foto original "sítio da vó" foi tirada em -26.8123, -52.4017: Linha Tigre, lote 14.', { img: 'sitio_vo' }),
  E('ev_vizinho_alcides', 'pessoa', 'O vizinho Alcides', 'Cadastro rural: o Sítio Kessler (lote 14, Linha Tigre) faz divisa com Alcides Pertile, telefone com final 1187.'),
  E('ev_mae_sitio', 'lugar', 'O sítio fechado', 'Dona Marli: o sítio da Linha Tigre está fechado desde 2019; o seu Alcides cuida das vacas do lado.'),
];

export const evById: Record<string, Evidence> = Object.fromEntries(EVIDENCE.map((e) => [e.id, e]));
export const KEY_EVIDENCE = EVIDENCE.filter((e) => e.key).map((e) => e.id);
export const SOURCE_EVIDENCE = ['ev_cafe_review', 'ev_recado_fonte'];

export interface Deduction {
  id: string;
  chapter: number;
  gate?: boolean;
  title: string;
  text: string;
  recipes: string[][];
}

const pairs = (pool: string[]) => {
  const out: string[][] = [];
  for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) out.push([pool[i], pool[j]]);
  return out;
};

export const DEDUCTIONS: Deduction[] = [
  {
    id: 'ded_diego_alibi',
    chapter: 1,
    gate: true,
    title: 'Diego não estava com ela',
    text: 'Diego postou stories a 40 km dali, das 22:31 à 01:10. A Lena ficou online em Rio Claro até 23:14.',
    recipes: [['ev_story_diego', 'ev_visto_2314'], ['ev_story_diego', 'ev_msg_apagada']],
  },
  {
    id: 'ded_despiste',
    chapter: 1,
    gate: true,
    title: 'A pista do Diego foi plantada',
    text: 'A própria Lena pediu que a Júlia dissesse que ela fugiu com o Diego. Ela queria despistar alguém, e esse alguém é da prefeitura.',
    recipes: [
      ['ev_audio_recuperado', 'ev_mae_diego'],
      ['ev_audio_recuperado', 'ev_caso_encerrado'],
      ['ev_audio_recuperado', 'ev_julia_mentiu'],
      ['ev_audio_recuperado', 'ev_briga_diego'],
    ],
  },
  {
    id: 'ded_medo',
    chapter: 1,
    title: 'Ela foi à festa sabendo do perigo',
    text: 'A fonte avisou que "ele" estaria na festa, e a Lena tinha credencial para ficar atrás do palco.',
    recipes: [['ev_dm_festa', 'ev_credencial']],
  },
  {
    id: 'ded_a_pe',
    chapter: 2,
    gate: true,
    title: 'Ela saiu a pé pela trilha do rio',
    text: '11.200 passos (8,1 km) entre 23:20 e 02:09 batem com a trilha do rio da Praça até a Ponte Velha, onde o celular deu o último sinal. Ninguém a levou de carro.',
    recipes: [['ev_passos', 'ev_trilha', 'ev_ultimo_sinal']],
  },
  {
    id: 'ded_picape',
    chapter: 2,
    gate: true,
    title: 'O vendedor é Sandro Mattei',
    text: 'A picape branca atrás do palco é de Sandro Mattei: o mesmo homem de boné que vendeu o celular no brique.',
    recipes: [
      ['ev_placa_parcial', 'ev_picape_sandro', 'ev_vendedor'],
      ['ev_placa_parcial', 'ev_picape_sandro', 'ev_picape_festa'],
    ],
  },
  {
    id: 'ded_sandro_renascer',
    chapter: 2,
    gate: true,
    title: 'O celular passou pelo Instituto Renascer',
    text: 'Sandro é motorista do Instituto Renascer, presidido por Rogério Vanz. Alguém do Renascer queria esse celular.',
    recipes: [['ev_picape_sandro', 'ev_sandro_renascer']],
  },
  {
    id: 'ded_fuga',
    chapter: 2,
    title: 'Ela decidiu sumir em 18 minutos',
    text: 'A foto atrás do palco é das 22:40; o saque, das 22:58; o áudio para a Júlia, das 23:05. Ela viu algo e fugiu.',
    recipes: [['ev_saque', 'ev_audio_recuperado'], ['ev_saque', 'ev_placa_parcial']],
  },
  {
    id: 'ded_desvio',
    chapter: 3,
    gate: true,
    title: 'O desvio do Renascer',
    text: 'O Instituto pagou R$ 4,3 milhões à Vale Forte por 48 casas. No Loteamento Esperança só há fundações. Era essa a matéria da Lena.',
    recipes: [
      ['ev_contrato', 'ev_planilhas', 'ev_casas_vazias'],
      ['ev_promessa_casas', 'ev_planilhas', 'ev_casas_vazias'],
    ],
  },
  {
    id: 'ded_conta',
    chapter: 3,
    gate: true,
    title: 'Rogério entrou na Nuvem da Lena',
    text: 'O e-mail falso que roubou a senha da Lena veio de um domínio registrado por "R. Vanz". Ele vê as fotos e a localização dela.',
    recipes: [['ev_phishing', 'ev_dominio_vanz'], ['ev_phishing', 'ev_acesso_prefeitura']],
  },
  {
    id: 'ded_flagrante',
    chapter: 3,
    title: 'O envelope atrás do palco',
    text: 'Rogério discursou às 22h e, às 22:40, estava atrás do palco entregando um envelope ao Sandro, na frente de alguém da construtora.',
    recipes: [['ev_foto_envelope', 'ev_rogerio_festa'], ['ev_foto_envelope', 'ev_sandro_renascer']],
  },
  {
    id: 'ded_fonte',
    chapter: 3,
    title: 'A fonte é Patrícia Lunardi',
    text: 'A entrevista foi gravada no Café da Rodoviária, onde "Patrícia L.", ex-contadora do Renascer, vai depois do expediente. Ela é @olhos.do.rio.',
    recipes: [['ev_fundo_audio', 'ev_cafe_review']],
  },
  {
    id: 'ded_delegado',
    chapter: 4,
    gate: true,
    title: 'O delegado protege o cunhado',
    text: 'Otávio Brandt encerrou o caso como fuga e quer o celular de volta. Ele é cunhado de Rogério Vanz.',
    recipes: [['ev_cunhado', 'ev_caso_encerrado'], ['ev_cunhado', 'ev_ligacao_delegado']],
  },
  {
    id: 'ded_local',
    chapter: 5,
    gate: true,
    title: 'Ela está no sítio da avó',
    text: 'A Lena está escondida no sítio da vó Irma, na Linha Tigre, a 6 km da Ponte Velha, com a ajuda do vizinho Alcides.',
    recipes: [
      ...pairs(['ev_playlist_linha_tigre', 'ev_teclado', 'ev_coord_sitio', 'ev_vizinho_alcides', 'ev_mae_sitio']),
      ['ev_nota_ipe', 'ev_obituario'],
      ['ev_audio_vo', 'ev_nota_ipe'],
    ],
  },
];

export const dedById: Record<string, Deduction> = Object.fromEntries(DEDUCTIONS.map((d) => [d.id, d]));
