import { useEffect, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { session } from '../net/session';
import type { Action, GameState, Role } from '../engine/types';
import { rolesOf } from '../engine/state';
import { evById } from '../case/evidence';
import { imageById } from '../case/images';

export function useSession() {
  const [, set] = useState(0);
  useEffect(() => session.subscribe(() => set((x) => x + 1)), []);
  return session;
}

export function useGame(): GameState {
  useSession();
  return session.state!;
}

export const dispatch = (a: Action) => session.dispatch(a);
export const myName = () => session.state?.players[session.me.id]?.name || session.me.name || 'Alguém';
export const myRoles = (s: GameState): Role[] => rolesOf(s, session.me.id);

const placeholderHue = (id: string) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
};

const loaded = new Map<string, boolean>();

export function Img(props: { id: string; class?: string; alt?: string; style?: any; onClick?: () => void; fit?: 'cover' | 'contain' }) {
  const { id } = props;
  const spec = imageById[id];
  const [ok, setOk] = useState<boolean | null>(loaded.get(id) ?? null);
  const src = `img/${id}.jpg`;
  useEffect(() => {
    if (loaded.has(id)) {
      setOk(loaded.get(id)!);
      return;
    }
    const im = new Image();
    im.onload = () => {
      loaded.set(id, true);
      setOk(true);
    };
    im.onerror = () => {
      loaded.set(id, false);
      setOk(false);
    };
    im.src = src;
  }, [id]);
  if (ok) {
    return (
      <img
        src={src}
        alt={props.alt ?? spec?.desc ?? ''}
        class={'img ' + (props.class ?? '')}
        style={{ objectFit: props.fit ?? 'cover', ...(props.style ?? {}) }}
        onClick={props.onClick}
        draggable={false}
      />
    );
  }
  const h = placeholderHue(id);
  return (
    <div
      class={'img ph ' + (props.class ?? '')}
      style={{ background: `linear-gradient(135deg, hsl(${h} 35% 32%), hsl(${(h + 40) % 360} 30% 18%))`, ...(props.style ?? {}) }}
      onClick={props.onClick}
      role="img"
      aria-label={spec?.desc ?? id}
    >
      <span class="ph-icon">📷</span>
      <span class="ph-text">{spec?.desc ?? id}</span>
    </div>
  );
}

export function PinBtn({ ev, small }: { ev: string; small?: boolean }) {
  const s = useGame();
  const on = s.mural.some((c) => c.id === ev);
  const title = evById[ev]?.title ?? ev;
  return (
    <button
      class={'pin-btn' + (on ? ' on' : '') + (small ? ' small' : '')}
      disabled={on}
      title={on ? 'Já está no mural' : `Fixar no mural: ${title}`}
      onClick={(e) => {
        e.stopPropagation();
        dispatch({ t: 'pin', ev, by: myName() });
        buzz(15);
      }}
    >
      {on ? '✓ no mural' : '📌 Fixar'}
    </button>
  );
}

export function buzz(ms: number | number[]) {
  try {
    if ('vibrate' in navigator) navigator.vibrate(ms);
  } catch {}
}

export function Modal(props: { title?: string; onClose?: () => void; children: ComponentChildren; wide?: boolean }) {
  return (
    <div class="modal-bg" onClick={props.onClose}>
      <div class={'modal' + (props.wide ? ' wide' : '')} onClick={(e) => e.stopPropagation()}>
        {props.title && (
          <div class="modal-head">
            <h3>{props.title}</h3>
            {props.onClose && (
              <button class="x" onClick={props.onClose} aria-label="Fechar">
                ✕
              </button>
            )}
          </div>
        )}
        <div class="modal-body">{props.children}</div>
      </div>
    </div>
  );
}

export const fmtTime = (ms: number) => {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

export function Avatar({ img, initials, color, size = 40 }: { img?: string; initials?: string; color?: string; size?: number }) {
  if (img) return <Img id={img} class="avatar" style={{ width: size + 'px', height: size + 'px' }} />;
  return (
    <div class="avatar ini" style={{ width: size + 'px', height: size + 'px', background: color ?? '#666', fontSize: size * 0.38 + 'px' }}>
      {initials}
    </div>
  );
}
