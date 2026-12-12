import { useEffect, useState } from 'preact/hooks';
import { session } from '../net/session';
import { useSession, myRoles } from './common';
import { Home, RoomLobby } from './Lobby';
import { PhoneView } from './phone/Phone';
import { Desk } from './desk/Desk';
import { Mural } from './desk/Mural';
import { Dossie } from './desk/Conversas';
import { ChapterCard, EndingScreen, GameBar, PauseOverlay, Toasts } from './Overlays';

function useWakeLock(on: boolean) {
  useEffect(() => {
    if (!on || !('wakeLock' in navigator)) return;
    let lock: any = null;
    const req = async () => {
      try {
        lock = await (navigator as any).wakeLock.request('screen');
      } catch {}
    };
    req();
    const vis = () => document.visibilityState === 'visible' && req();
    document.addEventListener('visibilitychange', vis);
    return () => {
      document.removeEventListener('visibilitychange', vis);
      lock?.release?.();
    };
  }, [on]);
}

export function App() {
  useSession();
  const s = session.state;
  const [drawer, setDrawer] = useState(false);
  const [sofaTab, setSofaTab] = useState<'phone' | 'desk'>('phone');
  const roles = s ? myRoles(s) : [];
  useWakeLock(!!s?.started);

  if (!s) {
    if (session.status === 'connecting' || session.status === 'offline' || session.status === 'error')
      return (
        <div class="connecting">
          <div class="spinner" />
          <p>{session.error || 'Conectando à sala…'}</p>
          <button class="link" onClick={() => (location.href = location.pathname)}>
            voltar
          </button>
        </div>
      );
    return <Home />;
  }
  if (!s.started) return <RoomLobby s={s} />;
  if (s.phase === 'ending' && s.ending) return <EndingScreen s={s} />;

  const phoneOnly = roles.length === 1 && roles[0] === 'celular';
  const sofa = s.mode === 'sofa';
  const offline = !session.isHost && session.status !== 'online';

  let body;
  if (sofa)
    body = (
      <div class={'sofa show-' + sofaTab}>
        <div class="sofa-switch">
          <button class={sofaTab === 'phone' ? 'on' : ''} onClick={() => setSofaTab('phone')}>
            📱 Celular
          </button>
          <button class={sofaTab === 'desk' ? 'on' : ''} onClick={() => setSofaTab('desk')}>
            🗂️ Mesa
          </button>
        </div>
        <div class="sofa-phone">
          <div class="device">
            <PhoneView s={s} />
          </div>
        </div>
        <div class="sofa-desk">
          <Desk s={s} />
        </div>
      </div>
    );
  else if (phoneOnly)
    body = (
      <div class="phone-only">
        <div class="device">
          <PhoneView s={s} />
        </div>
        {drawer && (
          <div class="drawer-bg" onClick={() => setDrawer(false)}>
            <div class="drawer" onClick={(e) => e.stopPropagation()}>
              <div class="drawer-head">
                <b>Mesa do grupo</b>
                <button class="x" onClick={() => setDrawer(false)}>
                  ✕
                </button>
              </div>
              {s.chapter >= 5 && <Dossie s={s} />}
              <Mural s={s} compact />
            </div>
          </div>
        )}
      </div>
    );
  else if (roles.length === 0)
    body = (
      <div class="connecting">
        <p>Você ainda não tem um papel. Abra o menu (☰) e escolha um.</p>
      </div>
    );
  else body = <Desk s={s} />;

  return (
    <div class={'game' + (phoneOnly ? ' is-phone' : '') + (sofa ? ' is-sofa' : '')}>
      <GameBar s={s} compact={phoneOnly} onMural={phoneOnly ? () => setDrawer(true) : undefined} />
      {body}
      {(s.phase === 'intro' || s.phase === 'theory' || s.phase === 'closing') && <ChapterCard s={s} />}
      {s.paused && <PauseOverlay />}
      <Toasts s={s} />
      {offline && <div class="offline-bar">{session.error || 'Reconectando…'}</div>}
    </div>
  );
}
