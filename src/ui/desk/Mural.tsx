import { useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { dedById, evById, KEY_EVIDENCE } from '../../case/evidence';
import { dispatch, Img, myName } from '../common';

const KIND_LABEL = { pessoa: 'Pessoa', lugar: 'Lugar', hora: 'Hora', objeto: 'Objeto', doc: 'Documento' } as const;

const tilt = (id: string) => {
  let h = 0;
  for (const c of id) h = (h * 17 + c.charCodeAt(0)) % 100;
  return ((h % 7) - 3) * 0.6;
};

export function Mural({ s, compact }: { s: GameState; compact?: boolean }) {
  const [sel, setSel] = useState<string[]>([]);
  const [showDed, setShowDed] = useState(true);
  const toggle = (id: string) => setSel((x) => (x.includes(id) ? x.filter((y) => y !== id) : x.length >= 3 ? x : [...x, id]));
  const ch5 = s.chapter >= 5;
  const keys = s.pendrive.filter((e) => KEY_EVIDENCE.includes(e)).length;
  const link = () => {
    dispatch({ t: 'link', evs: sel, by: myName() });
    setSel([]);
  };
  const cards = [...s.mural].reverse();
  return (
    <div class={'mural' + (compact ? ' compact' : '')}>
      <div class="mural-bar">
        <div>
          <b>Mural do caso</b>
          <small> · {s.mural.length} cartões · selecionem 2 ou 3 e liguem com o fio</small>
        </div>
        <div class="mural-actions">
          <button class="btn red" disabled={sel.length < 2} onClick={link}>
            🧵 Ligar {sel.length >= 2 ? `(${sel.length})` : ''}
          </button>
          {sel.length > 0 && (
            <button class="btn ghost" onClick={() => setSel([])}>
              Limpar
            </button>
          )}
        </div>
      </div>
      {ch5 && (
        <div class="pendrive">
          <div class="pd-head">
            💾 Pendrive <b>{s.pendrive.length}/5</b> · provas-chave: <b class={keys >= 3 ? 'ok' : ''}>{keys}</b>
            {s.phone.wiped && <span class="pd-wiped"> · celular apagado: não dá mais para copiar</span>}
          </div>
          <div class="pd-slots">
            {Array.from({ length: 5 }, (_, i) => {
              const e = s.pendrive[i];
              return (
                <div key={i} class={'pd-slot' + (e ? ' full' : '')}>
                  {e ? (
                    <>
                      <span>{evById[e]?.title}</span>
                      {!s.ending && (
                        <button class="x" onClick={() => dispatch({ t: 'pendrive', ev: e, add: false })} aria-label="Tirar do pendrive">
                          ✕
                        </button>
                      )}
                    </>
                  ) : (
                    <span class="muted">vazio</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      {s.deductions.length > 0 && (
        <div class="deds">
          <button class="deds-toggle" onClick={() => setShowDed(!showDed)}>
            🧵 Deduções ({s.deductions.length}) {showDed ? '▾' : '▸'}
          </button>
          {showDed && (
            <div class="deds-list">
              {s.deductions.map((id) => (
                <div key={id} class="ded">
                  <b>{dedById[id].title}</b>
                  <p>{dedById[id].text}</p>
                  <small>por {(s.stats.dedBy[id] ?? []).join(', ')}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div class="board">
        {cards.map((c) => {
          const e = evById[c.id];
          if (!e) return null;
          const on = sel.includes(c.id);
          const inPd = s.pendrive.includes(c.id);
          return (
            <div
              key={c.id}
              class={'card-ev k-' + e.kind + (on ? ' sel' : '')}
              style={{ transform: `rotate(${on ? 0 : tilt(c.id)}deg)` }}
              onClick={() => toggle(c.id)}
              role="button"
              aria-pressed={on}
            >
              <span class="pushpin" />
              {e.img && !compact && <Img id={e.img} class="ev-img" />}
              <div class="ev-kind">{KIND_LABEL[e.kind]}</div>
              <b class="ev-title">{e.title}</b>
              <p class="ev-text">{e.text}</p>
              <div class="ev-foot">
                <small>📌 {c.by}</small>
                <span class="ev-btns">
                  {ch5 && !s.ending && (
                    <button
                      class={'mini' + (inPd ? ' on' : '')}
                      title={inPd ? 'Tirar do pendrive' : 'Salvar no pendrive'}
                      onClick={(ev) => {
                        ev.stopPropagation();
                        dispatch({ t: 'pendrive', ev: c.id, add: !inPd });
                      }}
                    >
                      💾
                    </button>
                  )}
                  {!s.ending && (
                    <button
                      class="mini"
                      title="Tirar do mural"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        if (confirm(`Tirar "${e.title}" do mural?`)) dispatch({ t: 'unpin', ev: c.id });
                      }}
                    >
                      ✕
                    </button>
                  )}
                </span>
              </div>
            </div>
          );
        })}
        {cards.length === 0 && <div class="empty">Nada no mural ainda. Usem os botões 📌 Fixar no celular e na mesa.</div>}
      </div>
    </div>
  );
}
