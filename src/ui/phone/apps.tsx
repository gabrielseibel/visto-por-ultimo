import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { Avatar, buzz, dispatch, Img, myName, PinBtn } from '../common';
import {
  AGENDA, ALBUMS, BACKUP_CODE, BANK, BANK_PIN, CHATS, CONTACTS, DMS, EMAILS, HISTORY, KEYBOARD_SECRET, KEYBOARD_WORDS, NOTES, PHOTOS,
  PLAYLISTS, POSTS, RECENT_CALLS, RECORDINGS, STEPS_1303, STORIES, VAULT_CODE, VAULT_FILES, VOICEMAILS, type Msg, type Photo,
} from '../../case/phone';
import { DL_QUESTIONS, LENA_FAKE, LENA_REAL } from '../../case/npc';
import { speak } from '../audio';

export interface AppProps {
  s: GameState;
  back: () => void;
}

function Header({ title, back, right }: { title: string; back: () => void; right?: any }) {
  return (
    <div class="app-head">
      <button class="back" onClick={back} aria-label="Voltar">
        ‹
      </button>
      <div class="app-title">{title}</div>
      <div class="app-right">{right}</div>
    </div>
  );
}

const NoNet = ({ text }: { text?: string }) => <div class="nonet">📶 {text ?? 'Sem conexão. Ligue o Wi-Fi em Configurações para carregar.'}</div>;

// ---------------- Zapp ----------------
function Bubble({ m }: { m: Msg }) {
  const [open, setOpen] = useState(false);
  if (m.from === 'day') return <div class="day-sep">{m.text}</div>;
  return (
    <div class={'bubble ' + (m.from === 'me' ? 'me' : 'them') + (m.deleted ? ' deleted' : '')}>
      {m.author && <div class="author">{m.author}</div>}
      {m.deleted && <span>🚫 Esta mensagem foi apagada</span>}
      {m.img && <Img id={m.img} class="bubble-img" />}
      {m.audio && (
        <div class="audio-msg">
          <button
            class="play"
            onClick={() => {
              setOpen(!open);
              if (!open) speak(m.audio!.transcript, m.from === 'me' ? 1.1 : 0.95);
            }}
          >
            {open ? '⏸' : '▶'}
          </button>
          <div class="wave">{'▁▂▄▆▃▅▂▆▄▂▅▃▁▄▆▂'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
          <span class="dur">{m.audio.dur}</span>
          {open && <div class="transcript">“{m.audio.transcript}”</div>}
        </div>
      )}
      {m.text && <span>{m.text}</span>}
      <div class="meta">
        {m.time}
        {m.from === 'me' && !m.deleted ? ' ✓✓' : ''}
      </div>
      {m.pin && <PinBtn ev={m.pin} small />}
    </div>
  );
}

function ChatView({ s, chatId, back }: { s: GameState; chatId: string; back: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const isLena = chatId === LENA_REAL.id || chatId === LENA_FAKE.id;
  const chat = CHATS.find((c) => c.id === chatId);
  const dyn = s.dyn[chatId] ?? [];
  const extra = chatId === 'mae' ? s.dyn['zapp_mae'] ?? [] : [];
  const lines = [...dyn, ...extra];
  useEffect(() => {
    ref.current?.scrollTo(0, 1e6);
  }, [lines.length, chatId]);
  const name = chat?.name ?? (chatId === LENA_REAL.id ? LENA_REAL.name : LENA_FAKE.name);
  const qs = isLena && !s.flags.lena_decidida ? DL_QUESTIONS.filter((q) => !s.asked.includes(q.id) && (!q.req || q.req(s))) : [];
  const canTell = chatId === LENA_FAKE.id && s.flags.falsa_pediu && !s.flags.contou_local_falsa && s.deductions.includes('ded_local');
  return (
    <div class="app zapp-chat">
      <div class="app-head zapp-head">
        <button class="back" onClick={back}>
          ‹
        </button>
        <Avatar img={chat?.avatar} initials={chat?.initials ?? (isLena ? '?' : name[0])} color={chat?.color ?? '#5d6d7e'} size={34} />
        <div class="zh-name">
          <b>{name}</b>
          <small>{isLena ? (s.phone.wifi ? 'online' : 'aguardando conexão') : chat?.group ? 'Bia, Rafa, você e mais 21' : 'toque para dados do contato'}</small>
        </div>
      </div>
      <div class="chat-scroll" ref={ref}>
        {chat?.msgs.map((m, i) => <Bubble key={i} m={m} />)}
        {extra.length > 0 && <div class="day-sep">Hoje</div>}
        {isLena && <div class="day-sep">Hoje</div>}
        {lines.map((l, i) => (
          <div key={'d' + i} class={'bubble ' + (l.from === 'me' ? 'me' : 'them')}>
            <span>{l.text}</span>
            <div class="meta">{l.time ?? 'agora'}</div>
          </div>
        ))}
      </div>
      {isLena && !s.flags.lena_decidida && (
        <div class="chips">
          {!s.phone.wifi ? (
            <NoNet text="Sem conexão: ligue o Wi-Fi para enviar." />
          ) : (
            <>
              <div class="chips-note">Perguntas vão para os dois números. A decisão final é tomada na mesa (Conversas).</div>
              {qs.map((q) => (
                <button key={q.id} class="chip" onClick={() => dispatch({ t: 'ask', q: q.id })}>
                  {q.text}
                </button>
              ))}
              {qs.length === 0 && <div class="chips-note">Sem novas perguntas por enquanto. Descubram mais coisas para perguntar.</div>}
            </>
          )}
        </div>
      )}
      {canTell && (
        <div class="chips">
          <button class="chip danger" onClick={() => dispatch({ t: 'tellFake' })}>
            Contar onde achamos que ela está
          </button>
        </div>
      )}
    </div>
  );
}

export function Zapp({ s, back }: AppProps) {
  const [chat, setChat] = useState<string | null>(null);
  if (chat) return <ChatView s={s} chatId={chat} back={() => setChat(null)} />;
  const lenas = [LENA_REAL, LENA_FAKE].filter((l) => s.dyn[l.id]?.length);
  const preview = (c: (typeof CHATS)[number]) => {
    const last = [...c.msgs].reverse().find((m) => m.from !== 'day');
    if (c.id === 'mae' && s.dyn['zapp_mae']?.length) return s.dyn['zapp_mae'].at(-1)!.text;
    return last?.deleted ? '🚫 mensagem apagada' : last?.audio ? '🎤 Áudio' : last?.text ?? '';
  };
  return (
    <div class="app zapp">
      <Header title="Zapp" back={back} />
      <div class="list">
        {lenas.map((l) => (
          <button key={l.id} class="row" onClick={() => setChat(l.id)}>
            <Avatar initials="?" color="#7f8c8d" />
            <div class="row-main">
              <b>{l.name}</b>
              <small>{s.dyn[l.id].at(-1)?.text}</small>
            </div>
            <span class="badge">novo</span>
          </button>
        ))}
        {CHATS.map((c) => (
          <button key={c.id} class="row" onClick={() => setChat(c.id)}>
            <Avatar img={c.avatar} initials={c.initials} color={c.color} />
            <div class="row-main">
              <b>{c.name}</b>
              <small>{preview(c)}</small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Telefone ----------------
export function Telefone({ s, back }: AppProps) {
  const [tab, setTab] = useState<'rec' | 'cont' | 'cx' | 'tec'>('rec');
  const [num, setNum] = useState('');
  const [vm, setVm] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  return (
    <div class="app">
      <Header title="Telefone" back={back} />
      <div class="tabs">
        {(
          [
            ['rec', 'Recentes'],
            ['cont', 'Contatos'],
            ['cx', 'Caixa postal'],
            ['tec', 'Teclado'],
          ] as const
        ).map(([k, n]) => (
          <button key={k} class={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
            {n}
          </button>
        ))}
      </div>
      {tab === 'rec' && (
        <div class="list">
          {RECENT_CALLS.map((c, i) => (
            <div key={i} class="row">
              <span class="call-ic missed">↙</span>
              <div class="row-main">
                <b class="missed">
                  {c.who} {c.n > 1 ? `(${c.n})` : ''}
                </b>
                <small>Chamada perdida · {c.when}</small>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === 'cont' && (
        <div class="list">
          {CONTACTS.map((c) => (
            <div key={c.name} class="row">
              <Avatar initials={c.name[0]} color="#5b7083" size={34} />
              <div class="row-main">
                <b>{c.name}</b>
                <small>{c.number}</small>
              </div>
            </div>
          ))}
        </div>
      )}
      {tab === 'cx' && (
        <div class="list">
          {VOICEMAILS.map((v) => (
            <div key={v.id} class="row col">
              <button
                class="row-btn"
                onClick={() => {
                  setVm(vm === v.id ? null : v.id);
                  if (vm !== v.id) speak(v.transcript);
                }}
              >
                <span>{vm === v.id ? '⏸' : '▶'}</span>
                <div class="row-main">
                  <b>{v.who}</b>
                  <small>
                    {v.when} · {v.dur}
                  </small>
                </div>
              </button>
              {vm === v.id && (
                <div class="transcript box">
                  “{v.transcript}”{v.pin && <PinBtn ev={v.pin} small />}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {tab === 'tec' && (
        <div class="dialer">
          <div class="dial-num">{num || ' '}</div>
          <div class="dial-grid">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((k) => (
              <button key={k} onClick={() => setNum((n) => (n + k).slice(0, 15))}>
                {k}
              </button>
            ))}
          </div>
          <div class="dial-actions">
            <button class="del" onClick={() => setNum((n) => n.slice(0, -1))}>
              ⌫
            </button>
            <button
              class="call-go"
              onClick={() => {
                if (num === '190' || num === '197') dispatch({ t: 'call', act: 'start', choice: 'policia' });
                else setMsg('Sem chip. Ligações comuns não funcionam neste aparelho.');
                setNum('');
              }}
            >
              📞
            </button>
          </div>
          {msg && <div class="hint-line">{msg}</div>}
          <div class="hint-line small">Chamada de emergência disponível: 190</div>
        </div>
      )}
    </div>
  );
}

// ---------------- Retrato ----------------
export function Retrato({ s, back }: AppProps) {
  const [tab, setTab] = useState<'posts' | 'stories' | 'dm'>('posts');
  const [post, setPost] = useState<string | null>(null);
  const [dm, setDm] = useState<string | null>(null);
  const p = POSTS.find((x) => x.id === post);
  if (p)
    return (
      <div class="app retrato">
        <Header title="Publicação" back={() => setPost(null)} />
        <div class="scroll">
          <div class="post-head">
            <Avatar img="lena_retrato" size={30} /> <b>lena.kessler.foto</b>
          </div>
          <Img id={p.img} class="post-img" />
          <div class="post-body">
            <div>❤️ {p.likes} curtidas</div>
            <p>
              <b>lena.kessler.foto</b> {p.caption}
            </p>
            {p.comments?.map((c, i) => (
              <p key={i} class="comment">
                <b>{c.who}</b> {c.text}
              </p>
            ))}
            <small class="muted">{p.date}</small>
            {p.pin && <PinBtn ev={p.pin} />}
          </div>
        </div>
      </div>
    );
  const d = DMS.find((x) => x.id === dm);
  if (d)
    return (
      <div class="app zapp-chat">
        <Header title={d.name} back={() => setDm(null)} />
        <div class="chat-scroll">
          {d.msgs.map((m, i) => (
            <Bubble key={i} m={m} />
          ))}
        </div>
      </div>
    );
  return (
    <div class="app retrato">
      <Header title="lena.kessler.foto" back={back} />
      <div class="scroll">
        <div class="profile">
          <Avatar img="lena_retrato" size={72} />
          <div class="pstats">
            <div>
              <b>{POSTS.length}</b>
              <small>posts</small>
            </div>
            <div>
              <b>1.204</b>
              <small>seguidores</small>
            </div>
            <div>
              <b>388</b>
              <small>seguindo</small>
            </div>
          </div>
        </div>
        <div class="bio">
          <b>Lena Kessler</b>
          <br />
          📸 fotografia · jornalismo (7ª fase)
          <br />
          Rio Claro do Oeste · SC
        </div>
        <div class="tabs">
          <button class={tab === 'posts' ? 'on' : ''} onClick={() => setTab('posts')}>
            Posts
          </button>
          <button class={tab === 'stories' ? 'on' : ''} onClick={() => setTab('stories')}>
            Arquivados
          </button>
          <button class={tab === 'dm' ? 'on' : ''} onClick={() => setTab('dm')}>
            Mensagens
          </button>
        </div>
        {tab === 'posts' && (
          <div class="grid3">
            {POSTS.map((x) => (
              <Img key={x.id} id={x.img} class="tile" onClick={() => setPost(x.id)} />
            ))}
          </div>
        )}
        {tab === 'stories' &&
          STORIES.map((st) => (
            <div key={st.id} class="story">
              <Img id={st.img} class="story-img" />
              <div class="story-cap">
                <b>{st.caption}</b>
                <small>{st.date}</small>
              </div>
            </div>
          ))}
        {tab === 'dm' && (
          <div class="list">
            {DMS.map((x) => (
              <button key={x.id} class="row" onClick={() => setDm(x.id)}>
                <Avatar initials={x.name[1].toUpperCase()} color={x.id === 'olhos' ? '#2f6f73' : '#b55d8c'} />
                <div class="row-main">
                  <b>{x.name}</b>
                  <small>{[...x.msgs].reverse().find((m) => m.from !== 'day')?.text}</small>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- Galeria e Câmera ----------------
function PhotoView({ s, p, back }: { s: GameState; p: Photo; back: () => void }) {
  return (
    <div class="app photo-view">
      <Header title={p.id} back={back} />
      <div class="pv-body">
        <Img id={p.img} class="pv-img" fit="contain" />
        <div class="pv-info">
          <b>{p.when}</b>
          {p.info && <small>{p.info}</small>}
          <div class="pv-actions">
            {p.pin && <PinBtn ev={p.pin} />}
            {p.lab &&
              (s.flags.lab_foto ? (
                <span class="sent">🔬 Enviada ao laboratório</span>
              ) : (
                <button
                  class="btn-lab"
                  onClick={() => {
                    dispatch({ t: 'flag', key: 'lab_foto' });
                    dispatch({ t: 'toast', text: `🔬 ${myName()} enviou a foto IMG_2240 ao laboratório.` });
                  }}
                >
                  🔬 Enviar ao laboratório
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Galeria({ s, back }: AppProps) {
  const [album, setAlbum] = useState<Photo['album']>('camera');
  const [photo, setPhoto] = useState<Photo | null>(null);
  if (photo) return <PhotoView s={s} p={photo} back={() => setPhoto(null)} />;
  const list = PHOTOS.filter((p) => p.album === album);
  return (
    <div class="app">
      <Header title="Galeria" back={back} />
      <div class="tabs scroll-x">
        {ALBUMS.map((a) => (
          <button key={a.id} class={album === a.id ? 'on' : ''} onClick={() => setAlbum(a.id)}>
            {a.id === 'nuvem' ? '☁️ ' : ''}
            {a.name}
          </button>
        ))}
      </div>
      {album === 'nuvem' && !s.phone.wifi ? (
        <NoNet text="As fotos da Nuvem só aparecem com o Wi-Fi ligado." />
      ) : (
        <div class="grid3 pad">
          {list.map((p) => (
            <button key={p.id} class="tile-btn" onClick={() => setPhoto(p)}>
              <Img id={p.img} class={'tile' + (p.img === 'cam_borrada' ? ' blurred' : '')} />
              <small>{p.when.split(',')[0]}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Camera({ s, back }: AppProps) {
  const [view, setView] = useState(false);
  if (view) return <PhotoView s={s} p={PHOTOS[0]} back={() => setView(false)} />;
  return (
    <div class="app camera">
      <div class="viewfinder">
        <div class="vf-grid" />
        <div class="vf-text">Câmera traseira</div>
      </div>
      <div class="cam-bar">
        <button class="cam-thumb" onClick={() => setView(true)}>
          <Img id="cam_borrada" class="tile blurred" />
        </button>
        <button class="shutter" onClick={() => buzz(30)} aria-label="Fotografar" />
        <button class="back-cam" onClick={back}>
          ✕
        </button>
      </div>
    </div>
  );
}

// ---------------- Saúde ----------------
export function Saude({ back }: AppProps) {
  const max = Math.max(...STEPS_1303.map((x) => x.v));
  return (
    <div class="app saude">
      <Header title="Saúde" back={back} />
      <div class="scroll pad">
        <div class="card">
          <small class="muted">Sexta, 13 de março</small>
          <div class="big">14.870 passos</div>
          <small>10,7 km no dia</small>
        </div>
        <div class="card">
          <b>Passos por hora</b>
          <div class="bars">
            {STEPS_1303.map((x) => (
              <div key={x.h} class="bar-col">
                <div class={'bar' + (['23h', '00h', '01h', '02h'].includes(x.h) ? ' hl' : '')} style={{ height: (x.v / max) * 100 + '%' }} />
                <small>{x.h}</small>
              </div>
            ))}
          </div>
        </div>
        <div class="card hl-card">
          <b>Atividade detectada</b>
          <div>23:20 – 02:09 · Caminhada</div>
          <div class="big">11.200 passos · 8,1 km</div>
          <small>Ritmo médio: 4,6 km/h · sem pausas longas</small>
          <PinBtn ev="ev_passos" />
        </div>
      </div>
    </div>
  );
}

// ---------------- Mapas ----------------
export function Mapas({ s, back }: AppProps) {
  return (
    <div class="app mapas">
      <Header title="Mapas" back={back} />
      <div class="scroll pad">
        <div class="mini-map">
          <svg viewBox="0 0 300 160">
            <rect width="300" height="160" fill="#e8efe3" />
            <path d="M0 120 C 80 110, 120 90, 160 80 S 250 40, 300 20" stroke="#7fb3d5" stroke-width="12" fill="none" />
            <circle cx="120" cy="96" r="6" fill="#e74c3c" />
            <circle cx="262" cy="38" r="6" fill="#2c3e50" />
            <text x="96" y="122" font-size="10" fill="#333">Praça</text>
            <text x="232" y="62" font-size="10" fill="#333">Ponte Velha</text>
            <path d="M120 96 C 170 90, 210 60, 262 38" stroke="#e74c3c" stroke-width="2" stroke-dasharray="4 4" fill="none" />
            <text x="150" y="70" font-size="9" fill="#c0392b">?</text>
          </svg>
        </div>
        <div class="card">
          <b>Linha do tempo · sexta, 13/03</b>
          <ul class="timeline">
            <li>
              <span>20:52</span> Casa
            </li>
            <li>
              <span>21:00</span> Praça da Matriz (Festa do Rio)
            </li>
            <li class="gap">
              <span>23:20</span> Localização pausada (modo economia de bateria)
            </li>
            <li>
              <span>02:09</span> Ponte Velha · último registro <PinBtn ev="ev_ultimo_sinal" small />
            </li>
          </ul>
        </div>
        <div class="card">
          <b>Locais salvos</b>
          <ul class="saved">
            <li>🏠 Casa</li>
            <li>🎓 Faculdade</li>
            <li>☕ Café rodô</li>
            <li>🌉 Ponte Velha</li>
            <li>🌼 {s.phone.wifi ? 'Linha Tigre, km 6 (sincronizado da Nuvem)' : 'sem endereço neste aparelho (sincronizar com a Nuvem)'}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ---------------- Banco ----------------
export function Banco({ s, back }: AppProps) {
  const [pin, setPin] = useState('');
  const [err, setErr] = useState(false);
  if (!s.flags.banco_aberto)
    return (
      <div class="app banco">
        <Header title="Banco Pinhão" back={back} />
        <div class="pinpad-wrap">
          <div class="bank-logo">🌲 Banco Pinhão</div>
          <div>Digite sua senha de 4 dígitos</div>
          <div class={'dots' + (err ? ' err' : '')}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} class={pin.length > i ? 'f' : ''} />
            ))}
          </div>
          <div class="dial-grid small">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, i) => (
              <button
                key={i}
                disabled={!k}
                onClick={() => {
                  if (k === '⌫') return setPin((p) => p.slice(0, -1));
                  const np = (pin + k).slice(0, 4);
                  setPin(np);
                  setErr(false);
                  if (np.length === 4) {
                    if (np === BANK_PIN) dispatch({ t: 'flag', key: 'banco_aberto' });
                    else {
                      setErr(true);
                      buzz([60, 40, 60]);
                      setTimeout(() => setPin(''), 400);
                    }
                  }
                }}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  return (
    <div class="app banco">
      <Header title="Banco Pinhão" back={back} />
      <div class="scroll pad">
        <div class="card bank-card">
          <small>Saldo em conta</small>
          <div class="big">{BANK.balance}</div>
        </div>
        <b>Extrato</b>
        <div class="list">
          {BANK.items.map((it, i) => (
            <div key={i} class="row col">
              <div class="row-line">
                <div class="row-main">
                  <b>{it.desc}</b>
                  <small>{it.date}</small>
                </div>
                <span class={it.value.startsWith('+') ? 'pos' : 'neg'}>{it.value}</span>
              </div>
              {it.pin && <PinBtn ev={it.pin} small />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------- Correio ----------------
export function Correio({ s, back }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [linkMsg, setLinkMsg] = useState(false);
  const list = EMAILS.filter((e) => !e.old || s.phone.wifi);
  const e = EMAILS.find((x) => x.id === open);
  if (e)
    return (
      <div class="app correio">
        <Header title="" back={() => setOpen(null)} />
        <div class="scroll pad">
          <h3 class="mail-subj">{e.subject}</h3>
          <div class="mail-from">
            <Avatar initials={e.from[0]} color="#4a6fa5" size={34} />
            <div>
              <b>{e.from}</b>
              <small>
                {e.addr} · {e.date}
              </small>
            </div>
          </div>
          <div class="mail-body">
            {e.body.split('\n').map((l, i) =>
              l.startsWith('https://') ? (
                <p key={i}>
                  <a class="maillink" onClick={() => setLinkMsg(true)}>
                    {l}
                  </a>
                </p>
              ) : (
                <p key={i}>{l || ' '}</p>
              ),
            )}
          </div>
          {linkMsg && <div class="warn">⚠️ O navegador bloqueou este endereço: possível golpe.</div>}
          {e.opened && <div class="warn">🔓 {e.opened}</div>}
          {e.attachment && (
            <div class="attach">
              <span>🗜️ {e.attachment}</span>
              {!s.flags.zip_baixado ? (
                <button
                  disabled={!s.phone.wifi}
                  onClick={() => {
                    dispatch({ t: 'flag', key: 'zip_baixado' });
                  }}
                >
                  {s.phone.wifi ? 'Baixar' : 'Precisa de Wi-Fi'}
                </button>
              ) : s.flags.zip_enviado ? (
                <span class="sent">🔬 No laboratório</span>
              ) : (
                <button
                  class="btn-lab"
                  onClick={() => {
                    dispatch({ t: 'flag', key: 'zip_enviado' });
                    dispatch({ t: 'toast', text: `🔬 ${myName()} enviou renascer.zip ao laboratório.` });
                  }}
                >
                  🔬 Enviar ao laboratório
                </button>
              )}
            </div>
          )}
          {e.pin && <PinBtn ev={e.pin} />}
        </div>
      </div>
    );
  return (
    <div class="app correio">
      <Header title="Caixa de entrada" back={back} />
      {!s.phone.wifi && <NoNet text="Offline: mostrando só os últimos 30 dias. Ligue o Wi-Fi para carregar mensagens antigas." />}
      <div class="list">
        {list.map((m) => (
          <button key={m.id} class="row mail-row" onClick={() => setOpen(m.id)}>
            <Avatar initials={m.from[0]} color={m.old ? '#8e44ad' : '#4a6fa5'} size={36} />
            <div class="row-main">
              <b>
                {m.from} <small class="date">{m.date}</small>
              </b>
              <span class="subj">{m.subject}</span>
              <small>{m.body.replace(/\n/g, ' ').slice(0, 60)}…</small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Notas ----------------
export function Notas({ back }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  const n = NOTES.find((x) => x.id === open);
  if (n)
    return (
      <div class="app notas">
        <Header title="Notas" back={() => setOpen(null)} />
        <div class="scroll pad note-paper">
          <h3>{n.title}</h3>
          <small class="muted">{n.date} · somente neste aparelho</small>
          {n.body.split('\n').map((l, i) => (
            <p key={i}>{l}</p>
          ))}
          {n.pin && <PinBtn ev={n.pin} />}
        </div>
      </div>
    );
  return (
    <div class="app notas">
      <Header title="Notas" back={back} />
      <div class="list">
        {NOTES.map((x) => (
          <button key={x.id} class="row" onClick={() => setOpen(x.id)}>
            <div class="row-main">
              <b>{x.title}</b>
              <small>
                {x.date} · {x.body.split('\n')[0]}
              </small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Gravador ----------------
export function Gravador({ s, back }: AppProps) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div class="app gravador">
      <Header title="Gravador" back={back} />
      <div class="list">
        {RECORDINGS.map((r) => (
          <div key={r.id} class="row col">
            <button
              class="row-btn"
              onClick={() => {
                setOpen(open === r.id ? null : r.id);
                if (open !== r.id) speak(r.transcript);
              }}
            >
              <span class="rec-ic">{open === r.id ? '⏸' : '▶'}</span>
              <div class="row-main">
                <b>{r.title}</b>
                <small>
                  {r.date} · {r.dur}
                </small>
              </div>
            </button>
            {open === r.id && (
              <div class="box">
                <div class={'wave big' + (open === r.id ? ' playing' : '')}>
                  {Array.from({ length: 40 }, (_, i) => (
                    <span key={i} style={{ height: 6 + ((i * 37) % 22) + 'px' }} />
                  ))}
                </div>
                <pre class="transcript">{r.transcript}</pre>
                {r.pin && <PinBtn ev={r.pin} small />}
                {r.lab &&
                  (s.flags.lab_audio ? (
                    <span class="sent">🔬 Enviado ao laboratório</span>
                  ) : (
                    <button
                      class="btn-lab"
                      onClick={() => {
                        dispatch({ t: 'flag', key: 'lab_audio' });
                        dispatch({ t: 'toast', text: `🔬 ${myName()} enviou a gravação ao laboratório.` });
                      }}
                    >
                      🔬 Enviar ao laboratório
                    </button>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- Calculadora+ ----------------
export function Calc({ s, back }: AppProps) {
  const [raw, setRaw] = useState('');
  const disp = raw || '0';
  const setDisp = (v: string | ((d: string) => string)) => setRaw((r) => (typeof v === 'function' ? v(r) : v === '0' ? '' : v));
  const [hist, setHist] = useState(false);
  const [file, setFile] = useState<'contrato' | 'rascunho' | null>(null);
  if (s.flags.cofre_aberto) {
    if (file === 'contrato')
      return (
        <div class="app vault">
          <Header title="contrato_valeforte.jpg" back={() => setFile(null)} />
          <div class="scroll pad">
            <Img id={VAULT_FILES.contrato.img} class="doc-img" fit="contain" />
            <pre class="doc-text">{VAULT_FILES.contrato.transcription}</pre>
            <PinBtn ev="ev_contrato" />
          </div>
        </div>
      );
    if (file === 'rascunho')
      return (
        <div class="app vault">
          <Header title="materia_rascunho.txt" back={() => setFile(null)} />
          <div class="scroll pad">
            <pre class="doc-text">{VAULT_FILES.rascunho}</pre>
          </div>
        </div>
      );
    return (
      <div class="app vault">
        <Header title="🔒 Cofre" back={back} />
        <div class="list">
          <button class="row" onClick={() => setFile('contrato')}>
            <span class="file-ic">🖼️</span>
            <div class="row-main">
              <b>contrato_valeforte.jpg</b>
              <small>2,4 MB · 09/03</small>
            </div>
          </button>
          <button class="row" onClick={() => setFile('rascunho')}>
            <span class="file-ic">📄</span>
            <div class="row-main">
              <b>materia_rascunho.txt</b>
              <small>3 KB · 12/03</small>
            </div>
          </button>
        </div>
        <button class="lock-vault" onClick={() => dispatch({ t: 'flag', key: 'cofre_aberto', value: false })}>
          Trancar cofre
        </button>
      </div>
    );
  }
  const press = (k: string) => {
    if (k === 'C') return setDisp('0');
    if (k === '=') {
      if (disp === VAULT_CODE) {
        dispatch({ t: 'flag', key: 'cofre_aberto' });
        buzz(40);
        return;
      }
      try {
        const expr = disp.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/(^|[^0-9.])0+(?=\d)/g, '$1');
        if (!/^[0-9+\-*/. ]+$/.test(expr)) return setDisp('Erro');
        // eslint-disable-next-line no-new-func
        const v = Function(`return (${expr})`)();
        setDisp(String(Math.round(v * 100) / 100));
      } catch {
        setDisp('Erro');
      }
      return;
    }
    setDisp((d) => (d === 'Erro' ? k : (d + k).slice(0, 14)));
  };
  return (
    <div class="app calc">
      <div class="calc-top">
        <button class="back light" onClick={back}>
          ‹
        </button>
        <button class="hist-btn" onClick={() => setHist(!hist)}>
          🕘
        </button>
      </div>
      {hist && (
        <div class="calc-hist">
          <div>48 × 90.000 = 4.320.000</div>
          <div>4.300.000 ÷ 48 = 89.583,33</div>
          <div>600 + 450 = 1.050</div>
        </div>
      )}
      <div class="calc-disp">{disp}</div>
      <div class="calc-grid">
        {['C', '÷', '×', '−', '7', '8', '9', '+', '4', '5', '6', '.', '1', '2', '3', '=', '0'].map((k) => (
          <button key={k} class={'k' + (/[0-9.]/.test(k) ? '' : ' op') + (k === '=' ? ' eq' : '') + (k === '0' ? ' zero' : '')} onClick={() => press(k)}>
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Navegador ----------------
export function Navegador({ s, back }: AppProps) {
  return (
    <div class="app">
      <Header title="Histórico" back={back} />
      <div class="list">
        {HISTORY.map((h, i) => (
          <div key={i} class="row">
            <span class="file-ic">🔎</span>
            <div class="row-main">
              <b>{h.q}</b>
              <small>{h.date}</small>
            </div>
          </div>
        ))}
      </div>
      <div class="hint-line small">{s.phone.wifi ? 'As páginas não abrem neste aparelho: peçam à Central para pesquisar.' : 'Sem conexão.'}</div>
    </div>
  );
}

// ---------------- Agenda ----------------
export function Agenda({ back }: AppProps) {
  return (
    <div class="app">
      <Header title="Agenda" back={back} />
      <div class="list">
        {AGENDA.map((a, i) => (
          <div key={i} class="row">
            <div class="agenda-date">
              <b>{a.date.split('/')[0]}</b>
              <small>{['', 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set'][Number(a.date.split('/')[1])]}</small>
            </div>
            <div class="row-main">
              <b>{a.title}</b>
              <small>{a.time || 'dia inteiro'}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- Som ----------------
export function Som({ back }: AppProps) {
  const [pl, setPl] = useState<string | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const p = PLAYLISTS.find((x) => x.id === pl);
  if (p)
    return (
      <div class="app som">
        <Header title={p.name} back={() => setPl(null)} />
        <div class="sort-note">Ordenar por: Título ▾ · “Data de inclusão” indisponível neste aparelho (só no backup)</div>
        <div class="list">
          {p.tracks.map((t) => (
            <button key={t.t} class={'row' + (playing === t.t ? ' playing' : '')} onClick={() => setPlaying(playing === t.t ? null : t.t)}>
              <span class="file-ic">{playing === t.t ? '🔊' : '♪'}</span>
              <div class="row-main">
                <b>{t.t}</b>
                <small>{t.a}</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  return (
    <div class="app som">
      <Header title="Som" back={back} />
      <div class="list">
        {PLAYLISTS.map((x) => (
          <button key={x.id} class="row" onClick={() => setPl(x.id)}>
            <span class="cover">{x.id === 'pl_sumir' ? '🌫️' : '🛣️'}</span>
            <div class="row-main">
              <b>{x.name}</b>
              <small>{x.tracks.length} músicas · playlist de Lena</small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------- Teclado ----------------
export function Teclado({ s, back }: AppProps) {
  const [text, setText] = useState('');
  const word = text.split(/\s+/).pop() ?? '';
  const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const sugg = useMemo(() => (word ? KEYBOARD_WORDS.filter((w) => norm(w).startsWith(norm(word))).slice(0, 3) : []), [word]);
  const seen = KEYBOARD_SECRET.filter((w) => s.flags['tec_' + w]);
  useEffect(() => {
    for (const w of sugg) if (KEYBOARD_SECRET.includes(w) && !s.flags['tec_' + w]) dispatch({ t: 'flag', key: 'tec_' + w });
  }, [sugg.join('|')]);
  return (
    <div class="app teclado">
      <Header title="Teclado Orbe" back={back} />
      <div class="pad">
        <p class="muted">Área de teste do teclado. As sugestões vêm do dicionário pessoal, que aprende com tudo o que é digitado.</p>
        <textarea value={text} onInput={(e) => setText((e.target as HTMLTextAreaElement).value)} placeholder="Digite algo…" rows={4} />
        <div class="sugg">
          {sugg.length ? (
            sugg.map((w) => (
              <button key={w} class={KEYBOARD_SECRET.includes(w) ? 'learned' : ''} onClick={() => setText(text.slice(0, text.length - word.length) + w + ' ')}>
                {w}
              </button>
            ))
          ) : (
            <span class="muted">sugestões aparecem aqui</span>
          )}
        </div>
        {seen.length > 0 && (
          <div class="card">
            <small>Palavras aprendidas recentemente que você encontrou:</small>
            <div>
              <b>{seen.join(' · ')}</b>
            </div>
            {seen.length >= 2 && <PinBtn ev="ev_teclado" />}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- Configurações ----------------
export function Config({ s, back }: AppProps) {
  const [sec, setSec] = useState<string | null>(null);
  const item = (id: string, icon: string, name: string, sub: string) => (
    <button class="row" onClick={() => setSec(id)}>
      <span class="set-ic">{icon}</span>
      <div class="row-main">
        <b>{name}</b>
        <small>{sub}</small>
      </div>
      <span class="chev">›</span>
    </button>
  );
  if (sec === 'wifi')
    return (
      <div class="app config">
        <Header title="Wi-Fi" back={() => setSec(null)} />
        <div class="pad">
          <div class="toggle-row">
            <b>Wi-Fi</b>
            <button class={'toggle' + (s.phone.wifi ? ' on' : '')} onClick={() => dispatch({ t: 'wifi', on: !s.phone.wifi })} aria-label="Ligar ou desligar Wi-Fi">
              <span />
            </button>
          </div>
          {s.phone.wifi ? <div class="card">✓ Conectado a “Casa_Visitantes”</div> : <div class="card muted">Desligado</div>}
          <div class="warn">
            ⚠️ Ao conectar, o aparelho sincroniza com a Nuvem e avisa a localização para “Encontrar dispositivo”. Rastro atual: <b>{s.phone.rastro}</b>
          </div>
        </div>
      </div>
    );
  if (sec === 'nuvem')
    return (
      <div class="app config">
        <Header title="Conta Nuvem" back={() => setSec(null)} />
        <div class="pad">
          <div class="card">
            <b>lena.kessler@nuvem.com</b>
            <small>{s.phone.wifi ? 'Sincronizando… 214 itens' : 'Sincronização pausada (sem conexão)'}</small>
          </div>
          {s.flags.acesso_remoto ? (
            <div class="card alert">
              <b>⚠️ Acesso remoto agora</b>
              <div>Navegador em computador · Rio Claro do Oeste</div>
              <small>Rede: Prefeitura de Rio Claro do Oeste (IP 177.84.12.30)</small>
              <PinBtn ev="ev_acesso_prefeitura" />
            </div>
          ) : (
            <div class="card muted">Atividade recente: conecte-se para ver.</div>
          )}
          <div class="card muted">Senha alterada pela última vez: 20/02, 22:15 (de outro dispositivo)</div>
        </div>
      </div>
    );
  if (sec === 'find')
    return (
      <div class="app config">
        <Header title="Encontrar dispositivo" back={() => setSec(null)} />
        <div class="pad">
          <div class="card">
            <b>Ativado</b>
            <div>Último sinal enviado: sexta, 13/03, 02:09</div>
            <div>Local aproximado: Ponte Velha, Rio Claro do Oeste</div>
            <PinBtn ev="ev_ultimo_sinal" />
          </div>
          {s.phone.wifi && <div class="card alert">📍 Localização atual enviada para a conta agora.</div>}
        </div>
      </div>
    );
  if (sec === 'backup')
    return (
      <div class="app config">
        <Header title="Backup local" back={() => setSec(null)} />
        <div class="pad">
          <div class="card">
            <small>Código de recuperação</small>
            <div class="code">{BACKUP_CODE}</div>
            <small>Último backup: sexta, 13/03, 23:10</small>
          </div>
          <div class="card muted">O backup local guarda mensagens, músicas e configurações, inclusive itens apagados nos últimos 30 dias. Ele só pode ser lido por um leitor de backup (Laboratório).</div>
        </div>
      </div>
    );
  return (
    <div class="app config">
      <Header title="Configurações" back={back} />
      <div class="list">
        {item('wifi', '📶', 'Wi-Fi', s.phone.wifi ? 'Casa_Visitantes' : 'Desligado')}
        {item('nuvem', '☁️', 'Conta Nuvem', s.flags.acesso_remoto ? '⚠️ acesso remoto detectado' : 'lena.kessler@nuvem.com')}
        {item('find', '📍', 'Encontrar dispositivo', 'Ativado')}
        {item('backup', '💾', 'Backup local', 'Código de recuperação')}
        <div class="row">
          <span class="set-ic">🔋</span>
          <div class="row-main">
            <b>Bateria</b>
            <small>{s.difficulty === 'tranquilo' ? 'Carregando' : `${s.phone.battery}%`}</small>
          </div>
        </div>
        <div class="row">
          <span class="set-ic">ℹ️</span>
          <div class="row-main">
            <b>Sobre</b>
            <small>Orbe A52 de Helena · Orbe OS 14 · sem chip</small>
          </div>
        </div>
      </div>
    </div>
  );
}
