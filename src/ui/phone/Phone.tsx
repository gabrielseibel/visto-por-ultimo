import { useEffect, useRef, useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { buzz, dispatch, fmtTime, Img, PinBtn } from '../common';
import { PHONE_DATES, PHONE_TIMES, PIN } from '../../case/phone';
import { CALLS } from '../../case/npc';
import { playNotif, speak, startRing, stopRing } from '../audio';
import * as A from './apps';

const APPS: { id: string; name: string; icon: string; bg: string; C: (p: A.AppProps) => any }[] = [
  { id: 'zapp', name: 'Zapp', icon: '💬', bg: 'linear-gradient(135deg,#2ecc71,#17a35a)', C: A.Zapp },
  { id: 'telefone', name: 'Telefone', icon: '📞', bg: 'linear-gradient(135deg,#3ddc84,#1e9e5a)', C: A.Telefone },
  { id: 'retrato', name: 'Retrato', icon: '📸', bg: 'linear-gradient(135deg,#f39c12,#d6336c,#7b3fe4)', C: A.Retrato },
  { id: 'galeria', name: 'Galeria', icon: '🖼️', bg: 'linear-gradient(135deg,#f6d365,#fda085)', C: A.Galeria },
  { id: 'camera', name: 'Câmera', icon: '📷', bg: 'linear-gradient(135deg,#4b5563,#1f2937)', C: A.Camera },
  { id: 'saude', name: 'Saúde', icon: '❤️', bg: 'linear-gradient(135deg,#fff,#ffe4e6)', C: A.Saude },
  { id: 'mapas', name: 'Mapas', icon: '🗺️', bg: 'linear-gradient(135deg,#a8e063,#56ab2f)', C: A.Mapas },
  { id: 'banco', name: 'Pinhão', icon: '🌲', bg: 'linear-gradient(135deg,#1b5e20,#0b3d12)', C: A.Banco },
  { id: 'correio', name: 'Correio', icon: '✉️', bg: 'linear-gradient(135deg,#4facfe,#2171c7)', C: A.Correio },
  { id: 'notas', name: 'Notas', icon: '📝', bg: 'linear-gradient(135deg,#ffe259,#ffa751)', C: A.Notas },
  { id: 'gravador', name: 'Gravador', icon: '🎙️', bg: 'linear-gradient(135deg,#ff5f6d,#c0392b)', C: A.Gravador },
  { id: 'calc', name: 'Calculadora+', icon: '🧮', bg: 'linear-gradient(135deg,#434343,#000)', C: A.Calc },
  { id: 'navegador', name: 'Navegador', icon: '🌐', bg: 'linear-gradient(135deg,#89f7fe,#66a6ff)', C: A.Navegador },
  { id: 'agenda', name: 'Agenda', icon: '📅', bg: 'linear-gradient(135deg,#fff,#e0e7ff)', C: A.Agenda },
  { id: 'som', name: 'Som', icon: '🎵', bg: 'linear-gradient(135deg,#ee0979,#ff6a00)', C: A.Som },
  { id: 'teclado', name: 'Teclado', icon: '⌨️', bg: 'linear-gradient(135deg,#bdc3c7,#7f8c8d)', C: A.Teclado },
  { id: 'config', name: 'Ajustes', icon: '⚙️', bg: 'linear-gradient(135deg,#8e9eab,#5d6d7e)', C: A.Config },
];

function StatusBar({ s, dark }: { s: GameState; dark?: boolean }) {
  return (
    <div class={'statusbar' + (dark ? ' dark' : '')}>
      <span>{PHONE_TIMES[s.chapter]}</span>
      <span class="sb-right">
        {s.phone.wipeLeftMs != null && !s.phone.wiped && <span class="sb-wipe">☁️⏳</span>}
        {s.phone.wifi ? '📶' : '✈︎'}{' '}
        <span class={'batt' + (s.phone.battery < 15 && s.difficulty !== 'tranquilo' ? ' low' : '')}>
          {s.difficulty === 'tranquilo' ? '⚡' : ''}
          {s.phone.battery}%
        </span>
      </span>
    </div>
  );
}

function LockScreen({ s }: { s: GameState }) {
  const [pad, setPad] = useState(false);
  const [pin, setPin] = useState('');
  const [shake, setShake] = useState(false);
  const notifs = [
    { app: 'Zapp', who: 'Mãe', text: 'Filha, por favor, só me diz que tu tá bem', when: 'ontem' },
    { app: 'Zapp', who: 'Júlia 💛', text: 'se alguém achar esse celular: a senha dela é o aniversário da vó Irma. por favor liga pra mim. Júlia (49) 9 9921-3345', when: 'ontem', pin: 'ev_julia_senha' },
    { app: 'Telefone', who: '23 chamadas perdidas', text: 'Mãe (12), Júlia (6), Diego (3), Caio (2)', when: 'ontem' },
    { app: 'Retrato', who: 'riocl.noticias marcou você', text: 'DESAPARECIDA: Helena Kessler, 22 anos. Vista pela última vez na Festa do Rio…', when: '6 d' },
  ];
  const press = (k: string) => {
    if (k === '⌫') return setPin((p) => p.slice(0, -1));
    const np = (pin + k).slice(0, 4);
    setPin(np);
    if (np.length === 4) {
      dispatch({ t: 'unlock', pin: np });
      if (np !== PIN) {
        setShake(true);
        buzz([80, 50, 80]);
        setTimeout(() => {
          setShake(false);
          setPin('');
        }, 450);
      } else buzz(30);
    }
  };
  return (
    <div class="lock">
      <Img id="wallpaper_ipe" class="wallpaper" />
      <div class="lock-shade" />
      <StatusBar s={s} dark />
      {!pad ? (
        <>
          <div class="lock-clock">
            <div class="lc-date">{PHONE_DATES[s.chapter]}</div>
            <div class="lc-time">{PHONE_TIMES[s.chapter]}</div>
          </div>
          <div class="lock-notifs">
            {notifs.map((n, i) => (
              <div key={i} class="lnotif">
                <div class="ln-head">
                  <span>{n.app}</span>
                  <span>{n.when}</span>
                </div>
                <b>{n.who}</b>
                <div>{n.text}</div>
                {n.pin && <PinBtn ev={n.pin} small />}
              </div>
            ))}
          </div>
          <div class="lock-bottom">
            <button class="sos" onClick={() => dispatch({ t: 'call', act: 'start', choice: 'policia' })}>
              Emergência
            </button>
            <button class="unlock-btn" onClick={() => setPad(true)}>
              🔒 Toque para desbloquear
            </button>
          </div>
        </>
      ) : (
        <div class={'lock-pad' + (shake ? ' shake' : '')}>
          <div>Digite o PIN</div>
          <div class="dots light">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} class={pin.length > i ? 'f' : ''} />
            ))}
          </div>
          <div class="dial-grid glass">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, i) => (
              <button key={i} disabled={!k} onClick={() => press(k)}>
                {k}
              </button>
            ))}
          </div>
          <button class="link" onClick={() => setPad(false)}>
            Voltar
          </button>
          {s.phone.pinTries >= 3 && <div class="pin-hint">Dica do sistema: o PIN tem 4 dígitos.</div>}
        </div>
      )}
    </div>
  );
}

function CallScreen({ s }: { s: GameState }) {
  const c = s.call!;
  const script = CALLS[c.id];
  const [shown, setShown] = useState(1);
  const lines = c.choice ? script.choices.find((x) => x.id === c.choice)!.reply : script.lines;
  const timer = useRef<number>();
  useEffect(() => {
    if (c.status === 'ringing') {
      startRing();
      return () => stopRing();
    }
    stopRing();
  }, [c.status]);
  useEffect(() => {
    setShown(1);
  }, [c.choice, c.status]);
  useEffect(() => {
    if (c.status !== 'active') return;
    speak(lines[shown - 1] ?? '', c.id === 'delegado' ? 0.7 : 1);
    if (shown < lines.length) timer.current = window.setTimeout(() => setShown((x) => x + 1), 2600);
    return () => clearTimeout(timer.current);
  }, [shown, c.status, c.choice]);
  const done = shown >= lines.length;
  return (
    <div class="callscreen">
      <div class="call-top">
        <small>{script.sub}</small>
        <div class="call-name">{script.from}</div>
        <small>{c.status === 'ringing' ? 'chamando…' : 'em chamada'}</small>
      </div>
      {c.status === 'ringing' ? (
        <div class="call-actions">
          {c.id === 'mae' && (
            <button class="decline" onClick={() => dispatch({ t: 'call', act: 'decline' })}>
              ✕<small>Recusar</small>
            </button>
          )}
          <button class="answer" onClick={() => dispatch({ t: 'call', act: 'answer' })}>
            📞<small>Atender</small>
          </button>
        </div>
      ) : (
        <div class="call-body">
          <div class="call-lines">
            {lines.slice(0, shown).map((l, i) => (
              <p key={i} class={c.choice ? 'reply' : ''}>
                “{l}”
              </p>
            ))}
            {!done && (
              <button class="link" onClick={() => setShown(lines.length)}>
                pular ›
              </button>
            )}
          </div>
          {done && !c.choice && (
            <div class="call-choices">
              {script.choices.map((ch) => (
                <button key={ch.id} onClick={() => dispatch({ t: 'call', act: 'choose', choice: ch.id })}>
                  {ch.text}
                </button>
              ))}
            </div>
          )}
          {done && c.choice && (
            <div class="call-choices">
              {script.pin && <PinBtn ev={script.pin} />}
              <button class="hang" onClick={() => dispatch({ t: 'call', act: 'close' })}>
                Encerrar ligação
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Banner({ s }: { s: GameState }) {
  const [show, setShow] = useState<string | null>(null);
  const last = useRef(s.notifs.length);
  useEffect(() => {
    if (s.notifs.length > last.current) {
      const n = s.notifs[s.notifs.length - 1];
      setShow(n.id);
      playNotif();
      buzz([120, 60, 120]);
      const t = setTimeout(() => setShow(null), 5000);
      last.current = s.notifs.length;
      return () => clearTimeout(t);
    }
    last.current = s.notifs.length;
  }, [s.notifs.length]);
  const n = s.notifs.find((x) => x.id === show);
  if (!n) return null;
  return (
    <div class="banner" onClick={() => setShow(null)}>
      <div class="ln-head">
        <span>{n.app}</span>
        <span>agora</span>
      </div>
      <b>{n.title}</b>
      <div>{n.body}</div>
    </div>
  );
}

export function PhoneView({ s }: { s: GameState }) {
  const [app, setApp] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!s.phone.offUntil) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [s.phone.offUntil]);
  useEffect(() => {
    if (s.phone.wiped) setApp(null);
  }, [s.phone.wiped]);
  const off = s.phone.offUntil > now;
  let content;
  if (s.phone.wiped)
    content = (
      <div class="wiped">
        <div class="hello">Olá</div>
        <p>Este aparelho foi apagado remotamente pelo proprietário da conta.</p>
        <small>Orbe OS · Configuração inicial</small>
      </div>
    );
  else if (off)
    content = (
      <div class="off">
        <div class="charging">🔌</div>
        <p>Carregando… liga em {Math.ceil((s.phone.offUntil - now) / 1000)} s</p>
      </div>
    );
  else if (!s.phone.unlocked) content = <LockScreen s={s} />;
  else if (app) {
    const def = APPS.find((a) => a.id === app)!;
    content = (
      <div class={'app-wrap' + (s.phone.battery < 15 && s.difficulty !== 'tranquilo' ? ' dim' : '')}>
        <StatusBar s={s} dark={app === 'camera' || app === 'calc'} />
        <def.C s={s} back={() => setApp(null)} />
      </div>
    );
  } else
    content = (
      <div class={'home' + (s.phone.battery < 15 && s.difficulty !== 'tranquilo' ? ' dim' : '')}>
        <Img id="wallpaper_ipe" class="wallpaper" />
        <div class="home-shade" />
        <StatusBar s={s} dark />
        <div class="home-clock">{PHONE_TIMES[s.chapter]}</div>
        {s.phone.wipeLeftMs != null && !s.phone.wiped && (
          <div class="wipe-widget">
            ☁️ Limpeza remota em <b>{fmtTime(s.phone.wipeLeftMs)}</b>
          </div>
        )}
        <div class="app-grid">
          {APPS.map((a) => (
            <button
              key={a.id}
              class="app-icon"
              onClick={() => {
                setApp(a.id);
                dispatch({ t: 'openApp', app: a.id });
              }}
            >
              <span class="ic" style={{ background: a.bg }}>
                {a.icon}
                {a.id === 'zapp' && Object.keys(s.dyn).some((k) => k.startsWith('lena_')) && <i class="dot" />}
              </span>
              <span class="nm">{a.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  return (
    <div class="phone-screen">
      {content}
      {!s.phone.wiped && <Banner s={s} />}
      {s.call && <CallScreen s={s} />}
      {app && !s.phone.wiped && (
        <button class="nav-home" onClick={() => setApp(null)} aria-label="Tela inicial">
          <span />
        </button>
      )}
    </div>
  );
}
