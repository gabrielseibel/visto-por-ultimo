import { useEffect, useState } from 'preact/hooks';
import QRCode from 'qrcode';
import type { Difficulty, GameState, Role } from '../engine/types';
import { ROLE_INFO } from '../case/chapters';
import { session, newCode, savePlayerName, loadSave, type NetKind } from '../net/session';
import { dispatch, Img, Modal, useSession } from './common';

const params = new URLSearchParams(location.search);
export const NET: NetKind = params.get('rede') === 'local' ? 'local' : 'peer';

export function HowTo({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Como jogar" onClose={onClose} wide>
      <div class="howto">
        <p>
          <b>Visto por Último</b> é um jogo de investigação cooperativo para 2 a 4 pessoas na mesma sala. Vocês compraram o celular de uma garota desaparecida e
          precisam descobrir o que aconteceu com ela.
        </p>
        <ol>
          <li>
            <b>Quem tem notebook ou tablet cria a sala</b> e vira a <b>Central</b>. Os outros entram pelo QR code com o celular.
          </li>
          <li>
            Cada pessoa escolhe um papel. <b>Ninguém vê tudo</b>: quem está com o Celular precisa ler em voz alta, e a mesa precisa perguntar.
          </li>
          <li>
            Usem <b>📌 Fixar</b> para levar pistas ao mural. No mural, selecionem 2 ou 3 cartões e <b>🧵 liguem</b>: se fizer sentido, vira uma dedução.
          </li>
          <li>Cada capítulo termina quando as deduções principais estão feitas. Dá para parar entre capítulos: a Central salva tudo.</li>
          <li>Travaram? O botão 💡 dá dicas em três níveis.</li>
        </ol>
        <div class="roles-grid">
          {(Object.keys(ROLE_INFO) as Role[]).map((r) => (
            <div key={r} class="role-card static">
              <span class="ri">{ROLE_INFO[r].icon}</span>
              <b>{ROLE_INFO[r].name}</b>
              <small>{ROLE_INFO[r].desc}</small>
            </div>
          ))}
        </div>
        <p class="muted">
          Com 2 pessoas, a Central faz também o Laboratório e as Conversas. Sem internet ou com um aparelho só, usem o <b>modo sofá</b>: tudo numa tela, passando de mão em
          mão.
        </p>
        <p class="muted small">
          Ficção. Cidade, pessoas, empresas e órgãos são inventados; qualquer semelhança é coincidência. Contém desaparecimento, ameaça e angústia de familiares, sem
          violência explícita. Num caso real, procure a polícia imediatamente: não existe prazo de 24 horas para registrar um desaparecimento.
        </p>
      </div>
    </Modal>
  );
}

export function Home() {
  const [name, setName] = useState(session.me.name);
  const [code, setCode] = useState((params.get('sala') ?? '').toUpperCase());
  const [how, setHow] = useState(false);
  const [joining, setJoining] = useState(!!params.get('sala'));
  const save = loadSave();
  const ok = name.trim().length >= 2;
  const commit = () => {
    savePlayerName(name.trim());
    session.me.name = name.trim();
  };
  return (
    <div class="home-screen">
      <div class="hero">
        <Img id="lena_retrato" class="hero-img" />
        <div class="hero-shade" />
        <div class="hero-text">
          <div class="kicker">um jogo coop de investigação</div>
          <h1>
            Visto por
            <br />
            Último
          </h1>
          <p>O celular dela sabe o que aconteceu. Vocês têm até o sol nascer.</p>
        </div>
      </div>
      <div class="home-panel">
        <label class="field">
          <span>Seu nome</span>
          <input value={name} maxLength={16} onInput={(e) => setName((e.target as HTMLInputElement).value)} placeholder="Como te chamam?" />
        </label>
        {!joining ? (
          <div class="home-actions">
            <button
              class="btn red big"
              disabled={!ok}
              onClick={() => {
                commit();
                session.host(NET, newCode());
              }}
            >
              Criar sala <small>(este aparelho será a Central)</small>
            </button>
            <button class="btn big" disabled={!ok} onClick={() => setJoining(true)}>
              Entrar numa sala
            </button>
            <button
              class="btn ghost"
              disabled={!ok}
              onClick={() => {
                commit();
                session.host('sofa', newCode());
              }}
            >
              🛋️ Jogar num aparelho só (modo sofá)
            </button>
            {save && (
              <button
                class="btn ghost"
                disabled={!ok}
                onClick={() => {
                  commit();
                  session.host(save.mode === 'sofa' ? 'sofa' : NET, save.code, save);
                }}
              >
                ↺ Continuar partida salva ({save.chapter === 0 ? 'prólogo' : `capítulo ${save.chapter}`}, sala {save.code})
              </button>
            )}
            <button class="link" onClick={() => setHow(true)}>
              Como jogar
            </button>
          </div>
        ) : (
          <form
            class="home-actions"
            onSubmit={(e) => {
              e.preventDefault();
              commit();
              session.join(NET, code.trim().toUpperCase());
            }}
          >
            <label class="field">
              <span>Código da sala</span>
              <input class="code-in" value={code} maxLength={4} onInput={(e) => setCode((e.target as HTMLInputElement).value.toUpperCase())} placeholder="ABCD" />
            </label>
            <button class="btn red big" disabled={!ok || code.trim().length !== 4}>
              Entrar
            </button>
            <button type="button" class="link" onClick={() => setJoining(false)}>
              voltar
            </button>
          </form>
        )}
      </div>
      {how && <HowTo onClose={() => setHow(false)} />}
    </div>
  );
}

export function RoomLobby({ s }: { s: GameState }) {
  useSession();
  const me = session.me.id;
  const [qr, setQr] = useState('');
  const [diff, setDiff] = useState<Difficulty>('investigador');
  const [how, setHow] = useState(false);
  const url = `${location.origin}${location.pathname}?sala=${s.code}${NET === 'local' ? '&rede=local' : ''}`;
  useEffect(() => {
    QRCode.toDataURL(url, { margin: 1, width: 220, color: { dark: '#1a1a1a', light: '#ffffff' } }).then(setQr);
  }, [url]);
  useEffect(() => {
    if (session.isHost && !s.players[me]?.role && s.mode !== 'sofa') dispatch({ t: 'role', id: me, role: 'central' });
  }, []);
  const players = Object.values(s.players).filter((p) => p.connected);
  const byRole = (r: Role) => players.find((p) => p.role === r);
  const canStart = !!byRole('celular') && !!byRole('central');
  const sofa = session.kind === 'sofa';
  if (sofa)
    return (
      <div class="room">
        <div class="room-card">
          <h2>🛋️ Modo sofá</h2>
          <p>Tudo numa tela só: o celular da Lena de um lado, a mesa de investigação do outro. Passem o aparelho (ou o mouse) de mão em mão e leiam em voz alta.</p>
          <DiffPicker diff={diff} setDiff={setDiff} />
          <button class="btn red big" onClick={() => dispatch({ t: 'start', difficulty: diff, mode: 'sofa' })}>
            Começar
          </button>
          <button class="link" onClick={() => setHow(true)}>
            Como jogar
          </button>
        </div>
        {how && <HowTo onClose={() => setHow(false)} />}
      </div>
    );
  return (
    <div class="room">
      <div class="room-card">
        <div class="room-top">
          <div>
            <small>Sala</small>
            <div class="room-code">{s.code}</div>
            <small class="muted">
              {session.status === 'online' ? 'aberta' : session.status === 'connecting' ? 'conectando…' : session.error || session.status}
            </small>
          </div>
          {session.isHost && qr && (
            <div class="qr">
              <img src={qr} alt="QR code para entrar na sala" />
              <small>Aponte a câmera do celular</small>
            </div>
          )}
        </div>
        <h3>Escolham os papéis</h3>
        <div class="roles-grid">
          {(Object.keys(ROLE_INFO) as Role[]).map((r) => {
            const p = byRole(r);
            const mine = p?.id === me;
            const lockCentral = r === 'central' && !session.isHost;
            const centralLocked = s.players[me]?.role === 'central' && session.isHost;
            return (
              <button
                key={r}
                class={'role-card' + (mine ? ' mine' : '') + (p && !mine ? ' taken' : '')}
                disabled={(!!p && !mine) || lockCentral || (centralLocked && r !== 'central')}
                onClick={() => dispatch({ t: 'role', id: me, role: mine ? null : r })}
              >
                <span class="ri">{ROLE_INFO[r].icon}</span>
                <b>{ROLE_INFO[r].name}</b>
                <small>{ROLE_INFO[r].desc}</small>
                <span class="who-tag">{p ? (mine ? 'você' : p.name) : r === 'central' ? 'anfitrião' : r === 'celular' ? 'obrigatório' : 'opcional'}</span>
              </button>
            );
          })}
        </div>
        <div class="players-line">
          {players.map((p) => (
            <span key={p.id} class="pl">
              {p.name}
              {p.role ? ` · ${ROLE_INFO[p.role].name}` : ''}
            </span>
          ))}
        </div>
        {session.isHost ? (
          <>
            <DiffPicker diff={diff} setDiff={setDiff} />
            <button class="btn red big" disabled={!canStart} onClick={() => dispatch({ t: 'start', difficulty: diff, mode: 'multi' })}>
              {canStart ? 'Começar a investigação' : 'Falta alguém no papel Celular'}
            </button>
            <small class="muted">Com 2 pessoas, a Central também faz Laboratório e Conversas.</small>
          </>
        ) : (
          <p class="muted">Aguardando a Central começar…</p>
        )}
        <button class="link" onClick={() => setHow(true)}>
          Como jogar
        </button>
      </div>
      {how && <HowTo onClose={() => setHow(false)} />}
    </div>
  );
}

function DiffPicker({ diff, setDiff }: { diff: Difficulty; setDiff: (d: Difficulty) => void }) {
  const opts: { v: Difficulty; n: string; d: string }[] = [
    { v: 'tranquilo', n: 'Tranquilo', d: 'Sem bateria nem limpeza remota. Dicas livres.' },
    { v: 'investigador', n: 'Investigador', d: 'Bateria, rastro e contagem regressiva no final. Até 4 dicas por capítulo.' },
    { v: 'noite', n: 'Noite em claro', d: 'Tudo mais rápido e sem dicas.' },
  ];
  return (
    <div class="diff">
      {opts.map((o) => (
        <button key={o.v} class={'diff-opt' + (diff === o.v ? ' on' : '')} onClick={() => setDiff(o.v)}>
          <b>{o.n}</b>
          <small>{o.d}</small>
        </button>
      ))}
    </div>
  );
}
