import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const FontInjector = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);
    const style = document.createElement('style');
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: #050505; color: #e5e5e5; font-family: 'IBM Plex Mono', monospace; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
      ::selection { background: rgba(74,222,128,0.25); }
      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: #0a0a0a; }
      ::-webkit-scrollbar-thumb { background: rgba(74,222,128,0.3); }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
      @keyframes glitch1 { 0%{clip-path:inset(20% 0 60% 0)} 20%{clip-path:inset(80% 0 1% 0)} 40%{clip-path:inset(43% 0 44% 0)} 60%{clip-path:inset(25% 0 58% 0)} 80%{clip-path:inset(54% 0 7% 0)} 100%{clip-path:inset(58% 0 43% 0)} }
      @keyframes glitch2 { 0%{clip-path:inset(50% 0 30% 0);transform:translate(-4px,0)} 20%{clip-path:inset(10% 0 85% 0);transform:translate(4px,0)} 40%{clip-path:inset(70% 0 10% 0);transform:translate(-2px,0)} 60%{clip-path:inset(30% 0 50% 0);transform:translate(2px,0)} 80%{clip-path:inset(60% 0 20% 0);transform:translate(-4px,0)} 100%{clip-path:inset(40% 0 40% 0);transform:translate(4px,0)} }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      @keyframes pulse-ring { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2.5);opacity:0} }
      @keyframes type-cursor { 0%,100%{border-right-color:#4ade80} 50%{border-right-color:transparent} }
      @keyframes noise { 0%{background-position:0 0} 10%{background-position:-5% -10%} 20%{background-position:-15% 5%} 30%{background-position:7% -25%} 40%{background-position:20% 25%} 50%{background-position:-25% 10%} 60%{background-position:15% 5%} 70%{background-position:0 15%} 80%{background-position:25% 35%} 90%{background-position:-10% 10%} 100%{background-position:0 0} }
      .cursor-blink::after { content:'_'; animation:blink 1s step-end infinite; color:#4ade80; }
      .marquee-track { animation: marquee 35s linear infinite; }
      .event-row:hover { background: rgba(74,222,128,0.025) !important; }
      .stat-card:hover .stat-icon { color: #4ade80 !important; }
      .skill-bar-fill { transition: width 1.5s cubic-bezier(0.16,1,0.3,1); }
      .glow-text { text-shadow: 0 0 40px rgba(74,222,128,0.3), 0 0 80px rgba(74,222,128,0.1); }
      .noise-overlay { position:fixed; inset:0; pointer-events:none; z-index:9999; opacity:0.025; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); animation: noise 0.5s steps(2) infinite; }
      .scanline { position:fixed; top:0; left:0; right:0; height:2px; background:linear-gradient(transparent,rgba(74,222,128,0.05),transparent); animation:scanline 6s linear infinite; pointer-events:none; z-index:9998; }
      .hex-grid { background-image: radial-gradient(rgba(74,222,128,0.08) 1px, transparent 1px); background-size: 30px 30px; }
      .corner-tl { border-top:1px solid rgba(74,222,128,0.4); border-left:1px solid rgba(74,222,128,0.4); }
      .corner-br { border-bottom:1px solid rgba(74,222,128,0.4); border-right:1px solid rgba(74,222,128,0.4); }
      .card-hover { transition: all 0.3s ease; }
      .card-hover:hover { background: rgba(74,222,128,0.04) !important; border-color: rgba(74,222,128,0.3) !important; transform: translateY(-2px); }
    `;
    document.head.appendChild(style);
  }, []);
  return null;
};

const C = ({ children, style = {} }) => (
  <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', ...style }}>{children}</div>
);

const useCountdown = () => {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = new Date('2026-04-04T09:00:00').getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) return;
      setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  return t;
};
const pad = n => String(n).padStart(2, '0');

/* ─── Typewriter ─── */
const TypeWriter = ({ strings, style }) => {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx];
    const speed = deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setText(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (deleting && charIdx > 0) {
        setText(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setIdx(i => (i + 1) % strings.length);
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, strings]);

  return <span style={{ ...style, borderRight: '2px solid #4ade80', paddingRight: '4px', animation: 'type-cursor 0.8s infinite' }}>{text}</span>;
};

/* ─── Navbar ─── */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? 'rgba(5,5,5,0.97)' : 'transparent', borderBottom: `1px solid ${scrolled ? 'rgba(74,222,128,0.12)' : 'transparent'}`, backdropFilter: scrolled ? 'blur(12px)' : 'none', transition: 'all 0.4s ease', fontFamily: "'IBM Plex Mono', monospace" }}>
      <C>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '26px', height: '26px', border: '1px solid rgba(74,222,128,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(74,222,128,0.06)', position: 'relative' }}>
              <span style={{ color: '#4ade80', fontSize: '13px' }}>⊕</span>
              <div style={{ position: 'absolute', inset: '-4px', border: '1px solid rgba(74,222,128,0.12)', animation: 'pulse-ring 2s ease-out infinite' }} />
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em' }}>DCG91422</div>
              <div style={{ color: 'rgba(74,222,128,0.45)', fontSize: '8px', letterSpacing: '0.35em', textTransform: 'uppercase' }}>DEF CON COIMBATORE</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {['EVENTS', 'TEAM', 'SKILLS', 'INTEL', 'ABOUT'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: '10px', letterSpacing: '0.3em', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#4ade80'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{item}</a>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(74,222,128,0.2)', padding: '4px 10px', background: 'rgba(74,222,128,0.05)' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80', display: 'inline-block', animation: 'blink 2s ease infinite' }} />
              <span style={{ color: '#4ade80', fontSize: '9px', letterSpacing: '0.3em' }}>LIVE</span>
            </div>
          </div>
        </div>
      </C>
    </nav>
  );
};

/* ─── Hero ─── */
const Hero = () => {
  const { d, h, m, s } = useCountdown();
  return (
    <section style={{ minHeight: '100vh', paddingTop: '52px', display: 'flex', flexDirection: 'column', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.04) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '900px', height: '600px', background: 'radial-gradient(ellipse, rgba(74,222,128,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
      {/* Decorative lines */}
      <div style={{ position: 'absolute', top: '20%', right: 0, width: '1px', height: '60%', background: 'linear-gradient(transparent, rgba(74,222,128,0.15), transparent)' }} />
      <div style={{ position: 'absolute', bottom: '15%', left: 0, width: '35%', height: '1px', background: 'linear-gradient(transparent, rgba(74,222,128,0.1))' }} />

      <C style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '64px', paddingBottom: '48px' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(74,222,128,0.5)', padding: '5px 12px', background: 'rgba(74,222,128,0.08)', width: 'fit-content', marginBottom: '24px', boxShadow: '0 0 20px rgba(74,222,128,0.1)' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', display: 'inline-block', animation: 'blink 1.5s step-end infinite' }} />
          <span style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.35em', fontWeight: 600 }}>STATUS: ACTIVE // NODE CBE-PRIMARY</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
              style={{ color: 'rgba(255,255,255,0.28)', fontSize: '13px', marginBottom: '12px', letterSpacing: '0.04em' }}>
              — Exploring the digital frontier, one terminal at a time.
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              style={{ fontSize: 'clamp(56px, 10vw, 110px)', fontWeight: 700, color: '#4ade80', letterSpacing: '-0.04em', lineHeight: 1, textTransform: 'uppercase', marginBottom: '10px', textShadow: '0 0 80px rgba(74,222,128,0.18)', fontFamily: "'Share Tech Mono', monospace" }}>
              DCG91422
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              style={{ color: 'rgba(255,255,255,0.2)', fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '16px' }}>
              DEF CON GROUP // COIMBATORE
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
              style={{ fontSize: '14px', marginBottom: '28px', color: 'rgba(200,200,200,0.5)' }}>
              We are{' '}
              <TypeWriter strings={['security researchers.', 'red teamers.', 'exploit developers.', 'CTF players.', 'cloud hackers.', 'the 91422 protocol.']}
                style={{ color: '#4ade80', fontFamily: "'Share Tech Mono', monospace", fontSize: '15px' }} />
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              style={{ color: 'rgba(200,200,200,0.6)', fontSize: '14px', lineHeight: 1.75, maxWidth: '600px', fontWeight: 300, marginBottom: '40px' }}>
              A multidisciplinary unit of{' '}
              <span style={{ color: '#e5e5e5', textDecoration: 'underline', textDecorationColor: 'rgba(74,222,128,0.4)', textUnderlineOffset: '4px' }}>security researchers</span>
              , red teamers, and engineers building offensive capabilities in Coimbatore.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: '40px', paddingTop: '28px', borderTop: '1px solid rgba(255,255,255,0.06)', marginBottom: '36px', width: 'fit-content' }}>
              <InfoCell label="EVENT DATE" value="04.04.2026" />
              <InfoCell label="VENUE" value="TBA // CBE" />
              <InfoCell label="NEXT MEET" value={<span>Main Event 0x1<br /><span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px' }}>(Core Dump)</span></span>} />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button style={{ background: '#4ade80', color: '#000', border: 'none', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", boxShadow: '4px 4px 0 rgba(74,222,128,0.2)', lineHeight: 1.5, transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#86efac'; e.currentTarget.style.boxShadow = '2px 2px 0 rgba(74,222,128,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#4ade80'; e.currentTarget.style.boxShadow = '4px 4px 0 rgba(74,222,128,0.2)'; }}>
                INITIATE SEQUENCE →<br /><span style={{ fontSize: '8px', fontWeight: 400, opacity: 0.6 }}>// SCROLL TO UPCOMING EVENTS</span>
              </button>
              <button style={{ background: 'transparent', color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.45)'; e.currentTarget.style.color = '#4ade80'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}>
                LEARN MORE
              </button>
            </motion.div>
          </div>

          {/* Countdown */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 }}
            style={{ border: '1px solid rgba(74,222,128,0.18)', padding: '28px 32px', background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)', alignSelf: 'start', marginTop: '8px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '12px', height: '12px' }} className="corner-tl" />
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: '12px', height: '12px' }} className="corner-br" />
            <p style={{ color: 'rgba(74,222,128,0.45)', fontSize: '9px', letterSpacing: '0.5em', marginBottom: '20px', textTransform: 'uppercase' }}>T-MINUS // CORE DUMP</p>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', marginBottom: '24px' }}>
              {[['DAYS', d], ['HRS', h], ['MINS', m], ['SECS', s]].map(([label, val], i) => (
                <React.Fragment key={label}>
                  {i > 0 && <span style={{ color: 'rgba(74,222,128,0.25)', fontSize: '26px', paddingBottom: '18px', lineHeight: 1 }}>:</span>}
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '40px', fontWeight: 400, color: '#fff', lineHeight: 1, letterSpacing: '-0.02em' }}>{pad(val)}</div>
                    <div style={{ color: 'rgba(74,222,128,0.4)', fontSize: '8px', letterSpacing: '0.4em', marginTop: '6px' }}>{label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '18px' }}>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '9px', letterSpacing: '0.3em', marginBottom: '8px' }}>// QUICK INTEL</p>
              {[['LOCATION', 'CHENNAI // TBD'], ['FORMAT', 'TALKS + WORKSHOPS'], ['CAPACITY', 'LIMITED'], ['ENTRY', 'OPEN TO ALL']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.2em' }}>{k}</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', letterSpacing: '0.1em' }}>{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </C>

      {/* Stats bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <C>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[{ icon: '⊙', val: '3+', label: 'CHAPTER LEADS' }, { icon: '≡', val: 'CBE', label: 'BASE OF OPS' }, { icon: '>_', val: '0x1', label: 'UPCOMING EVENT' }, { icon: '◉', val: '24/7', label: 'SIGNAL ACTIVE' }].map((s, i) => (
              <div key={i} style={{ padding: '22px 24px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                <div style={{ color: 'rgba(74,222,128,0.45)', fontSize: '16px', marginBottom: '8px', fontFamily: "'Share Tech Mono', monospace" }}>{s.icon}</div>
                <div style={{ color: '#fff', fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace" }}>{s.val}</div>
                <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '8px', letterSpacing: '0.35em', marginTop: '4px', textTransform: 'uppercase' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </C>
      </div>

      {/* Ticker */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', overflow: 'hidden' }}>
        <div className="marquee-track" style={{ display: 'flex', gap: '48px', padding: '9px 0', whiteSpace: 'nowrap', width: 'max-content' }}>
          {Array(8).fill(['DEF CON COIMBATORE', 'DCG91422', 'RED TEAM', 'OFFENSIVE SECURITY', 'CORE DUMP 0x1', 'CTF', 'SECURITY RESEARCH', 'PROTOCOL 91422']).flat().map((item, i) => (
            <span key={i} style={{ color: 'rgba(74,222,128,0.16)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>{item} //</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const InfoCell = ({ label, value }) => (
  <div>
    <p style={{ color: 'rgba(255,255,255,0.22)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</p>
    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 500, lineHeight: 1.45 }}>{value}</p>
  </div>
);

/* ─── Terminal / Live Feed ─── */
const TerminalLines = [
  { delay: 0, text: '$ ./dcg91422 --init', color: '#4ade80' },
  { delay: 400, text: '[*] Initializing DEF CON Group Coimbatore...', color: 'rgba(255,255,255,0.6)' },
  { delay: 900, text: '[+] Node: CBE-PRIMARY // STATUS: ONLINE', color: '#4ade80' },
  { delay: 1400, text: '[*] Loading operative profiles...', color: 'rgba(255,255,255,0.6)' },
  { delay: 1800, text: '[+] 3 chapter leads authenticated', color: '#4ade80' },
  { delay: 2300, text: '[*] Scanning for events...', color: 'rgba(255,255,255,0.6)' },
  { delay: 2700, text: '[+] Event found: CORE DUMP 0x1 — 04.04.2026', color: '#facc15' },
  { delay: 3200, text: '[*] Checking CTF infrastructure...', color: 'rgba(255,255,255,0.6)' },
  { delay: 3700, text: '[+] CTF platform: READY', color: '#4ade80' },
  { delay: 4200, text: '[*] Loading workshop curriculum v2.0...', color: 'rgba(255,255,255,0.6)' },
  { delay: 4600, text: '[+] 12 modules loaded: AD, Cloud, Web, Pwn, RE, Forensics...', color: '#4ade80' },
  { delay: 5100, text: '[!] ADVISORY: All engagements authorized. Stay ethical.', color: '#f87171' },
  { delay: 5600, text: '[*] Signal active. Protocol 91422 engaged.', color: 'rgba(255,255,255,0.6)' },
  { delay: 6000, text: '$ _', color: '#4ade80' },
];

const TerminalSection = () => {
  const [visible, setVisible] = useState([]);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    TerminalLines.forEach((line, i) => {
      setTimeout(() => setVisible(v => [...v, i]), line.delay);
    });
  }, [started]);

  return (
    <section ref={ref} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(0,0,0,0.4)' }}>
      <C>
        <div style={{ padding: '80px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '14px' }}>// SYSTEM BROADCAST</p>
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.05, textTransform: 'uppercase', marginBottom: '24px', fontFamily: "'Share Tech Mono', monospace" }}>
              LIVE<br />OPERATIONS<br /><span style={{ color: '#4ade80' }}>FEED</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', lineHeight: 1.75, fontWeight: 300, maxWidth: '380px' }}>
              Real-time status of all active operations, infrastructure checks, and field deployments across the 91422 network.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['NETWORK: UP', 'CTF: READY', 'DISCORD: ACTIVE'].map(s => (
                <span key={s} style={{ fontSize: '9px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.25)', padding: '5px 10px', color: '#4ade80', background: 'rgba(74,222,128,0.06)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4ade80', animation: 'blink 2s infinite' }} />{s}
                </span>
              ))}
            </div>
          </div>

          {/* Terminal window */}
          <div style={{ border: '1px solid rgba(74,222,128,0.18)', background: '#0a0a0a', fontFamily: "'Share Tech Mono', monospace" }}>
            {/* Terminal header */}
            <div style={{ borderBottom: '1px solid rgba(74,222,128,0.12)', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(74,222,128,0.04)' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(248,113,113,0.5)', display: 'block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(250,204,21,0.5)', display: 'block' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(74,222,128,0.5)', display: 'block' }} />
              </div>
              <span style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.3em' }}>DCG91422 — TERMINAL</span>
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '9px' }}>sh-5.2$</span>
            </div>
            <div style={{ padding: '20px', minHeight: '280px' }}>
              {TerminalLines.map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: visible.includes(i) ? 1 : 0 }} transition={{ duration: 0.15 }}
                  style={{ color: line.color, fontSize: '11px', lineHeight: 1.8, letterSpacing: '0.05em' }}>{line.text}</motion.div>
              ))}
            </div>
          </div>
        </div>
      </C>
    </section>
  );
};

/* ─── Mission Dossier ─── */
const events = [
  { num: '01', tags: ['CONFERENCE', 'COOKING'], title: 'DCG91422 Main Event 0x1 (Core Dump)', desc: 'The flagship gathering. Talks, workshops, and live red team exercises. Location TBA in Chennai.', date: '04.04.2026', status: 'CONFIRMED' },
  { num: '02', tags: ['CTF'], title: 'Capture The Flag — Open Qualifier', desc: 'Jeopardy-style CTF open to all skill levels. Test your web, pwn, crypto, and forensics skills.', date: 'TBA // 2026', status: 'PLANNING' },
  { num: '03', tags: ['WORKSHOP'], title: 'Red Team Workshop Series', desc: 'Hands-on offensive security training sessions covering active directory attacks, cloud exploitation, and more.', date: 'TBA // 2026', status: 'PLANNING' },
  { num: '04', tags: ['RESEARCH'], title: 'Open Bug Bounty Sprint', desc: 'Coordinated ethical hacking on open-scope programs. Team up, find vulns, write reports, and submit responsibly.', date: 'TBA // Q3 2026', status: 'IDEATION' },
];

const tagColor = tag => {
  if (tag === 'COOKING') return { border: '1px solid rgba(234,179,8,0.45)', color: '#eab308', background: 'rgba(234,179,8,0.07)' };
  if (tag === 'CTF') return { border: '1px solid rgba(59,130,246,0.45)', color: '#60a5fa', background: 'rgba(59,130,246,0.07)' };
  if (tag === 'RESEARCH') return { border: '1px solid rgba(168,85,247,0.45)', color: '#c084fc', background: 'rgba(168,85,247,0.07)' };
  return { border: '1px solid rgba(74,222,128,0.4)', color: '#4ade80', background: 'rgba(74,222,128,0.07)' };
};

const statusColor = s => ({ CONFIRMED: '#4ade80', PLANNING: '#facc15', IDEATION: 'rgba(255,255,255,0.3)' }[s] || '#fff');

const MissionDossier = () => (
  <section id="events" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '72px 0 44px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// UPCOMING OPERATIONS</p>
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>
              MISSION<br />DOSSIER
            </h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '12px', maxWidth: '360px', textAlign: 'right', lineHeight: 1.75, fontWeight: 300 }}>
            All events are live engagements. Attendance is an active participation in the protocol.
          </p>
        </div>
      </C>
    </div>
    {events.map((ev, i) => (
      <motion.div key={ev.num} className="event-row" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s', cursor: 'pointer' }}>
        <C>
          <div style={{ padding: '28px 0', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '28px', alignItems: 'start' }}>
            <div style={{ paddingTop: '3px', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '9px', letterSpacing: '0.2em', border: '1px solid rgba(255,255,255,0.15)', padding: '2px 6px', color: 'rgba(255,255,255,0.4)', fontFamily: "'IBM Plex Mono', monospace" }}>{ev.num}</span>
              {ev.tags.map(tag => (
                <span key={tag} style={{ fontSize: '9px', letterSpacing: '0.2em', padding: '2px 7px', fontFamily: "'IBM Plex Mono', monospace", ...tagColor(tag) }}>{tag}</span>
              ))}
            </div>
            <div>
              <h3 style={{ color: '#fff', fontSize: '19px', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '8px', fontFamily: "'IBM Plex Mono', monospace" }}>{ev.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.32)', fontSize: '12px', lineHeight: 1.65, fontWeight: 300 }}>{ev.desc}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', paddingTop: '4px' }}>
              <span style={{ color: 'rgba(255,255,255,0.22)', fontSize: '11px', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>{ev.date}</span>
              <span style={{ fontSize: '8px', letterSpacing: '0.3em', color: statusColor(ev.status), border: `1px solid ${statusColor(ev.status)}44`, padding: '2px 8px' }}>{ev.status}</span>
            </div>
          </div>
        </C>
      </motion.div>
    ))}
  </section>
);

/* ─── Skills Matrix ─── */
const skills = [
  { category: 'WEB EXPLOITATION', items: [{ name: 'XSS / CSRF', level: 90 }, { name: 'SQLi / IDOR', level: 88 }, { name: 'OAuth / JWT', level: 82 }, { name: 'SSRF / XXE', level: 78 }] },
  { category: 'NETWORK / INFRA', items: [{ name: 'Active Directory', level: 85 }, { name: 'Lateral Movement', level: 80 }, { name: 'C2 Frameworks', level: 75 }, { name: 'Packet Analysis', level: 88 }] },
  { category: 'CLOUD SECURITY', items: [{ name: 'AWS Pentesting', level: 82 }, { name: 'IAM Privilege Esc', level: 79 }, { name: 'Container Escape', level: 72 }, { name: 'Serverless Attacks', level: 68 }] },
  { category: 'REVERSE ENGINEERING', items: [{ name: 'Binary Analysis', level: 76 }, { name: 'Malware RE', level: 70 }, { name: 'Anti-Debug Bypass', level: 65 }, { name: 'Firmware Analysis', level: 60 }] },
];

const SkillBar = ({ name, level }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setWidth(level); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [level]);
  return (
    <div ref={ref} style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
        <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '10px', letterSpacing: '0.15em' }}>{name}</span>
        <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '10px', fontFamily: "'Share Tech Mono', monospace" }}>{level}%</span>
      </div>
      <div style={{ height: '2px', background: 'rgba(255,255,255,0.06)', position: 'relative' }}>
        <div className="skill-bar-fill" style={{ height: '100%', width: `${width}%`, background: 'linear-gradient(90deg, rgba(74,222,128,0.4), #4ade80)', boxShadow: '0 0 8px rgba(74,222,128,0.3)' }} />
      </div>
    </div>
  );
};

const SkillsMatrix = () => (
  <section id="skills" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(74,222,128,0.01)' }}>
    <C>
      <div style={{ padding: '80px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '52px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// CAPABILITY MATRIX</p>
            <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>
              SKILLS<br /><span style={{ color: '#4ade80' }}>ARSENAL</span>
            </h2>
          </div>
          <div style={{ textAlign: 'right', maxWidth: '320px' }}>
            <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '12px', lineHeight: 1.75, fontWeight: 300 }}>Collective competencies across all active operatives. Continuously expanding through real-world engagements.</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)' }}>
          {skills.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ padding: '28px 24px', background: '#050505' }}>
              <p style={{ color: 'rgba(74,222,128,0.5)', fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase', marginBottom: '20px', borderBottom: '1px solid rgba(74,222,128,0.1)', paddingBottom: '12px' }}>{cat.category}</p>
              {cat.items.map(item => <SkillBar key={item.name} {...item} />)}
            </motion.div>
          ))}
        </div>
      </div>
    </C>
  </section>
);

/* ─── Intel Feed ─── */
const intel = [
  { id: '#CVE-2026-0XXX', title: 'Zero-Day Research: OAuth PKCE Bypass', summary: 'Discovered a logic flaw in several major OAuth implementations allowing PKCE bypass in specific grant flows.', tag: 'VULN RESEARCH', date: 'FEB 2026', severity: 'HIGH' },
  { id: '#CTF-0X4A', title: 'BSides Delhi CTF — Top 10 Finish', summary: 'DCG91422 operators placed in the top 10 at BSides Delhi CTF, solving all pwn challenges and 3 re challenges.', tag: 'CTF RESULT', date: 'JAN 2026', severity: 'WIN' },
  { id: '#BLOG-0X01', title: 'Red Team Chronicles: AD Attacks in 2026', summary: 'A comprehensive write-up on modern Active Directory attack paths, including Certifried variants and ADCS abuse.', tag: 'BLOG', date: 'DEC 2025', severity: 'INFO' },
  { id: '#TOOL-0X3C', title: 'Open Source: cloud-enum v2.0 Fork', summary: 'Published a community-maintained fork of cloud-enum with support for newer AWS and GCP service enumeration.', tag: 'TOOL RELEASE', date: 'NOV 2025', severity: 'INFO' },
  { id: '#RESEARCH-0X7', title: 'Docker Escape via Misconfigured cgroups', summary: 'Internal research note published on container escapes using namespace misconfigurations in Docker Swarm.', tag: 'RESEARCH', date: 'OCT 2025', severity: 'MEDIUM' },
  { id: '#REC-0XFF', title: 'Recruitment: Q1 2026 Cohort Open', summary: 'Applications open for Q1 2026. Looking for offensive-focused engineers, CTF players, and security researchers in CBE.', tag: 'RECRUITMENT', date: 'MAR 2026', severity: 'OPEN' },
];

const sevColor = s => ({ HIGH: '#f87171', WIN: '#4ade80', INFO: '#60a5fa', MEDIUM: '#facc15', OPEN: '#c084fc' }[s] || '#fff');

const IntelFeed = () => (
  <section id="intel" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '72px 0 44px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// INTELLIGENCE FEED</p>
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>
              FIELD<br />REPORTS
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', lineHeight: 1.75, maxWidth: '320px', fontWeight: 300 }}>Recent research drops, CTF results, tool releases, and advisories from the field.</p>
          </div>
        </div>
      </C>
    </div>
    <C>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)', margin: '0 0 1px 0' }}>
        {intel.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="card-hover"
            style={{ padding: '28px 24px', background: '#050505', borderBottom: '1px solid rgba(255,255,255,0.04)', cursor: 'pointer', border: '1px solid transparent' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '9px', letterSpacing: '0.2em', border: `1px solid ${sevColor(item.severity)}44`, padding: '2px 7px', color: sevColor(item.severity), background: `${sevColor(item.severity)}0a` }}>{item.severity}</span>
              <span style={{ color: 'rgba(255,255,255,0.18)', fontSize: '9px', letterSpacing: '0.15em' }}>{item.date}</span>
            </div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '8px', textTransform: 'uppercase' }}>{item.tag} // {item.id}</p>
            <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '10px', lineHeight: 1.3, fontFamily: "'IBM Plex Mono', monospace" }}>{item.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', lineHeight: 1.7, fontWeight: 300 }}>{item.summary}</p>
            <div style={{ marginTop: '18px', color: 'rgba(74,222,128,0.4)', fontSize: '10px', letterSpacing: '0.2em', display: 'flex', alignItems: 'center', gap: '6px' }}>READ MORE <span>›</span></div>
          </motion.div>
        ))}
      </div>
    </C>
  </section>
);

/* ─── The Cell ─── */
const team = [
  { name: 'Athis SN', role: 'Chapter Lead // Red Team', expertise: ['Active Directory', 'Exploit Dev', 'C2 Ops'], img: 'https://picsum.photos/600/750?grayscale&random=11', handle: '@athis_sn' },
  { name: 'Karthikeyan K', role: 'Chapter Lead // Cloud Security', expertise: ['AWS Pentesting', 'IAM Attacks', 'Container Escape'], img: 'https://picsum.photos/600/750?grayscale&random=22', handle: '@karthik_k' },
  { name: 'Jaswanth R', role: 'Chapter Lead // AppSec', expertise: ['Web Exploitation', 'OAuth', 'API Security'], img: 'https://picsum.photos/600/750?grayscale&random=33', handle: '@jaswanth_r' },
];

const TheCell = () => (
  <section id="team" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '72px 0 44px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// ACTIVE OPERATIVES</p>
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>THE CELL</h2>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', marginTop: '14px', fontWeight: 300 }}>The architects of the 91422 protocol.</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: 'rgba(74,222,128,0.45)', fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase', lineHeight: 2.2 }}>
              SECTOR: SOUTH INDIA<br />STATUS: DEPLOYED<br />NODE: CBE-PRIMARY
            </p>
          </div>
        </div>
      </C>
    </div>
    <div style={{ width: '100%', height: '500px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {team.map((member, i) => (
        <motion.div key={member.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
          style={{ position: 'relative', overflow: 'hidden', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; e.currentTarget.querySelector('img').style.filter = 'grayscale(30%)'; e.currentTarget.querySelector('.expertise').style.opacity = '1'; e.currentTarget.querySelector('.expertise').style.transform = 'translateY(0)'; }}
          onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; e.currentTarget.querySelector('img').style.filter = 'grayscale(100%)'; e.currentTarget.querySelector('.expertise').style.opacity = '0'; e.currentTarget.querySelector('.expertise').style.transform = 'translateY(8px)'; }}>
          <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', transition: 'transform 0.6s ease, filter 0.5s ease' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 28px' }}>
            <div className="expertise" style={{ opacity: 0, transform: 'translateY(8px)', transition: 'all 0.3s ease', marginBottom: '12px' }}>
              {member.expertise.map(e => (
                <span key={e} style={{ display: 'inline-block', fontSize: '8px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.3)', padding: '2px 6px', color: 'rgba(74,222,128,0.7)', marginRight: '4px', marginBottom: '4px' }}>{e}</span>
              ))}
            </div>
            <p style={{ color: '#fff', fontWeight: 600, fontSize: '16px', letterSpacing: '-0.01em', fontFamily: "'IBM Plex Mono', monospace" }}>{member.name}</p>
            <p style={{ color: 'rgba(74,222,128,0.65)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '5px' }}>{member.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '10px', letterSpacing: '0.15em', marginTop: '3px' }}>{member.handle}</p>
          </div>
          <div style={{ position: 'absolute', top: '16px', right: '16px', width: '18px', height: '18px', borderTop: '1px solid rgba(74,222,128,0.4)', borderRight: '1px solid rgba(74,222,128,0.4)' }} />
          <div style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '9px', color: 'rgba(74,222,128,0.4)', letterSpacing: '0.2em' }}>0{i + 1}</div>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ─── Join Section ─── */
const JoinSection = () => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(74,222,128,0.02)' }}>
    <C>
      <div style={{ padding: '80px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '14px' }}>// RECRUITMENT PROTOCOL</p>
          <h2 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.05, textTransform: 'uppercase', marginBottom: '24px', fontFamily: "'Share Tech Mono', monospace" }}>
            JOIN THE<br /><span style={{ color: '#4ade80' }}>NETWORK</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', lineHeight: 1.85, fontWeight: 300, marginBottom: '32px' }}>
            Whether you're a seasoned red teamer or just starting your journey into offensive security — if you're in South India and driven by curiosity, there's a node for you.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ background: '#4ade80', color: '#000', border: 'none', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", boxShadow: '4px 4px 0 rgba(74,222,128,0.2)', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#86efac'; e.currentTarget.style.boxShadow = '2px 2px 0 rgba(74,222,128,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#4ade80'; e.currentTarget.style.boxShadow = '4px 4px 0 rgba(74,222,128,0.2)'; }}>
              APPLY NOW →
            </button>
            <button style={{ background: 'transparent', color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.45)'; e.currentTarget.style.color = '#4ade80'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}>
              JOIN DISCORD
            </button>
          </div>
        </div>
        <div>
          {[
            { icon: '◈', title: 'No Experience Gatekeeping', desc: 'We evaluate passion and curiosity, not just years of experience. Beginners and veterans both welcome.' },
            { icon: '⊗', title: 'Located in South India', desc: 'Priority to members in Coimbatore, Chennai, and Tamil Nadu — but remote contributors are considered.' },
            { icon: '⊕', title: 'Contribute Meaningfully', desc: 'Every member contributes: write-ups, tools, research notes, or by showing up and learning together.' },
            { icon: '△', title: 'Operate with Ethics', desc: 'All activities are authorized and responsible. We build offense to understand defense.' },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ display: 'flex', gap: '16px', padding: '18px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', alignItems: 'start' }}>
              <span style={{ color: 'rgba(74,222,128,0.5)', fontSize: '18px', fontFamily: "'Share Tech Mono', monospace", lineHeight: 1.4 }}>{item.icon}</span>
              <div>
                <h3 style={{ color: '#fff', fontSize: '13px', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '5px', fontFamily: "'IBM Plex Mono', monospace" }}>{item.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '11px', lineHeight: 1.65, fontWeight: 300 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </C>
  </section>
);

/* ─── About ─── */
const pillars = [
  { icon: '⊕', title: 'Offensive Security Focus', desc: 'We train and build tools for red team operations, penetration testing, and adversarial simulation.' },
  { icon: '⚡', title: 'Community Driven', desc: 'Every member contributes. No gatekeeping. Knowledge is meant to be shared and weaponized together.' },
  { icon: '△', title: 'Responsible Disclosure', desc: 'We operate with integrity. All research follows ethical guidelines and responsible disclosure practices.' },
];

const About = () => (
  <section id="about" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <C>
      <div style={{ padding: '80px 0' }}>
        <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '14px' }}>// ABOUT THE GROUP</p>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', textTransform: 'uppercase', lineHeight: 1.1, marginBottom: '32px', fontFamily: "'Share Tech Mono', monospace" }}>
          WHAT IS<br />DCG91422?
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
            {['DCG91422 is the official DEF CON Group for Coimbatore, Tamil Nadu. We are a community of hackers, security researchers, and technology enthusiasts united by a passion for offensive security.',
              "Our group runs workshops, CTFs, and meetups designed to push the boundaries of what's possible — from low-level exploitation to cloud infrastructure attacks.",
              "If you're in South India and serious about security, this is your node."
            ].map((p, i) => (
              <p key={i} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.85, fontWeight: 300, marginBottom: '14px', fontFamily: "'IBM Plex Mono', monospace" }}>{p}</p>
            ))}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '24px' }}>
              {['RED TEAM', 'APPSEC', 'CLOUD SECURITY', 'REVERSE ENGINEERING', 'CTF', 'EXPLOIT DEV'].map(tag => (
                <span key={tag} style={{ fontSize: '9px', letterSpacing: '0.22em', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', color: 'rgba(255,255,255,0.35)', fontFamily: "'IBM Plex Mono', monospace" }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            {pillars.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ border: '1px solid rgba(255,255,255,0.07)', padding: '22px 26px', display: 'grid', gridTemplateColumns: '30px 1fr', gap: '18px', alignItems: 'start', background: 'rgba(255,255,255,0.01)' }}>
                <span style={{ color: 'rgba(74,222,128,0.55)', fontSize: '18px', paddingTop: '2px', fontFamily: "'Share Tech Mono', monospace" }}>{p.icon}</span>
                <div>
                  <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, marginBottom: '7px', letterSpacing: '-0.01em', fontFamily: "'IBM Plex Mono', monospace" }}>{p.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.32)', fontSize: '12px', lineHeight: 1.7, fontWeight: 300 }}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </C>
  </section>
);

/* ─── CTA Broadcast ─── */
const CTABroadcast = () => {
  const { d, h, m, s } = useCountdown();
  return (
    <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: '#000', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '400px', background: 'radial-gradient(ellipse, rgba(74,222,128,0.07) 0%, transparent 70%)' }} />
      <C>
        <div style={{ padding: '100px 0', textAlign: 'center', position: 'relative' }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <p style={{ color: 'rgba(74,222,128,0.5)', fontSize: '9px', letterSpacing: '0.6em', textTransform: 'uppercase', marginBottom: '20px' }}>// INCOMING TRANSMISSION</p>
            <h2 style={{ fontSize: 'clamp(48px, 8vw, 100px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace", marginBottom: '20px' }} className="glow-text">
              CORE DUMP<br /><span style={{ color: '#4ade80' }}>0x1</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.75, fontWeight: 300 }}>
              The first official DCG91422 gathering. Talks, workshops, live CTF. Chennai, April 4th. Be there.
            </p>
            <div style={{ display: 'inline-flex', gap: '0', border: '1px solid rgba(74,222,128,0.2)', marginBottom: '40px', background: 'rgba(0,0,0,0.7)' }}>
              {[['DAYS', d], ['HRS', h], ['MIN', m], ['SEC', s]].map(([label, val], i) => (
                <div key={label} style={{ padding: '20px 28px', borderRight: i < 3 ? '1px solid rgba(74,222,128,0.1)' : 'none', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '36px', color: '#4ade80', lineHeight: 1 }}>{pad(val)}</div>
                  <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', marginTop: '6px' }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button style={{ background: '#4ade80', color: '#000', border: 'none', padding: '16px 40px', fontSize: '10px', letterSpacing: '0.4em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", boxShadow: '0 0 40px rgba(74,222,128,0.25)', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#86efac'; e.currentTarget.style.boxShadow = '0 0 60px rgba(74,222,128,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#4ade80'; e.currentTarget.style.boxShadow = '0 0 40px rgba(74,222,128,0.25)'; }}>
                REGISTER FOR CORE DUMP →
              </button>
            </div>
          </motion.div>
        </div>
      </C>
    </section>
  );
};

/* ─── Footer ─── */
const Footer = () => (
  <footer style={{ background: '#020202', padding: '44px 0 32px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
    <C>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div style={{ width: '26px', height: '26px', border: '1px solid rgba(74,222,128,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(74,222,128,0.04)' }}>
              <span style={{ color: 'rgba(74,222,128,0.35)', fontSize: '13px' }}>⊕</span>
            </div>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em' }}>DCG91422</p>
              <p style={{ color: 'rgba(255,255,255,0.1)', fontSize: '8px', letterSpacing: '0.4em' }}>DEF CON GROUP // COIMBATORE</p>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', lineHeight: 1.75, fontWeight: 300 }}>Official DEF CON Group for Coimbatore, Tamil Nadu. Building the next generation of offensive security capabilities.</p>
        </div>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.35)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>QUICK LINKS</p>
          {['Events', 'Team', 'Skills', 'Intel', 'About', 'Join'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{ display: 'block', color: 'rgba(255,255,255,0.22)', fontSize: '11px', textDecoration: 'none', letterSpacing: '0.2em', padding: '4px 0', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#4ade80'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.22)'}>{link.toUpperCase()}</a>
          ))}
        </div>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.35)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '16px' }}>CONNECT</p>
          {[['DISCORD', 'discord.gg/dcg91422'], ['TWITTER', '@dcg91422'], ['GITHUB', 'github.com/dcg91422'], ['EMAIL', 'ops@dcg91422.in']].map(([name, val]) => (
            <div key={name} style={{ padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ color: 'rgba(74,222,128,0.3)', fontSize: '9px', letterSpacing: '0.2em', marginRight: '10px' }}>{name}</span>
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '9px', letterSpacing: '0.1em' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px' }}>
        <p style={{ color: 'rgba(255,255,255,0.1)', fontSize: '9px', letterSpacing: '0.2em' }}>© 2026 DCG91422 — ALL RIGHTS RESERVED</p>
        <div>
          <p style={{ color: 'rgba(255,255,255,0.18)', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', textAlign: 'right' }}>END OF TRANSMISSION // SHA-256 VERIFIED</p>
          <a href="https://dcg91422.in" style={{ color: 'rgba(74,222,128,0.35)', fontSize: '9px', letterSpacing: '0.15em', textDecoration: 'none' }}>https://dcg91422.in</a>
        </div>
      </div>
    </C>
  </footer>
);

/* ─── Root ─── */
const Home = () => (
  <>
    <FontInjector />
    <div className="noise-overlay" />
    <div className="scanline" />
    <div style={{ background: '#050505', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <TerminalSection />
      <MissionDossier />
      <SkillsMatrix />
      <IntelFeed />
      <TheCell />
      <JoinSection />
      <About />
      <CTABroadcast />
      <Footer />
    </div>
  </>
);

export default Home;