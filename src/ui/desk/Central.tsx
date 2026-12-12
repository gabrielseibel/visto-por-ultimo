import { useState } from 'preact/hooks';
import type { GameState } from '../../engine/types';
import { COORDS, DOMAINS, PAGES, PLACES, PLATE_EVIDENCE, PLATES, ROUTES, RURAL, search, SITE_NAMES, norm, type Page } from '../../case/web';
import { dispatch, Img, PinBtn } from '../common';

// ---------------- Buscador ----------------
function PageView({ p, back }: { p: Page; back: () => void }) {
  return (
    <div class={'webpage site-' + p.site}>
      <div class="browser-bar">
        <button class="back" onClick={back}>
          ‹ resultados
        </button>
        <span class="url">🔒 {p.url}</span>
      </div>
      <div class="site-head">{SITE_NAMES[p.site]}</div>
      <article>
        <h2>{p.title}</h2>
        {p.date && <div class="date">{p.date}</div>}
        {p.img && (
          <figure>
            <Img id={p.img} class="page-img" />
            {p.imgCaption && <figcaption>{p.imgCaption}</figcaption>}
          </figure>
        )}
        {p.body.map((para, i) => (
          <div key={i}>
            <p>{para}</p>
            {p.pins
              ?.filter((x) => x.after === i)
              .map((x) => (
                <PinBtn key={x.ev} ev={x.ev} />
              ))}
          </div>
        ))}
      </article>
    </div>
  );
}

export function Buscador({ s }: { s: GameState }) {
  const [q, setQ] = useState('');
  const [res, setRes] = useState<{ q: string; pages: Page[]; tip?: string } | null>(null);
  const [page, setPage] = useState<Page | null>(null);
  const [hist, setHist] = useState<string[]>([]);
  const go = (query: string) => {
    const r = search(query);
    setRes({ q: query, ...r });
    setPage(null);
    if (query.trim()) setHist((h) => [query.trim(), ...h.filter((x) => x !== query.trim())].slice(0, 8));
  };
  if (page) return <PageView p={page} back={() => setPage(null)} />;
  return (
    <div class="buscador">
      <form
        class="search-form"
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
      >
        <span class="logo-achei">achei</span>
        <input value={q} onInput={(e) => setQ((e.target as HTMLInputElement).value)} placeholder="Pesquisar nomes, lugares, empresas…" />
        <button class="btn">Buscar</button>
      </form>
      {hist.length > 0 && (
        <div class="hist">
          {hist.map((h) => (
            <button
              key={h}
              class="chip"
              onClick={() => {
                setQ(h);
                go(h);
              }}
            >
              {h}
            </button>
          ))}
        </div>
      )}
      {!res && (
        <div class="search-help">
          <p>O buscador só encontra o que existe: nomes completos, lugares e empresas funcionam melhor que frases.</p>
          <p class="muted">Dica: o que o Celular lê em voz alta é a melhor fonte de palavras para pesquisar.</p>
        </div>
      )}
      {res && (
        <div class="results">
          <small class="muted">
            {res.pages.length} resultado{res.pages.length === 1 ? '' : 's'} para “{res.q}”
          </small>
          {res.pages.map((p) => (
            <button key={p.id} class="result" onClick={() => setPage(p)}>
              <small class="r-site">
                {SITE_NAMES[p.site]} · {p.url}
              </small>
              <b class="r-title">{p.title}</b>
              <span class="r-snip">{p.snippet}</span>
            </button>
          ))}
          {res.pages.length === 0 && <div class="no-res">{res.tip ?? 'Nenhum resultado. Tentem um nome completo ou um lugar.'}</div>}
        </div>
      )}
    </div>
  );
}

// ---------------- Mapa ----------------
export function Mapa({ s }: { s: GameState }) {
  const [sel, setSel] = useState<string | null>(null);
  const [a, setA] = useState('praca');
  const [b, setB] = useState('ponte');
  const [route, setRoute] = useState<(typeof ROUTES)[number] | null | 'none'>(null);
  const [coord, setCoord] = useState('');
  const [cres, setCres] = useState<string | null>(null);
  const showSitio = !!s.flags.mapa_sitio;
  const places = PLACES.filter((p) => !p.hidden || showSitio);
  const place = PLACES.find((p) => p.id === sel);
  const measure = () => {
    const r = ROUTES.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a));
    setRoute(r ?? 'none');
    if (r?.trail) dispatch({ t: 'flag', key: 'mapa_trilha' });
  };
  const goCoord = () => {
    const m = coord.replace(/,/g, ' ').replace(/\s+/g, ' ').trim().split(' ').map(Number);
    if (m.length < 2 || m.some(isNaN)) return setCres('Formato: -26.8123, -52.4017');
    const [lat, lng] = m;
    const hit = COORDS.find((c) => Math.abs(c.lat - lat) < 0.0015 && Math.abs(c.lng - lng) < 0.0015);
    if (hit) {
      setCres(hit.label);
      setSel(hit.place);
      if (hit.ev) dispatch({ t: 'flag', key: 'mapa_sitio' });
    } else if (lat < -26.9 || lat > -26.78 || lng < -52.47 || lng > -52.37) setCres('Fora da área do mapa de Rio Claro do Oeste.');
    else setCres('Área rural sem identificação.');
  };
  const trail = s.flags.mapa_trilha;
  return (
    <div class="mapa">
      <div class="map-wrap">
        <svg viewBox="0 0 1000 700" class="map-svg">
          <defs>
            <pattern id="fields" width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill="#dfe8cf" />
              <path d="M0 40 L40 0" stroke="#d2ddbd" stroke-width="6" />
            </pattern>
          </defs>
          <rect width="1000" height="700" fill="url(#fields)" />
          <rect x="250" y="230" width="460" height="340" rx="40" fill="#efe9dd" />
          {/* rio */}
          <path d="M-20 520 C 150 470, 300 430, 430 410 S 620 360, 700 300 S 820 200, 900 150 S 980 90, 1020 70" stroke="#8ec5e8" stroke-width="34" fill="none" />
          {/* trilha */}
          <path
            d="M470 395 C 560 380, 640 340, 700 290 S 790 210, 830 180"
            stroke={trail ? '#d63031' : '#b08d57'}
            stroke-width={trail ? 6 : 3}
            stroke-dasharray="10 8"
            fill="none"
          />
          {/* ferrovia */}
          <path d="M150 640 L 420 500 L 700 470 L 1000 430" stroke="#555" stroke-width="5" fill="none" />
          <path d="M150 640 L 420 500 L 700 470 L 1000 430" stroke="#fff" stroke-width="2" stroke-dasharray="6 10" fill="none" />
          {/* estradas */}
          <path d="M330 290 L 470 380 L 610 270" stroke="#fff" stroke-width="9" fill="none" />
          <path d="M470 380 L 760 560" stroke="#fff" stroke-width="9" fill="none" />
          <path d="M470 380 L 250 470 L 0 470" stroke="#fff" stroke-width="9" fill="none" />
          <path d="M610 270 L 830 175 L 900 70 L 960 20" stroke="#e5d3a8" stroke-width="7" fill="none" />
          <text x="20" y="460" font-size="15" fill="#555">← Vila Faxinal 40 km · Chapecó 70 km</text>
          <text x="700" y="455" font-size="13" fill="#555" transform="rotate(-4 700 455)">ferrovia</text>
          <text x="230" y="505" font-size="14" fill="#5a8fb5" font-style="italic">Rio Claro</text>
          {places.map((p) => (
            <g key={p.id} class={'mk mk-' + p.kind + (sel === p.id ? ' on' : '')} onClick={() => setSel(p.id)}>
              <circle cx={p.x} cy={p.y} r={sel === p.id ? 11 : 8} />
              <text x={p.x + 12} y={p.y + 5}>
                {p.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div class="map-tools">
        {place && (
          <div class="tool card">
            <b>{place.name}</b>
            <p>{place.info}</p>
            {place.id === 'sitio' && <PinBtn ev="ev_coord_sitio" />}
          </div>
        )}
        <div class="tool card">
          <b>📏 Medir rota</b>
          <div class="row2">
            <select value={a} onChange={(e) => setA((e.target as HTMLSelectElement).value)}>
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <span>→</span>
            <select value={b} onChange={(e) => setB((e.target as HTMLSelectElement).value)}>
              {places.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <button class="btn" onClick={measure}>
              Medir
            </button>
          </div>
          {route === 'none' && <p class="muted">Sem rota calculada entre esses pontos.</p>}
          {route && route !== 'none' && (
            <div>
              {route.trail && <p>🥾 {route.trail}</p>}
              <p>🚗 {route.road}</p>
              {route.ev && <PinBtn ev={route.ev} />}
            </div>
          )}
        </div>
        <div class="tool card">
          <b>🧭 Ir para coordenadas</b>
          <div class="row2">
            <input value={coord} onInput={(e) => setCoord((e.target as HTMLInputElement).value)} placeholder="-26.0000, -52.0000" />
            <button class="btn" onClick={goCoord}>
              Ir
            </button>
          </div>
          {cres && <p>{cres}</p>}
          {cres && showSitio && cres.includes('Kessler') && <PinBtn ev="ev_coord_sitio" />}
        </div>
      </div>
    </div>
  );
}

// ---------------- Registros ----------------
export function Registros({ s }: { s: GameState }) {
  const [tab, setTab] = useState<'placa' | 'dominio' | 'rural'>('placa');
  const [plate, setPlate] = useState('');
  const [pres, setPres] = useState<typeof PLATES | null>(null);
  const [dom, setDom] = useState('');
  const [dres, setDres] = useState<string | null>(null);
  const [rq, setRq] = useState('');
  const [rres, setRres] = useState<typeof RURAL | null>(null);
  const searchPlate = () => {
    const p = plate.toUpperCase().replace(/[^A-Z0-9?]/g, '');
    if (p.length < 5) return setPres([]);
    const re = new RegExp('^' + p.replace(/\?/g, '.') + '$');
    const res = PLATES.filter((x) => re.test(x.plate.replace('-', '')));
    setPres(res);
    if (res.some((x) => x.plate === 'QJT-5841') && res.length <= 3) dispatch({ t: 'flag', key: 'placa_consultada' });
  };
  const d = dres ? DOMAINS[dres] : null;
  return (
    <div class="registros">
      <div class="tabs light">
        <button class={tab === 'placa' ? 'on' : ''} onClick={() => setTab('placa')}>
          🚗 Consulta de placa
        </button>
        <button class={tab === 'dominio' ? 'on' : ''} onClick={() => setTab('dominio')}>
          🌐 Consulta de domínio
        </button>
        <button class={tab === 'rural' ? 'on' : ''} onClick={() => setTab('rural')}>
          🌾 Cadastro rural
        </button>
      </div>
      {tab === 'placa' && (
        <div class="reg card">
          <p class="muted">Consulta pública de veículos. Use “?” para caracteres desconhecidos (ex.: ABC-1?3?).</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              searchPlate();
            }}
          >
            <input class="mono" value={plate} onInput={(e) => setPlate((e.target as HTMLInputElement).value)} placeholder="QJT-????" maxLength={8} />
            <button class="btn">Consultar</button>
          </form>
          {pres && (
            <table class="reg-table">
              <thead>
                <tr>
                  <th>Placa</th>
                  <th>Veículo</th>
                  <th>Proprietário</th>
                  <th>Cidade</th>
                </tr>
              </thead>
              <tbody>
                {pres.map((x) => (
                  <tr key={x.plate}>
                    <td class="mono">{x.plate}</td>
                    <td>{x.car}</td>
                    <td>
                      {x.owner}
                      {PLATE_EVIDENCE[x.plate] && pres.length <= 3 && <PinBtn ev={PLATE_EVIDENCE[x.plate]} small />}
                    </td>
                    <td>{x.city}</td>
                  </tr>
                ))}
                {pres.length === 0 && (
                  <tr>
                    <td colSpan={4} class="muted">
                      Nenhum veículo encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      )}
      {tab === 'dominio' && (
        <div class="reg card">
          <p class="muted">Quem registrou um endereço de site (ex.: exemplo.com.br).</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const k = dom.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
              setDres(k);
            }}
          >
            <input class="mono" value={dom} onInput={(e) => setDom((e.target as HTMLInputElement).value)} placeholder="site.com.br" />
            <button class="btn">Consultar</button>
          </form>
          {dres && !d && <p class="muted">Domínio não encontrado ou protegido por privacidade.</p>}
          {d && (
            <div class="whois mono">
              <div>domínio: {dres}</div>
              <div>titular: {d.owner}</div>
              <div>e-mail: {d.email}</div>
              <div>criado: {d.created}</div>
              {d.ev && <PinBtn ev={d.ev} />}
            </div>
          )}
        </div>
      )}
      {tab === 'rural' && (
        <div class="reg card">
          <p class="muted">Cadastro de propriedades rurais do município. Pesquise por nome, linha ou lote.</p>
          <form
            class="row2"
            onSubmit={(e) => {
              e.preventDefault();
              const q = norm(rq);
              if (q.length < 3) return setRres([]);
              const hit = RURAL.filter((r) => norm(`${r.nome} ${r.linha} lote ${r.lote}`).includes(q));
              const lines = new Set(hit.map((h) => h.linha));
              setRres(RURAL.filter((r) => lines.has(r.linha) && (hit.includes(r) || hit.length > 0)));
            }}
          >
            <input value={rq} onInput={(e) => setRq((e.target as HTMLInputElement).value)} placeholder="Nome, Linha ou lote" />
            <button class="btn">Pesquisar</button>
          </form>
          {rres && (
            <table class="reg-table">
              <thead>
                <tr>
                  <th>Lote</th>
                  <th>Linha</th>
                  <th>Propriedade</th>
                  <th>Área</th>
                  <th>Telefone</th>
                </tr>
              </thead>
              <tbody>
                {rres.map((r) => (
                  <tr key={r.linha + r.lote}>
                    <td>{r.lote}</td>
                    <td>{r.linha}</td>
                    <td>{r.nome}</td>
                    <td>{r.area}</td>
                    <td class="mono">{r.tel}</td>
                  </tr>
                ))}
                {rres.length === 0 && (
                  <tr>
                    <td colSpan={5} class="muted">
                      Nada encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
          {rres?.some((r) => r.lote === '15' && r.linha === 'Linha Tigre') && (
            <div class="reg-pin">
              <small>O lote 14 (Kessler) faz divisa com o lote 15.</small>
              <PinBtn ev="ev_vizinho_alcides" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const _pages = PAGES;
