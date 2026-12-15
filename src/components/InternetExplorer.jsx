import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LINKS, PROFILE, SKILLS } from '../data/content';
import { icon, HIDAYAH_ICON } from '../data/fs';

// A tiny 1998 web about Harris. Every page is local; real sites open in a new tab.
const HOME = 'http://harris.home/';
const SEEK = 'http://seek.home/';

const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } },
};

const FAVORITES = [
  ['Harris Home Page', HOME],
  ['Projects', HOME + 'projects'],
  ['Hidayah', HOME + 'projects/hidayah'],
  ['Findustad', HOME + 'projects/findustad'],
  ['Skills', HOME + 'skills'],
  ['Data Science', HOME + 'data-science'],
  ['FilmHex', HOME + 'filmhex'],
  ['Guestbook', HOME + 'guestbook'],
  ['Seek98 Search', SEEK],
];

// Searchable summary of each page, for Seek98.
const INDEX = [
  [HOME, 'Harris Home Page', 'software engineer kohat pakistan ai mobile web apps react native python'],
  [HOME + 'about', 'About Harris', 'about education bsc software engineering kust certifications deeplearning.ai ibm aspire leaders'],
  [HOME + 'projects', 'Projects', 'projects hidayah findustad portfolio data science'],
  [HOME + 'projects/hidayah', 'Hidayah 2.0', 'hidayah quran hadith islamic app rag faiss fastapi expo react native ai final year project'],
  [HOME + 'projects/findustad', 'Findustad', 'findustad marketplace services ustad roman urdu ai classifier supabase'],
  [HOME + 'skills', 'Skills', SKILLS.flatMap((s) => s.items).join(' ').toLowerCase()],
  [HOME + 'data-science', 'Data Science', 'machine learning tensorflow spacex falcon 9 ibm capstone dash folium sql ironpulse pandas'],
  [HOME + 'filmhex', 'FilmHex', 'filmhex colorist colour grading davinci resolve youtube'],
  [HOME + 'guestbook', 'Guestbook', 'guestbook sign message visitors'],
];

const S = {
  page: { fontFamily: "'Times New Roman', Times, serif", fontSize: 16, color: '#000', padding: '14px 18px', minHeight: '100%', boxSizing: 'border-box' },
  tiled: { backgroundColor: '#fffdf3', backgroundImage: 'radial-gradient(#e8e2c8 1px, transparent 1px)', backgroundSize: '12px 12px' },
  h1: { fontSize: 30, color: '#000080', margin: '4px 0 8px', fontFamily: "'Times New Roman', serif" },
  h2: { fontSize: 21, color: '#800000', margin: '16px 0 6px' },
  link: { color: '#0000ee', textDecoration: 'underline', cursor: 'pointer' },
  hr: { border: 0, borderTop: '2px groove #c0c0c0', margin: '12px 0' },
};

const Marquee = ({ children }) => (
  <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', background: '#000080', color: '#ffff00', padding: '3px 0', fontFamily: 'Arial', fontSize: 13 }}>
    <div className="ie-marquee"><span>{children}</span></div>
  </div>
);

const Counter = ({ value }) => (
  <span style={{ display: 'inline-flex', gap: 1, verticalAlign: 'middle' }}>
    {String(value).padStart(6, '0').split('').map((d, i) => (
      <span key={i} style={{ background: '#000', color: '#39ff14', fontFamily: 'Courier New, monospace', fontSize: 15, padding: '0 3px' }}>{d}</span>
    ))}
  </span>
);

const UnderConstruction = () => (
  <div style={{
    margin: '10px 0', padding: '6px 10px', fontFamily: 'Arial', fontWeight: 'bold', fontSize: 12, color: '#000',
    background: 'repeating-linear-gradient(45deg, #ffd800 0 12px, #000 12px 24px)',
  }}>
    <span style={{ background: '#ffd800', padding: '2px 6px' }}>More projects under construction - check back soon</span>
  </div>
);

const GoCtx = createContext(() => {});

const A = ({ to, children }) => {
  const go = useContext(GoCtx);
  return <span role="link" tabIndex={0} style={S.link} onClick={() => go(to)} onKeyDown={(e) => e.key === 'Enter' && go(to)}>{children}</span>;
};
const Ext = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" style={S.link}>{children}</a>;
const Nav = () => (
  <div style={{ fontFamily: 'Arial', fontSize: 13, margin: '6px 0 10px' }}>
    [ <A to={HOME}>Home</A> | <A to={HOME + 'about'}>About</A> | <A to={HOME + 'projects'}>Projects</A> | <A to={HOME + 'skills'}>Skills</A> | <A to={HOME + 'data-science'}>Data Science</A> | <A to={HOME + 'filmhex'}>FilmHex</A> | <A to={HOME + 'guestbook'}>Guestbook</A> ]
  </div>
);

const InternetExplorer = ({ startUrl = HOME, onOpenWindow }) => {
  const [history, setHistory] = useState([startUrl]);
  const [pos, setPos] = useState(0);
  const url = history[pos];
  const [typed, setTyped] = useState(url);
  const [favOpen, setFavOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hits] = useState(() => { const n = store.get('h98_hits', 0) + 1; store.set('h98_hits', n); return n; });

  useEffect(() => { setTyped(url); }, [url]);

  const go = (to) => {
    let next = to.trim();
    if (!next) return;
    if (!/^https?:\/\//i.test(next)) {
      next = /^[\w-]+(\.[\w-]+)+/.test(next) ? 'http://' + next : SEEK + '?q=' + encodeURIComponent(next);
    }
    if (/^http:\/\/(harris|seek)\.home$/i.test(next)) next += '/';
    setHistory([...history.slice(0, pos + 1), next]);
    setPos(pos + 1);
    setFavOpen(false);
    setLoading(true);
    setTimeout(() => setLoading(false), 350);
  };

  const pages = {
    '': () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <Marquee>*** Welcome to Harris's Home Page *** Now with 100% more AI *** Try Hidayah.exe in My Projects *** Sign my guestbook! ***</Marquee>
        <h1 style={{ ...S.h1, textAlign: 'center', fontSize: 34 }}>Harris's Home Page</h1>
        <p style={{ textAlign: 'center', margin: 0 }}><i>{PROFILE.title} &middot; {PROFILE.location}</i></p>
        <Nav />
        <div className="ie-home-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 190px', gap: 14, alignItems: 'start' }}>
          <div>
            <p>{PROFILE.about}</p>
            <h2 style={S.h2}>What's new</h2>
            <ul>
              <li><b>Hidayah.exe</b> now runs right here. <A to={HOME + 'projects/hidayah'}>Read more</A></li>
              <li>Working on the AI assistant for <A to={HOME + 'projects/findustad'}>Findustad</A></li>
              <li>Data science notes: <A to={HOME + 'data-science'}>SpaceX, TensorFlow and more</A></li>
            </ul>
          </div>
          <div>
            <div style={{ border: '3px ridge #c0c0c0', background: '#fff', padding: 8, fontFamily: 'Arial', fontSize: 12 }}>
              <b>Cool links</b>
              <ul style={{ paddingLeft: 16, margin: '6px 0' }}>
                <li><Ext href={LINKS.github}>My GitHub</Ext></li>
                <li><Ext href={LINKS.linkedin}>My LinkedIn</Ext></li>
                <li><Ext href={LINKS.filmhex}>FilmHex</Ext></li>
                <li><A to={SEEK}>Seek98 search</A></li>
              </ul>
            </div>
          </div>
        </div>
        <UnderConstruction />
        <hr style={S.hr} />
        <p style={{ textAlign: 'center', fontFamily: 'Arial', fontSize: 12 }}>
          You are visitor number <Counter value={hits} /> <span style={{ color: '#555' }}>(from this browser)</span><br />
          Best viewed in Internet Explorer at 800x600
        </p>
      </div>
    ),
    about: () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <h1 style={S.h1}>About Me</h1>
        <Nav />
        <p>{PROFILE.about}</p>
        <h2 style={S.h2}>Education</h2>
        <p>{PROFILE.education}</p>
        <h2 style={S.h2}>Certifications</h2>
        <ul>{PROFILE.certs.map((c) => <li key={c}>{c}</li>)}</ul>
        <h2 style={S.h2}>Activities</h2>
        <ul>{PROFILE.activities.map((c) => <li key={c}>{c}</li>)}</ul>
        <h2 style={S.h2}>Find me</h2>
        <p><Ext href={LINKS.github}>github.com/sourceHarris</Ext> &middot; <Ext href={LINKS.linkedin}>linkedin.com/in/sourceharris</Ext></p>
      </div>
    ),
    projects: () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <h1 style={S.h1}>Projects</h1>
        <Nav />
        {[
          ['Hidayah 2.0', HOME + 'projects/hidayah', 'AI Islamic companion: Quran, Hadith, prayer, and a RAG assistant that cites its sources. My final year project.'],
          ['Findustad', HOME + 'projects/findustad', 'Local services marketplace. I build its AI assistant that understands requests in Roman Urdu.'],
          ['Data Science', HOME + 'data-science', 'SpaceX landing prediction, a TensorFlow digit classifier, and a leakage-safe data pipeline.'],
          ['Windows 98 Portfolio', HOME, 'The site you are using right now.'],
        ].map(([t, to, d]) => (
          <div key={t} style={{ border: '2px outset #c0c0c0', background: '#fff', padding: '8px 10px', margin: '8px 0' }}>
            <b style={{ fontSize: 18 }}><A to={to}>{t}</A></b>
            <div>{d}</div>
          </div>
        ))}
      </div>
    ),
    'projects/hidayah': () => (
      <div style={{ ...S.page, background: '#f3faf6' }}>
        <h1 style={{ ...S.h1, color: '#0b4d3a', display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={HIDAYAH_ICON} alt="" style={{ width: 32, height: 32 }} /> Hidayah 2.0
        </h1>
        <Nav />
        <p><b>An Islamic companion app with an AI that answers from real sources.</b> My final year project.</p>
        <p>
          <button onClick={() => onOpenWindow?.('hidayahApp')} style={{ fontWeight: 'bold' }}>Launch Hidayah.exe</button>{' '}
          <Ext href={LINKS.hidayah}>Source on GitHub</Ext>
        </p>
        <h2 style={S.h2}>Features</h2>
        <ul>
          <li>Full Quran offline: 6,236 ayahs in Arabic, Urdu and English</li>
          <li>10 Hadith collections, streamed recitation, prayer times, Qibla</li>
          <li>Tasbih, du'a book, daily checklist and habit tracker</li>
        </ul>
        <h2 style={S.h2}>How the AI works</h2>
        <ol>
          <li>Reads the emotion behind the question</li>
          <li>Searches 18,265 Quran and Hadith records with FAISS</li>
          <li>Answers only from what it found, with citations</li>
          <li>Refuses fatwas and role-play; falls back honestly</li>
        </ol>
        <p style={{ fontFamily: 'Arial', fontSize: 12, color: '#444' }}>Stack: Python, LangChain, FAISS, Sentence-Transformers, Hugging Face, FastAPI, PostgreSQL. App front-end: React Native (Expo)</p>
      </div>
    ),
    'projects/findustad': () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <h1 style={S.h1}>Findustad</h1>
        <Nav />
        <p><b>Connecting people with skilled local service providers - the "ustads".</b> Team project; I build the AI features.</p>
        <h2 style={S.h2}>The AI service-intake assistant</h2>
        <div style={{ border: '2px inset #c0c0c0', background: '#fff', padding: 10, fontFamily: 'Courier New, monospace', fontSize: 14 }}>
          Customer: "AC thanda nahi kar raha"<br />
          Assistant: maps it to the right service, or asks a clarifying question
        </div>
        <ul>
          <li>Understands English, Urdu and Roman Urdu</li>
          <li>Chooses from 6 categories and 33 services - or asks</li>
          <li>Never quotes prices or promises availability</li>
          <li>Tested on a 50-message Roman Urdu benchmark</li>
        </ul>
        <p><i>Live demo coming to My Projects &gt; Findustad.</i></p>
      </div>
    ),
    skills: () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <h1 style={S.h1}>Skills</h1>
        <Nav />
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', border: '2px outset #c0c0c0', background: '#fff' }}>
          {SKILLS.map((s) => (
            <React.Fragment key={s.group}>
              <div style={{ background: '#000080', color: '#fff', fontWeight: 'bold', padding: 6, borderBottom: '1px solid #fff' }}>{s.group}</div>
              <div style={{ padding: 6, borderBottom: '1px solid #ccc' }}>{s.items.join(', ')}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    ),
    'data-science': () => (
      <div style={{ ...S.page, ...S.tiled }}>
        <h1 style={S.h1}>Data Science</h1>
        <Nav />
        <h2 style={S.h2}>SpaceX Falcon 9 landing prediction</h2>
        <p>IBM Data Science capstone: API and web-scraped launch data, SQL, Folium maps, a Dash dashboard and classification models. <Ext href={LINKS.spacex}>Repo</Ext></p>
        <h2 style={S.h2}>Handwritten digit classifier</h2>
        <p>TensorFlow network (0 vs 1): 1,763 of 1,764 unseen test images correct. <Ext href={LINKS.mlSpec}>Repo</Ext></p>
        <h2 style={S.h2}>IronPulse</h2>
        <p>Gym booking data pipeline, split by member so nobody appears in both training and testing. <Ext href={LINKS.ironpulse}>Repo</Ext></p>
      </div>
    ),
    filmhex: () => (
      <div style={{ ...S.page, background: 'linear-gradient(135deg, #0f3d3e 0%, #0f3d3e 45%, #c4682c 100%)', color: '#fff' }}>
        <h1 style={{ ...S.h1, color: '#ffd9b3' }}>FilmHex</h1>
        <div style={{ color: '#fff' }}><Nav /></div>
        <p>Outside of software, I'm a colorist and the founder of FilmHex, a colour grading brand.</p>
        <ul>
          <li>Manual, node-based grading in DaVinci Resolve</li>
          <li>Teaching colour grading to beginners on YouTube</li>
        </ul>
        <p><a href={LINKS.filmhex} target="_blank" rel="noreferrer" style={{ color: '#ffd9b3' }}>Visit filmhex.com</a></p>
      </div>
    ),
    guestbook: () => <Guestbook />,
  };

  const page = useMemo(() => {
    if (url.toLowerCase().startsWith(SEEK)) return { kind: 'seek' };
    if (url.toLowerCase().startsWith(HOME)) {
      const key = url.slice(HOME.length).replace(/\/+$/, '').toLowerCase();
      return pages[key] ? { kind: 'page', key } : { kind: '404' };
    }
    return { kind: 'outside' };
  }, [url]); // eslint-disable-line react-hooks/exhaustive-deps

  const query = page.kind === 'seek' ? decodeURIComponent((url.split('?q=')[1] || '').replace(/\+/g, ' ')) : '';

  const body = () => {
    if (page.kind === 'page') return pages[page.key]();
    if (page.kind === 'seek') {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      const results = words.length ? INDEX.filter(([, t, k]) => words.some((w) => (t + ' ' + k).toLowerCase().includes(w))) : [];
      return (
        <div style={{ ...S.page, background: '#fff' }}>
          <h1 style={{ ...S.h1, fontFamily: 'Arial', fontStyle: 'italic', color: '#cc0000' }}>Seek<span style={{ color: '#000080' }}>98</span></h1>
          <form onSubmit={(e) => { e.preventDefault(); go(SEEK + '?q=' + encodeURIComponent(e.target.q.value)); }} style={{ display: 'flex', gap: 6 }}>
            <input name="q" defaultValue={query} style={{ flexGrow: 1 }} aria-label="Search" />
            <button type="submit">Seek!</button>
          </form>
          {words.length > 0 && <p style={{ fontFamily: 'Arial', fontSize: 12 }}>{results.length} result(s) for <b>{query}</b></p>}
          {results.map(([to, t]) => <p key={to}><A to={to}>{t}</A><br /><span style={{ color: '#008000', fontSize: 13 }}>{to}</span></p>)}
          {words.length > 0 && results.length === 0 && <p>No pages found. Try <A to={SEEK + '?q=hidayah'}>hidayah</A>, <A to={SEEK + '?q=python'}>python</A> or <A to={SEEK + '?q=roman urdu'}>roman urdu</A>.</p>}
        </div>
      );
    }
    if (page.kind === 'outside') {
      return (
        <div style={{ ...S.page, background: '#fff' }}>
          <h1 style={{ ...S.h1, fontSize: 22 }}>This computer is stuck in 1998</h1>
          <p>The modem can't reach <b>{url}</b> from inside this desktop.</p>
          <p><a href={url} target="_blank" rel="noreferrer" style={S.link}>Open it in a real browser tab</a> or go <A to={HOME}>home</A>.</p>
        </div>
      );
    }
    return (
      <div style={{ ...S.page, background: '#fff', fontFamily: 'Arial' }}>
        <h1 style={{ ...S.h1, fontFamily: 'Arial', fontSize: 20 }}>The page cannot be displayed</h1>
        <p>The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <hr style={S.hr} />
        <p>Try the <A to={HOME}>home page</A> or <A to={SEEK}>Seek98</A>.</p>
        <p style={{ color: '#666', fontSize: 12 }}>HTTP 404 - File not found</p>
      </div>
    );
  };

  const title = page.kind === 'page' ? (FAVORITES.find(([, u]) => u.replace(/\/$/, '') === url.replace(/\/$/, ''))?.[0] || 'Harris Home Page') : page.kind === 'seek' ? 'Seek98' : 'Cannot find server';

  return (
    <GoCtx.Provider value={go}>
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#c0c0c0', position: 'relative' }}>
      <div style={{ display: 'flex', gap: 3, padding: 3, alignItems: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => setPos(pos - 1)} disabled={pos === 0} style={{ minWidth: 54 }}>&larr; Back</button>
        <button onClick={() => setPos(pos + 1)} disabled={pos >= history.length - 1} style={{ minWidth: 54 }}>Forward &rarr;</button>
        <button onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 350); }} style={{ minWidth: 54 }}>Refresh</button>
        <button onClick={() => go(HOME)} style={{ minWidth: 54 }}>Home</button>
        <button onClick={() => go(SEEK)} style={{ minWidth: 54 }}>Search</button>
        <button onClick={() => setFavOpen(!favOpen)} style={{ minWidth: 64, fontWeight: favOpen ? 'bold' : 'normal' }}>Favorites</button>
      </div>
      {favOpen && (
        <div style={{ position: 'absolute', top: 30, right: 6, zIndex: 5, background: '#c0c0c0', boxShadow: 'inset -1px -1px #0a0a0a, inset 1px 1px #fff, 2px 2px 4px rgba(0,0,0,.4)', padding: 2, minWidth: 180 }}>
          {FAVORITES.map(([name, to]) => (
            <div key={to} className="menu-row" onClick={() => go(to)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 8px', fontSize: 12, cursor: 'pointer' }}>
              <img src={icon('world_star-0')} alt="" style={{ width: 16, height: 16 }} /> {name}
            </div>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); go(typed); }} style={{ display: 'flex', gap: 5, padding: '0 3px 3px', alignItems: 'center' }}>
        <span style={{ fontSize: 11 }}>Address</span>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} style={{ flexGrow: 1 }} aria-label="Address" />
        <button type="submit" style={{ minWidth: 40 }}>Go</button>
      </form>
      <div style={{ flexGrow: 1, minHeight: 0, background: 'white', boxShadow: 'inset -1px -1px #fff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080', overflow: 'auto', padding: 2 }}>
        {loading ? <div style={{ padding: 20, fontFamily: 'Arial', fontSize: 13 }}>Opening page {url}...</div> : body()}
      </div>
      <div className="status-bar" style={{ marginTop: 2 }}>
        <p className="status-bar-field">{loading ? 'Connecting...' : 'Done'}</p>
        <p className="status-bar-field" style={{ flexGrow: 3 }}>{title}</p>
        <p className="status-bar-field">Internet zone</p>
      </div>
    </div>
    </GoCtx.Provider>
  );
};

const Guestbook = () => {
  const [entries, setEntries] = useState(() => store.get('h98_guestbook', []));
  const sign = (e) => {
    e.preventDefault();
    const name = e.target.gname.value.trim().slice(0, 40);
    const msg = e.target.gmsg.value.trim().slice(0, 240);
    if (!name || !msg) return;
    const next = [{ name, msg, at: new Date().toLocaleDateString() }, ...entries].slice(0, 50);
    setEntries(next);
    store.set('h98_guestbook', next);
    e.target.reset();
  };
  return (
    <div style={{ ...S.page, ...S.tiled }}>
      <h1 style={S.h1}>Guestbook</h1>
      <Nav />
      <p>Sign my guestbook! <span style={{ fontSize: 13, color: '#555' }}>(It's 1998 and there's no server, so entries stay in your own browser.)</span></p>
      <form onSubmit={sign} style={{ display: 'grid', gap: 6, maxWidth: 420, fontFamily: 'Arial', fontSize: 13 }}>
        <label>Name <input name="gname" maxLength={40} style={{ width: '100%' }} /></label>
        <label>Message <textarea name="gmsg" maxLength={240} rows={3} style={{ width: '100%' }} /></label>
        <button type="submit" style={{ justifySelf: 'start' }}>Sign guestbook</button>
      </form>
      <hr style={S.hr} />
      {entries.length === 0 ? <p><i>No entries yet. Be the first!</i></p> : entries.map((g, i) => (
        <div key={i} style={{ background: '#fff', border: '1px solid #999', padding: 8, margin: '6px 0' }}>
          <b>{g.name}</b> <span style={{ color: '#666', fontSize: 12 }}>{g.at}</span>
          <div>{g.msg}</div>
        </div>
      ))}
    </div>
  );
};

export default InternetExplorer;
