import { useEffect, useRef, useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { DL_QUESTIONS, LENA_FAKE, LENA_REAL, NPCS } from '../../case/npc';
import { FINAL_QUESTIONS } from '../../case/chapters';
import { evById, KEY_EVIDENCE } from '../../case/evidence';
import { finalAnswers } from '../../engine/state';
import { session } from '../../net/session';
import { Avatar, dispatch, PinBtn } from '../common';

function DuasLenas({ s }: { s: GameState }) {
  const asked = DL_QUESTIONS.filter((q) => s.asked.includes(q.id));
  const decided = !!s.flags.lena_decidida;
  return (
    <div class="duas">
      <div class="duas-head">
        <b>Duas Lenas</b>
        <p class="muted">
          Duas pessoas escreveram para o celular dizendo ser a Lena. As perguntas são feitas no Zapp do celular e vão para os dois números. Comparem as respostas aqui.
        </p>
      </div>
      <table class="duas-table">
        <thead>
          <tr>
            <th>Pergunta</th>
            <th>{LENA_REAL.name}</th>
            <th>{LENA_FAKE.name}</th>
          </tr>
        </thead>
        <tbody>
          {asked.map((q) => (
            <tr key={q.id}>
              <td>{q.text}</td>
              <td>{q.real.join(' ')}</td>
              <td>{q.fake.join(' ')}</td>
            </tr>
          ))}
          {asked.length === 0 && (
            <tr>
              <td colSpan={3} class="muted">
                Nenhuma pergunta feita ainda. Peçam ao Celular para perguntar pelo Zapp (com Wi-Fi ligado).
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {!decided && (
        <div class="decide">
          {asked.length < 3 ? (
            <small class="muted">Façam pelo menos 3 perguntas antes de decidir ({asked.length}/3).</small>
          ) : (
            <>
              <b>Qual é a Lena verdadeira? A decisão vale para o grupo.</b>
              <div class="row2">
                <button class="btn" onClick={() => confirm(`Confirmar: a Lena verdadeira é ${LENA_REAL.name}?`) && dispatch({ t: 'decide', who: 'real' })}>
                  É o {LENA_REAL.short}
                </button>
                <button class="btn" onClick={() => confirm(`Confirmar: a Lena verdadeira é ${LENA_FAKE.name}?`) && dispatch({ t: 'decide', who: 'fake' })}>
                  É o {LENA_FAKE.short}
                </button>
              </div>
            </>
          )}
        </div>
      )}
      {decided && <div class="decided">Vocês decidiram: a Lena verdadeira é o {s.flags.lena_real ? LENA_REAL.short : LENA_FAKE.short}.</div>}
    </div>
  );
}

export function Conversas({ s }: { s: GameState }) {
  const list = NPCS.filter((n) => n.unlock(s));
  const [open, setOpen] = useState<string>(s.flags.lenas ? 'duas' : '');
  const ref = useRef<HTMLDivElement>(null);
  const npc = NPCS.find((n) => n.id === open);
  useEffect(() => {
    ref.current?.scrollTo(0, 1e6);
  }, [s.asked.length, open]);
  return (
    <div class={'conversas' + (open ? ' has-open' : '')}>
      <div class="conv-list">
        {s.flags.lenas && (
          <button class={'row' + (open === 'duas' ? ' on' : '')} onClick={() => setOpen('duas')}>
            <Avatar initials="?" color="#c0392b" size={34} />
            <div class="row-main">
              <b>Duas Lenas</b>
              <small>comparar respostas</small>
            </div>
          </button>
        )}
        {list.map((n) => (
          <button key={n.id} class={'row' + (open === n.id ? ' on' : '')} onClick={() => setOpen(n.id)}>
            <Avatar img={n.avatar} initials={n.initials} color={n.color} size={34} />
            <div class="row-main">
              <b>{n.name}</b>
              <small>{n.questions.filter((q) => !s.asked.includes(q.id) && (!q.req || q.req(s))).length} perguntas novas</small>
            </div>
          </button>
        ))}
        {list.length === 0 && <p class="muted pad">Ninguém para contatar ainda.</p>}
      </div>
      <div class="conv-main">
        {open === 'duas' && s.flags.lenas ? (
          <>
            <button class="conv-back solo" onClick={() => setOpen('')}>
              ‹ conversas
            </button>
            <DuasLenas s={s} />
          </>
        ) : npc ? (
          <>
            <div class="conv-head">
              <button class="conv-back" onClick={() => setOpen('')}>
                ‹
              </button>
              <Avatar img={npc.avatar} initials={npc.initials} color={npc.color} size={36} />
              <div>
                <b>{npc.name}</b>
                <small>{npc.via}</small>
              </div>
            </div>
            <div class="conv-scroll" ref={ref}>
              {s.asked
                .map((id) => npc.questions.find((q) => q.id === id))
                .filter(Boolean)
                .map((q) => (
                  <div key={q!.id}>
                    <div class="bubble me">{q!.text}</div>
                    {q!.answer.map((a, i) => (
                      <div key={i} class="bubble them">
                        {a}
                      </div>
                    ))}
                    {q!.gives && <PinBtn ev={q!.gives} small />}
                  </div>
                ))}
            </div>
            <div class="chips">
              {npc.questions
                .filter((q) => !s.asked.includes(q.id) && (!q.req || q.req(s)))
                .map((q) => (
                  <button key={q.id} class="chip" onClick={() => dispatch({ t: 'ask', q: q.id })}>
                    {q.text}
                  </button>
                ))}
              {npc.questions.every((q) => s.asked.includes(q.id) || (q.req && !q.req(s))) && (
                <small class="muted">Sem novas perguntas. Descubram mais coisas e voltem a falar com {npc.name.split(' ')[0]}.</small>
              )}
            </div>
          </>
        ) : (
          <div class="conv-empty muted">Escolham alguém para conversar. Vocês escrevem do celular de vocês, não do da Lena.</div>
        )}
      </div>
    </div>
  );
}

export function Dossie({ s }: { s: GameState }) {
  const me = session.me.id;
  const players = s.mode === 'sofa' ? Object.values(s.players).slice(0, 1) : Object.values(s.players).filter((p) => p.connected);
  const keys = s.pendrive.filter((e) => KEY_EVIDENCE.includes(e)).length;
  const ready = finalAnswers(s);
  const qs = FINAL_QUESTIONS.filter((q) => !('only' in q) || s.deductions.includes(q.only));
  return (
    <div class="dossie">
      <div class="card">
        <b>💾 Pendrive: {s.pendrive.length}/5</b> · provas-chave: <b class={keys >= 3 ? 'ok' : 'warn-text'}>{keys}</b>
        <ul class="pd-list">
          {s.pendrive.map((e) => (
            <li key={e}>
              {KEY_EVIDENCE.includes(e) ? '⭐ ' : ''}
              {evById[e]?.title}
            </li>
          ))}
          {s.pendrive.length === 0 && <li class="muted">Vazio. Salvem provas pelo botão 💾 nos cartões do mural.</li>}
        </ul>
        {keys < 3 && <small class="warn-text">Com menos de 3 provas-chave, ninguém vai conseguir publicar ou processar.</small>}
      </div>
      {qs.map((q) => {
        const votes = s.votes[q.id] ?? {};
        return (
          <div key={q.id} class="card vote">
            <b>{q.q}</b>
            <div class="opts">
              {q.options.map((o) => {
                const who = players.filter((p) => votes[p.id] === o.v).map((p) => p.name);
                return (
                  <button key={o.v} class={'opt' + (votes[me] === o.v ? ' mine' : '')} onClick={() => dispatch({ t: 'vote', id: me, q: q.id, value: o.v })}>
                    <span>{o.t}</span>
                    {who.length > 0 && s.mode !== 'sofa' && <small>{who.join(', ')}</small>}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
      <div class="card send">
        {ready ? (
          <button class="btn red big" onClick={() => confirm('Enviar o dossiê? Não dá para voltar atrás.') && dispatch({ t: 'finalize' })}>
            ✉️ Enviar dossiê e ir buscar a Lena
          </button>
        ) : (
          <small class="muted">{players.length > 1 ? 'Todos precisam votar igual em cada pergunta para enviar.' : 'Respondam todas as perguntas para enviar.'}</small>
        )}
      </div>
    </div>
  );
}
