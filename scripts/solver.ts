// Solver do caso: roda o motor do jogo pelo caminho principal e confere se tudo é alcançável.
// Uso: npm run solver
import { initialState, reduce, computeEnding, finalAnswers } from '../src/engine/state';
import type { Action, GameState } from '../src/engine/types';
import { DEDUCTIONS, EVIDENCE, evById } from '../src/case/evidence';
import { CHATS, DMS, EMAILS, NOTES, PHOTOS, POSTS, RECORDINGS, VOICEMAILS, BANK } from '../src/case/phone';
import { PAGES, ROUTES, COORDS, DOMAINS, PLATE_EVIDENCE } from '../src/case/web';
import { NPCS, CALLS } from '../src/case/npc';
import { IMAGES } from '../src/case/images';

let fails = 0;
const ok = (cond: any, msg: string) => {
  if (!cond) {
    fails++;
    console.log('  ✗ ' + msg);
  } else console.log('  ✓ ' + msg);
};

// 1) Fontes de evidência
const sources = new Map<string, string[]>();
const add = (ev: string | undefined, where: string) => {
  if (!ev) return;
  sources.set(ev, [...(sources.get(ev) ?? []), where]);
};
CHATS.forEach((c) => c.msgs.forEach((m) => add(m.pin, 'zapp:' + c.id)));
DMS.forEach((c) => c.msgs.forEach((m) => add(m.pin, 'dm:' + c.id)));
EMAILS.forEach((e) => add(e.pin, 'email:' + e.id));
NOTES.forEach((n) => add(n.pin, 'nota:' + n.id));
PHOTOS.forEach((p) => add(p.pin, 'foto:' + p.id));
POSTS.forEach((p) => add(p.pin, 'post:' + p.id));
RECORDINGS.forEach((r) => add(r.pin, 'gravador:' + r.id));
VOICEMAILS.forEach((v) => add(v.pin, 'caixa:' + v.id));
BANK.items.forEach((b) => add(b.pin, 'banco'));
PAGES.forEach((p) => p.pins?.forEach((x) => add(x.ev, 'web:' + p.id)));
ROUTES.forEach((r) => add(r.ev, 'mapa:rota'));
COORDS.forEach((c) => add(c.ev, 'mapa:coord'));
Object.values(DOMAINS).forEach((d) => add(d.ev, 'registro:dominio'));
Object.values(PLATE_EVIDENCE).forEach((e) => add(e, 'registro:placa'));
NPCS.forEach((n) => n.questions.forEach((q) => add(q.gives, 'npc:' + n.id)));
Object.values(CALLS).forEach((c) => add(c.pin, 'call:' + c.id));
// Evidências produzidas por telas específicas (laboratório, mapa, teclado, lock screen, config, cadastro)
['ev_audio_recuperado', 'ev_placa_parcial', 'ev_fundo_audio', 'ev_planilhas', 'ev_playlist_linha_tigre', 'ev_teclado', 'ev_vizinho_alcides', 'ev_passos', 'ev_ultimo_sinal', 'ev_acesso_prefeitura', 'ev_contrato', 'ev_julia_senha', 'ev_coord_sitio', 'ev_vendedor', 'ev_lena_viva', 'ev_impostor'].forEach((e) =>
  add(e, 'tela'),
);

console.log('\nEvidências');
for (const e of EVIDENCE) ok(sources.has(e.id), `${e.id} tem fonte (${(sources.get(e.id) ?? []).join(', ')})`);
for (const [ev] of sources) ok(!!evById[ev], `fonte aponta para evidência existente: ${ev}`);
console.log('\nDeduções');
for (const d of DEDUCTIONS) for (const r of d.recipes) for (const e of r) ok(!!evById[e], `${d.id} usa ${e}`);
console.log('\nImagens referenciadas');
const imgIds = new Set(IMAGES.map((i) => i.id));
const refs = new Set<string>();
EVIDENCE.forEach((e) => e.img && refs.add(e.img));
PHOTOS.forEach((p) => refs.add(p.img));
POSTS.forEach((p) => refs.add(p.img));
PAGES.forEach((p) => p.img && refs.add(p.img));
CHATS.forEach((c) => c.avatar && refs.add(c.avatar));
NPCS.forEach((n) => n.avatar && refs.add(n.avatar));
['wallpaper_ipe', 'lena_retrato', 'contrato_foto', 'cam_borrada', 'festa_palco'].forEach((x) => refs.add(x));
for (const r of refs) ok(imgIds.has(r), `imagem ${r} está no manifesto`);

// 2) Caminho principal
console.log('\nCaminho principal');
let s: GameState = initialState('TEST', 'h');
const D = (a: Action) => {
  s = reduce(s, a);
};
D({ t: 'join', id: 'h', name: 'Ana' });
D({ t: 'join', id: 'p', name: 'Beto' });
D({ t: 'role', id: 'h', role: 'central' });
D({ t: 'role', id: 'p', role: 'celular' });
D({ t: 'start', difficulty: 'investigador', mode: 'multi' });
const toPlay = () => {
  D({ t: 'advance' });
  if (s.phase === 'theory') {
    D({ t: 'theory', id: 'h', answer: 'x' });
    D({ t: 'theory', id: 'p', answer: 'y' });
  }
  ok(s.phase === 'play', `cap ${s.chapter} em jogo`);
};
const pin = (...evs: string[]) => evs.forEach((ev) => D({ t: 'pin', ev, by: 'Ana' }));
const link = (...evs: string[]) => D({ t: 'link', evs, by: 'Beto' });

toPlay();
D({ t: 'unlock', pin: '0000' });
ok(!s.phone.unlocked, 'PIN errado não desbloqueia');
D({ t: 'unlock', pin: '1403' });
ok(s.phase === 'closing', 'prólogo fecha ao desbloquear');
D({ t: 'advance' });
toPlay();
pin('ev_story_diego', 'ev_visto_2314');
link('ev_story_diego', 'ev_visto_2314');
D({ t: 'flag', key: 'audio_recuperado' });
pin('ev_audio_recuperado', 'ev_mae_diego');
link('ev_mae_diego', 'ev_audio_recuperado');
ok(s.phase === 'closing', 'cap 1 fecha');
D({ t: 'advance' });
toPlay();
pin('ev_passos', 'ev_trilha');
link('ev_passos', 'ev_trilha');
ok(s.toasts.at(-1)?.text.startsWith('Quase'), 'ligação incompleta avisa "quase"');
pin('ev_ultimo_sinal');
link('ev_passos', 'ev_trilha', 'ev_ultimo_sinal');
pin('ev_placa_parcial', 'ev_picape_sandro');
link('ev_placa_parcial', 'ev_picape_sandro', 'ev_vendedor');
pin('ev_sandro_renascer');
link('ev_picape_sandro', 'ev_sandro_renascer');
ok(s.phase === 'closing', 'cap 2 fecha');
D({ t: 'advance' });
toPlay();
D({ t: 'wifi', on: true });
ok(s.phone.rastro === 1, 'Wi-Fi soma rastro');
ok(s.call?.id === 'mae', 'mãe liga quando o Zapp fica online');
D({ t: 'call', act: 'answer' });
D({ t: 'call', act: 'choose', choice: 'falar' });
D({ t: 'call', act: 'close' });
ok(!!s.flags.mae_contatada, 'mãe contatada');
ok(!!s.flags.acesso_remoto, 'acesso remoto aparece no cap 3 com Wi-Fi');
pin('ev_phishing', 'ev_dominio_vanz');
link('ev_phishing', 'ev_dominio_vanz');
pin('ev_contrato', 'ev_planilhas', 'ev_casas_vazias');
link('ev_contrato', 'ev_planilhas', 'ev_casas_vazias');
pin('ev_foto_envelope');
ok(s.phase === 'closing', 'cap 3 fecha');
D({ t: 'advance' });
toPlay();
ok(!!s.flags.lenas, 'duas Lenas aparecem com Wi-Fi no cap 4');
D({ t: 'flag', key: 'cofre_aberto' });
D({ t: 'ask', q: 'dl_avo' });
D({ t: 'ask', q: 'dl_audio' });
D({ t: 'ask', q: 'dl_cofre' });
ok((s.dyn['lena_1187'] ?? []).length > 4, 'respostas chegam ao número real');
D({ t: 'decide', who: 'real' });
ok(!!s.flags.lena_real, 'Lena real escolhida');
ok(s.call?.id === 'delegado', 'delegado liga depois da decisão');
D({ t: 'call', act: 'answer' });
D({ t: 'call', act: 'choose', choice: 'quem' });
D({ t: 'call', act: 'close' });
pin('ev_cunhado', 'ev_caso_encerrado');
link('ev_cunhado', 'ev_caso_encerrado');
ok(s.phase === 'closing', 'cap 4 fecha');
D({ t: 'advance' });
toPlay();
ok(s.phone.wipeLeftMs === 10 * 60_000, `limpeza remota agendada com 10 min (rastro 1): ${s.phone.wipeLeftMs}`);
pin('ev_playlist_linha_tigre', 'ev_vizinho_alcides');
link('ev_playlist_linha_tigre', 'ev_vizinho_alcides');
ok(s.deductions.includes('ded_local'), 'local deduzido');
D({ t: 'pendrive', ev: 'ev_foto_envelope', add: true });
D({ t: 'pendrive', ev: 'ev_planilhas', add: true });
D({ t: 'pendrive', ev: 'ev_contrato', add: true });
D({ t: 'tick', ms: 30_000 });
ok(s.phone.wipeLeftMs === 10 * 60_000 - 30_000, 'contagem regressiva anda');
for (const [q, v] of [
  ['culpado', 'rogerio'],
  ['local', 'sitio'],
  ['busca', 'julia'],
  ['dossie', 'promotoria'],
]) {
  D({ t: 'vote', id: 'h', q, value: v });
  ok(!finalAnswers(s) || q === 'dossie', 'sem unanimidade ainda: ' + q);
  D({ t: 'vote', id: 'p', q, value: v });
}
ok(!!finalAnswers(s), 'votos unânimes');
D({ t: 'finalize' });
ok(s.ending === 'manchete', `final Manchete (veio: ${s.ending})`);
ok(s.epilogues.includes('obrigada'), 'epílogo Obrigada');

// 3) Outros finais
console.log('\nOutros finais');
const v = { culpado: 'rogerio', local: 'sitio', busca: 'julia', dossie: 'promotoria' };
ok(computeEnding({ ...s, pendrive: [] }, v).ending === 'volta', 'sem provas: Volta pra casa');
ok(computeEnding(s, { ...v, busca: 'brandt' }).ending === 'escolta', 'delegado busca: Escolta');
ok(computeEnding(s, { ...v, local: 'chapeco' }).ending === 'sinal', 'local errado: Sinal fraco');
ok(computeEnding({ ...s, flags: { ...s.flags, contou_local_falsa: true } }, v).ending === 'chegaram', 'contou à falsa: Chegaram primeiro');
ok(computeEnding(s, { ...v, culpado: 'diego' }).epilogues.includes('bode'), 'acusar Diego: Bode expiatório');
const sf = { ...s, deductions: [...s.deductions, 'ded_fonte'] };
ok(computeEnding(sf, { ...v, dossie: 'redes', fonte: 'sim' }).epilogues.includes('queimada'), 'fonte nas redes: queimada');
ok(computeEnding(sf, { ...v, fonte: 'nao' }).epilogues.includes('protegida'), 'fonte protegida');

// 4) Limpeza remota
let w = reduce(s, { t: 'reset' });
w = { ...initialState('X', 'h'), started: true, chapter: 5, phase: 'play', phone: { ...w.phone, wipeLeftMs: 1000, wiped: false } };
w = reduce(w, { t: 'tick', ms: 1500 });
ok(w.phone.wiped, 'celular apagado quando a contagem zera');
w = reduce(w, { t: 'pendrive', ev: 'ev_contrato', add: true });
ok(w.pendrive.length === 0, 'não salva no pendrive depois de apagado');

console.log(fails ? `\n${fails} falha(s)` : '\nTudo certo: o caso tem solução.');
process.exit(fails ? 1 : 0);
