import { useEffect, useRef, useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { BACKUP_CODE, PLAYLISTS, ZIP_PASSWORDS } from '../../case/phone';
import { dispatch, Img, PinBtn } from '../common';
import { playInterview, type Mixer } from '../audio';

function Slider({ label, v, set }: { label: string; v: number; set: (n: number) => void }) {
  return (
    <label class="slider">
      <span>{label}</span>
      <input type="range" min={0} max={100} value={v} onInput={(e) => set(Number((e.target as HTMLInputElement).value))} />
      <b>{v}</b>
    </label>
  );
}

function FotoLab({ s }: { s: GameState }) {
  const [sharp, setSharp] = useState(10);
  const [contrast, setContrast] = useState(40);
  const [expo, setExpo] = useState(35);
  const ok = sharp >= 75 && contrast >= 60 && contrast <= 85 && expo >= 60 && expo <= 80;
  const done = !!s.flags.placa_ok;
  useEffect(() => {
    if (ok && !done) {
      const t = setTimeout(() => dispatch({ t: 'flag', key: 'placa_ok' }), 700);
      return () => clearTimeout(t);
    }
  }, [ok, done]);
  const score = Math.round(
    (Math.min(1, sharp / 75) * 0.4 + (contrast >= 60 && contrast <= 85 ? 1 : 1 - Math.min(Math.abs(contrast - 72), 60) / 60) * 0.3 + (expo >= 60 && expo <= 80 ? 1 : 1 - Math.min(Math.abs(expo - 70), 60) / 60) * 0.3) * 100,
  );
  const s2 = done ? 100 : sharp;
  return (
    <div class="lab-panel">
      <div class="lab-photo">
        <Img
          id="cam_borrada"
          class="lab-img"
          style={{
            filter: `blur(${((100 - s2) / 100) * 5}px) contrast(${(done ? 72 : contrast) / 50}) brightness(${(done ? 70 : expo) / 50})`,
          }}
        />
        <Img
          id="cam_borrada_nitida"
          class="lab-img lab-sharp"
          style={{
            opacity: ok || done ? 1 : Math.max(0, (score - 55) / 45) * 0.75,
            filter: `contrast(${(done ? 72 : contrast) / 50}) brightness(${(done ? 70 : expo) / 50})`,
          }}
        />
        {(ok || done) && (
          <>
            <div class="plate-box">
              <div class="plate">QJT-?8?1</div>
            </div>
            <div class="annot a1">3 homens</div>
            <div class="annot a2">algo passa de mão em mão</div>
            <div class="annot a3">picape branca</div>
          </>
        )}
      </div>
      <div class="lab-controls">
        <Slider label="Nitidez" v={sharp} set={setSharp} />
        <Slider label="Contraste" v={contrast} set={setContrast} />
        <Slider label="Exposição" v={expo} set={setExpo} />
        <div class="meter">
          <span>Legibilidade</span>
          <div class="meter-bar">
            <i style={{ width: (done ? 100 : score) + '%' }} />
          </div>
        </div>
        {done && (
          <div class="lab-result">
            <b>Placa parcial: QJT-?8?1</b>
            <p>Dois dígitos ilegíveis. Três vultos, um entregando algo ao outro, ao lado de uma picape branca.</p>
            <PinBtn ev="ev_placa_parcial" />
          </div>
        )}
      </div>
    </div>
  );
}

function AudioLab({ s }: { s: GameState }) {
  const [low, setLow] = useState(50);
  const [mid, setMid] = useState(100);
  const [high, setHigh] = useState(50);
  const [playing, setPlaying] = useState(false);
  const mix = useRef<Mixer | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const raf = useRef(0);
  useEffect(() => {
    mix.current?.setBands(low, mid, high);
  }, [low, mid, high]);
  useEffect(() => () => stop(), []);
  const stop = () => {
    mix.current?.stop();
    mix.current = null;
    cancelAnimationFrame(raf.current);
    setPlaying(false);
  };
  const play = () => {
    if (playing) return stop();
    const m = playInterview();
    m.setBands(low, mid, high);
    mix.current = m;
    setPlaying(true);
    dispatch({ t: 'flag', key: 'audio_tocado' });
    const data = new Uint8Array(m.analyser.frequencyBinCount);
    const draw = () => {
      const c = canvas.current;
      if (c && mix.current) {
        const g = c.getContext('2d')!;
        mix.current.analyser.getByteFrequencyData(data);
        g.clearRect(0, 0, c.width, c.height);
        const w = c.width / data.length;
        data.forEach((v, i) => {
          const h = (v / 255) * c.height;
          g.fillStyle = i < 10 ? '#e67e22' : i < 40 ? '#3498db' : '#9b59b6';
          g.fillRect(i * w, c.height - h, w - 1, h);
        });
      }
      raf.current = requestAnimationFrame(draw);
    };
    draw();
  };
  const heard = !!s.flags.audio_tocado;
  const bell = heard && mid <= 25 && high >= 70;
  const train = heard && mid <= 25 && low >= 70;
  useEffect(() => {
    if (bell && !s.flags.sino_ok) dispatch({ t: 'flag', key: 'sino_ok' });
    if (train && !s.flags.trem_ok) dispatch({ t: 'flag', key: 'trem_ok' });
  }, [bell, train]);
  return (
    <div class="lab-panel">
      <div class="audio-viz">
        <div class="file-name">entrevista_P_10-03.m4a · 3:12</div>
        <canvas ref={canvas} width={480} height={120} />
        <button class="btn big" onClick={play}>
          {playing ? '⏹ Parar' : '▶ Tocar'}
        </button>
        <small class="muted">Use fones ou o som do aparelho. Abaixem a voz para ouvir o que está ao fundo.</small>
      </div>
      <div class="lab-controls">
        <Slider label="Graves" v={low} set={setLow} />
        <Slider label="Voz" v={mid} set={setMid} />
        <Slider label="Agudos" v={high} set={setHigh} />
        <div class="detect">
          <div class={s.flags.sino_ok ? 'found' : ''}>{s.flags.sino_ok ? '🔔 Sino de igreja: 3 badaladas (15h)' : '🔔 agudos: ?'}</div>
          <div class={s.flags.trem_ok ? 'found' : ''}>{s.flags.trem_ok ? '🚂 Trem de carga passando nos trilhos' : '🚂 graves: ?'}</div>
        </div>
        {s.flags.sino_ok && s.flags.trem_ok && (
          <div class="lab-result">
            <b>Ao fundo: sino da igreja às 15h e um trem de carga.</b>
            <p>A Central pode procurar no mapa onde as duas coisas se ouvem juntas.</p>
            <PinBtn ev="ev_fundo_audio" />
          </div>
        )}
      </div>
    </div>
  );
}

function BackupLab({ s }: { s: GameState }) {
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [time, setTime] = useState('');
  const [terr, setTerr] = useState('');
  const [view, setView] = useState<'msg' | 'som'>('msg');
  const [sortDate, setSortDate] = useState(false);
  const [answer, setAnswer] = useState('');
  const [aerr, setAerr] = useState(false);
  if (!s.flags.backup_montado)
    return (
      <div class="lab-panel single">
        <div class="card">
          <b>💾 Leitor de backup</b>
          <p class="muted">Precisa do código de recuperação do aparelho (fica nas Configurações do celular).</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const c = code.toUpperCase().replace(/[^A-Z0-9]/g, '');
              if (c === BACKUP_CODE.replace('-', '')) dispatch({ t: 'flag', key: 'backup_montado' });
              else setErr('Código inválido.');
            }}
          >
            <input class="mono" value={code} onInput={(e) => setCode((e.target as HTMLInputElement).value)} placeholder="XXX-XXX" />
            <button class="btn">Montar backup</button>
          </form>
          {err && <p class="err">{err}</p>}
        </div>
      </div>
    );
  const pl = PLAYLISTS[0];
  const toDate = (d: string) => Number(d.split('/')[1]) * 100 + Number(d.split('/')[0]);
  const tracks = sortDate ? [...pl.tracks].sort((a, b) => toDate(a.added) - toDate(b.added)) : pl.tracks;
  return (
    <div class="lab-panel single">
      <div class="tabs light">
        <button class={view === 'msg' ? 'on' : ''} onClick={() => setView('msg')}>
          Itens apagados
        </button>
        <button class={view === 'som' ? 'on' : ''} onClick={() => setView('som')}>
          Som · playlists
        </button>
      </div>
      {view === 'msg' && (
        <div class="card">
          <b>Restaurar item apagado</b>
          <p class="muted">O backup tem 38 itens apagados. Informe o horário exato (HH:MM) de um deles para restaurar.</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const t = time.replace(/[^0-9]/g, '');
              if (t === '2305') {
                dispatch({ t: 'flag', key: 'audio_recuperado' });
                setTerr('');
              } else setTerr('Nenhum item apagado nesse horário.');
            }}
          >
            <input class="mono" value={time} onInput={(e) => setTime((e.target as HTMLInputElement).value)} placeholder="HH:MM" maxLength={5} />
            <button class="btn">Restaurar</button>
          </form>
          {terr && <p class="err">{terr}</p>}
          {s.flags.audio_recuperado && (
            <div class="lab-result">
              <b>🎤 Áudio para Júlia · sexta 13/03, 23:05 · 0:14</b>
              <p class="quote">“Ju, se alguém perguntar, diz que eu fui embora com o Diego. Eu não fui. Não posso falar agora. Não confia em ninguém da prefeitura.”</p>
              <PinBtn ev="ev_audio_recuperado" />
            </div>
          )}
        </div>
      )}
      {view === 'som' && (
        <div class="card">
          <b>Playlist “{pl.name}”</b>
          <label class="check">
            <input type="checkbox" checked={sortDate} onChange={() => setSortDate(!sortDate)} /> ordenar por data de inclusão
          </label>
          <table class="reg-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Música</th>
                <th>Artista</th>
                <th>Incluída em</th>
              </tr>
            </thead>
            <tbody>
              {tracks.map((t, i) => (
                <tr key={t.t}>
                  <td>{i + 1}</td>
                  <td>{t.t}</td>
                  <td>{t.a}</td>
                  <td class="mono">{t.added}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const ok = answer.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').includes('linhatigre');
              if (ok) dispatch({ t: 'flag', key: 'playlist_ok' });
              setAerr(!ok);
            }}
          >
            <input value={answer} onInput={(e) => setAnswer((e.target as HTMLInputElement).value)} placeholder="A playlist esconde alguma mensagem?" />
            <button class="btn">Conferir</button>
          </form>
          {aerr && <p class="err">Não parece ser isso.</p>}
          {s.flags.playlist_ok && (
            <div class="lab-result">
              <b>L · I · N · H · A · T · I · G · R · E</b>
              <PinBtn ev="ev_playlist_linha_tigre" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const PLANILHA = [
  ['15/03 (ano passado)', 'NF 1021', 'Vale Forte', 'R$ 720.000,00', 'Fundação · lotes 1–48'],
  ['02/05', 'NF 1022', 'Vale Forte', 'R$ 715.000,00', 'Alvenaria'],
  ['02/05', 'NF 1023', 'Vale Forte', 'R$ 710.000,00', 'Cobertura'],
  ['02/05', 'NF 1024', 'Vale Forte', 'R$ 718.000,00', 'Instalações'],
  ['19/08', 'NF 1077', 'Vale Forte', 'R$ 722.000,00', 'Acabamento'],
  ['30/10', 'NF 1102', 'Vale Forte', 'R$ 715.000,00', 'Entrega final'],
];

function ZipLab({ s }: { s: GameState }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState(false);
  if (!s.flags.zip_aberto)
    return (
      <div class="lab-panel single">
        <div class="card">
          <b>🗜️ renascer.zip</b>
          <p class="muted">Arquivo protegido por senha.</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const ok = ZIP_PASSWORDS.includes(pw.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''));
              if (ok) dispatch({ t: 'flag', key: 'zip_aberto' });
              setErr(!ok);
            }}
          >
            <input value={pw} onInput={(e) => setPw((e.target as HTMLInputElement).value)} placeholder="senha" type="text" autocomplete="off" />
            <button class="btn">Abrir</button>
          </form>
          {err && <p class="err">Senha incorreta.</p>}
        </div>
      </div>
    );
  return (
    <div class="lab-panel single">
      <div class="card sheet">
        <b>📊 pagamentos_loteamento.xlsx</b>
        <table class="reg-table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Nota</th>
              <th>Favorecido</th>
              <th>Valor</th>
              <th>Etapa</th>
            </tr>
          </thead>
          <tbody>
            {PLANILHA.map((r, i) => (
              <tr key={i} class={r[0] === '02/05' ? 'hl' : ''}>
                {r.map((c, j) => (
                  <td key={j} class={j === 3 ? 'mono' : ''}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
            <tr class="total">
              <td colSpan={3}>Total pago</td>
              <td class="mono">R$ 4.300.000,00</td>
              <td>Casas entregues: 0</td>
            </tr>
          </tbody>
        </table>
        <p class="muted">Comentário na célula F2: “aprovado por R.V. · não lançar no portal”</p>
        <PinBtn ev="ev_planilhas" />
      </div>
    </div>
  );
}

export function Lab({ s }: { s: GameState }) {
  const [tab, setTab] = useState<'foto' | 'audio' | 'backup' | 'zip'>('backup');
  const items = [
    { id: 'backup' as const, name: '💾 Backup', ok: true },
    { id: 'foto' as const, name: '🖼️ Foto', ok: !!s.flags.lab_foto },
    { id: 'audio' as const, name: '🎧 Áudio', ok: !!s.flags.lab_audio },
    { id: 'zip' as const, name: '🗜️ Arquivo', ok: !!s.flags.zip_enviado },
  ];
  return (
    <div class="lab">
      <div class="tabs light">
        {items.map((it) => (
          <button key={it.id} class={(tab === it.id ? 'on' : '') + (it.ok ? '' : ' locked')} onClick={() => setTab(it.id)}>
            {it.name}
            {!it.ok && ' 🔒'}
          </button>
        ))}
      </div>
      {tab === 'backup' && <BackupLab s={s} />}
      {tab === 'foto' && (s.flags.lab_foto ? <FotoLab s={s} /> : <Waiting what="uma foto" from="Galeria ou Câmera" />)}
      {tab === 'audio' && (s.flags.lab_audio ? <AudioLab s={s} /> : <Waiting what="uma gravação" from="Gravador" />)}
      {tab === 'zip' && (s.flags.zip_enviado ? <ZipLab s={s} /> : <Waiting what="um arquivo" from="Correio (anexos baixados com Wi-Fi)" />)}
    </div>
  );
}

const Waiting = ({ what, from }: { what: string; from: string }) => (
  <div class="lab-panel single">
    <div class="card waiting">
      <p>Nada aqui ainda.</p>
      <p class="muted">
        Quem está com o Celular pode enviar {what} para o laboratório pelo app {from}.
      </p>
    </div>
  </div>
);
