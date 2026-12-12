import { useEffect, useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { myRoles } from '../common';
import { Mural } from './Mural';
import { Buscador, Mapa, Registros } from './Central';
import { Lab } from './Lab';
import { Conversas, Dossie } from './Conversas';

type Tab = 'mural' | 'busca' | 'mapa' | 'reg' | 'lab' | 'conv' | 'dossie';

export function Desk({ s }: { s: GameState }) {
  const roles = myRoles(s);
  const tabs: { id: Tab; name: string; show: boolean; badge?: boolean }[] = [
    { id: 'mural', name: '📌 Mural', show: true },
    { id: 'busca', name: '🔎 Buscador', show: roles.includes('central') },
    { id: 'mapa', name: '🗺️ Mapa', show: roles.includes('central') },
    { id: 'reg', name: '🗂️ Registros', show: roles.includes('central') },
    { id: 'lab', name: '🔬 Laboratório', show: roles.includes('analista'), badge: !!(s.flags.lab_foto && !s.flags.placa_ok) || !!(s.flags.zip_enviado && !s.flags.zip_aberto) },
    { id: 'conv', name: '💬 Conversas', show: roles.includes('contato') && s.chapter >= 1, badge: !!s.flags.lenas && !s.flags.lena_decidida },
    { id: 'dossie', name: '✉️ Dossiê', show: s.chapter >= 5 },
  ];
  const visible = tabs.filter((t) => t.show);
  const def: Tab = roles.includes('central') ? 'busca' : roles.includes('analista') ? 'lab' : roles.includes('contato') ? 'conv' : 'mural';
  const [tab, setTab] = useState<Tab>(def);
  useEffect(() => {
    if (!visible.some((t) => t.id === tab)) setTab(def);
  }, [roles.join(), s.chapter]);
  return (
    <div class="desk">
      <nav class="desk-tabs">
        {visible.map((t) => (
          <button key={t.id} class={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
            {t.name}
            {t.badge && <i class="dot" />}
            {t.id === 'mural' && <span class="count">{s.mural.length}</span>}
          </button>
        ))}
      </nav>
      <div class="desk-body">
        {visible.map((t) => (
          <div key={t.id} class="pane" style={{ display: tab === t.id ? 'block' : 'none' }}>
            {t.id === 'mural' && <Mural s={s} />}
            {t.id === 'busca' && <Buscador s={s} />}
            {t.id === 'mapa' && <Mapa s={s} />}
            {t.id === 'reg' && <Registros s={s} />}
            {t.id === 'lab' && <Lab s={s} />}
            {t.id === 'conv' && <Conversas s={s} />}
            {t.id === 'dossie' && <Dossie s={s} />}
          </div>
        ))}
      </div>
    </div>
  );
}
