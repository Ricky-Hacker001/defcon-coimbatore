import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════
   SHARED: Fonts, Global Styles, Router, Utilities
═══════════════════════════════════════════════════════════════ */

const FontInjector = () => {
  useEffect(() => {
    if (document.getElementById('dcg-fonts')) return;
    const link = document.createElement('link');
    link.id = 'dcg-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap';
    document.head.appendChild(link);

    if (document.getElementById('dcg-styles')) return;
    const style = document.createElement('style');
    style.id = 'dcg-styles';
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: #050505; color: #e5e5e5; font-family: 'IBM Plex Mono', monospace; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
      ::selection { background: rgba(74,222,128,0.25); }
      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: #0a0a0a; }
      ::-webkit-scrollbar-thumb { background: rgba(74,222,128,0.3); }

      @keyframes blink        { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes marquee      { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes scanline     { 0%{top:-2px} 100%{top:100vh} }
      @keyframes pulse-ring   { 0%{transform:scale(0.8);opacity:1} 100%{transform:scale(2.5);opacity:0} }
      @keyframes type-cursor  { 0%,100%{border-right-color:#4ade80} 50%{border-right-color:transparent} }
      @keyframes radar-sweep  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      @keyframes float        { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      @keyframes noise        { 0%{background-position:0 0} 10%{background-position:-5% -10%} 20%{background-position:-15% 5%} 30%{background-position:7% -25%} 40%{background-position:20% 25%} 50%{background-position:-25% 10%} 60%{background-position:15% 5%} 70%{background-position:0 15%} 80%{background-position:25% 35%} 90%{background-position:-10% 10%} 100%{background-position:0 0} }
      @keyframes page-in      { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }

      .marquee-track      { animation: marquee 35s linear infinite; }
      .event-row:hover    { background: rgba(74,222,128,0.025) !important; }
      .skill-bar-fill     { transition: width 1.5s cubic-bezier(0.16,1,0.3,1); }
      .glow-text          { text-shadow: 0 0 40px rgba(74,222,128,0.3), 0 0 80px rgba(74,222,128,0.1); }
      .card-hover         { transition: all 0.3s ease; }
      .card-hover:hover   { background: rgba(74,222,128,0.04) !important; border-color: rgba(74,222,128,0.3) !important; transform: translateY(-2px); }
      .lead-card          { transition: all 0.4s cubic-bezier(0.16,1,0.3,1); }
      .lead-card:hover    { transform: translateY(-4px); }
      .crew-card          { transition: all 0.3s ease; cursor: pointer; }
      .crew-card:hover    { background: rgba(74,222,128,0.03) !important; border-color: rgba(74,222,128,0.25) !important; }
      .corner-tl          { border-top:1px solid rgba(74,222,128,0.4); border-left:1px solid rgba(74,222,128,0.4); }
      .corner-br          { border-bottom:1px solid rgba(74,222,128,0.4); border-right:1px solid rgba(74,222,128,0.4); }
      .nav-link           { color:rgba(255,255,255,0.35);text-decoration:none;font-size:10px;letter-spacing:0.3em;transition:color 0.2s;cursor:pointer; }
      .nav-link:hover     { color:#4ade80; }
      .nav-link.active    { color:#4ade80; border-bottom:1px solid rgba(74,222,128,0.5); padding-bottom:2px; }
      .social-btn         { display:flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.4);font-size:9px;letter-spacing:0.2em;text-decoration:none;transition:all 0.2s;cursor:pointer;background:transparent; }
      .social-btn:hover   { border-color:rgba(74,222,128,0.4);color:#4ade80;background:rgba(74,222,128,0.05); }
      .stat-box           { border:1px solid rgba(255,255,255,0.06);padding:14px 16px;background:rgba(255,255,255,0.01);text-align:center;transition:all 0.2s; }
      .stat-box:hover     { border-color:rgba(74,222,128,0.2);background:rgba(74,222,128,0.03); }
      .filter-btn         { padding:6px 14px;font-size:9px;letter-spacing:0.3em;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.35);background:transparent;cursor:pointer;font-family:'IBM Plex Mono',monospace;transition:all 0.2s; }
      .filter-btn:hover,.filter-btn.active { border-color:rgba(74,222,128,0.45);color:#4ade80;background:rgba(74,222,128,0.06); }
      .modal-backdrop     { position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:24px; }
      .skill-fill         { height:1px;background:linear-gradient(90deg,rgba(74,222,128,0.3),#4ade80);transition:width 1.2s cubic-bezier(0.16,1,0.3,1); }
      .noise-overlay      { position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:0.025;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");animation:noise 0.5s steps(2) infinite; }
      .scanline           { position:fixed;top:-2px;left:0;right:0;height:2px;background:linear-gradient(transparent,rgba(74,222,128,0.05),transparent);animation:scanline 6s linear infinite;pointer-events:none;z-index:9998; }
      .page-transition    { animation: page-in 0.4s cubic-bezier(0.16,1,0.3,1) both; }
    `;
    document.head.appendChild(style);
  }, []);
  return null;
};

/* ─── Shared Utilities ─── */
const C = ({ children, style = {} }) => (
  <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', ...style }}>{children}</div>
);

const pad = n => String(n).padStart(2, '0');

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
      if (!deleting && charIdx < current.length) { setText(current.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
      else if (deleting && charIdx > 0) { setText(current.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
      else if (!deleting && charIdx === current.length) { setTimeout(() => setDeleting(true), 2000); }
      else if (deleting && charIdx === 0) { setDeleting(false); setIdx(i => (i + 1) % strings.length); }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, idx, strings]);
  return <span style={{ ...style, borderRight: '2px solid #4ade80', paddingRight: '4px', animation: 'type-cursor 0.8s infinite' }}>{text}</span>;
};

/* ═══════════════════════════════════════════════════════════════
   SHARED NAVBAR  —  receives `page` and `navigate` as props
═══════════════════════════════════════════════════════════════ */
const Navbar = ({ page, navigate }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn);
  }, []);

  const NAV = [
    { label: 'HOME',   action: () => navigate('home'),   isPage: true  },
    { label: 'EVENTS', action: () => { navigate('home'); setTimeout(() => document.getElementById('events')?.scrollIntoView({ behavior:'smooth' }), 100); }, isPage: false },
    { label: 'SKILLS', action: () => { navigate('home'); setTimeout(() => document.getElementById('skills')?.scrollIntoView({ behavior:'smooth' }), 100); }, isPage: false },
    { label: 'INTEL',  action: () => { navigate('home'); setTimeout(() => document.getElementById('intel')?.scrollIntoView({ behavior:'smooth' }), 100); }, isPage: false },
    { label: 'TEAM',   action: () => navigate('team'),   isPage: true  },
    { label: 'ABOUT',  action: () => { navigate('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior:'smooth' }), 100); }, isPage: false },
  ];

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? 'rgba(5,5,5,0.97)' : 'transparent', borderBottom: `1px solid ${scrolled ? 'rgba(74,222,128,0.12)' : 'transparent'}`, backdropFilter: scrolled ? 'blur(12px)' : 'none', transition: 'all 0.4s ease', fontFamily: "'IBM Plex Mono', monospace" }}>
      <C>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '52px' }}>

          {/* Logo — always navigates home */}
          <div onClick={() => navigate('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
            <div style={{ width: '26px', height: '26px', border: '1px solid rgba(74,222,128,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(74,222,128,0.06)', position: 'relative' }}>
              <span style={{ color: '#4ade80', fontSize: '13px' }}>⊕</span>
              <div style={{ position: 'absolute', inset: '-4px', border: '1px solid rgba(74,222,128,0.12)', animation: 'pulse-ring 2s ease-out infinite' }} />
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em' }}>DCG91422</div>
              <div style={{ color: 'rgba(74,222,128,0.45)', fontSize: '8px', letterSpacing: '0.35em', textTransform: 'uppercase' }}>DEF CON COIMBATORE</div>
            </div>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {NAV.map(({ label, action, isPage }) => {
              const isActive = isPage && ((label === 'HOME' && page === 'home') || (label === 'TEAM' && page === 'team'));
              return (
                <span key={label} onClick={action}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                  {label}
                </span>
              );
            })}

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

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE SECTIONS
═══════════════════════════════════════════════════════════════ */

const InfoCell = ({ label, value }) => (
  <div>
    <p style={{ color: 'rgba(255,255,255,0.22)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</p>
    <p style={{ color: '#fff', fontSize: '14px', fontWeight: 500, lineHeight: 1.45 }}>{value}</p>
  </div>
);

const Hero = ({ navigate }) => {
  const { d, h, m, s } = useCountdown();
  return (
    <section style={{ minHeight: '100vh', paddingTop: '52px', display: 'flex', flexDirection: 'column', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.04) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '900px', height: '600px', background: 'radial-gradient(ellipse, rgba(74,222,128,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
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
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} style={{ color: 'rgba(255,255,255,0.28)', fontSize: '13px', marginBottom: '12px', letterSpacing: '0.04em' }}>
              — Exploring the digital frontier, one terminal at a time.
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              style={{ fontSize: 'clamp(56px, 10vw, 110px)', fontWeight: 700, color: '#4ade80', letterSpacing: '-0.04em', lineHeight: 1, textTransform: 'uppercase', marginBottom: '10px', textShadow: '0 0 80px rgba(74,222,128,0.18)', fontFamily: "'Share Tech Mono', monospace" }}>
              DCG91422
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} style={{ color: 'rgba(255,255,255,0.2)', fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '16px' }}>
              DEF CON GROUP // COIMBATORE
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} style={{ fontSize: '14px', marginBottom: '28px', color: 'rgba(200,200,200,0.5)' }}>
              We are{' '}
              <TypeWriter strings={['security researchers.', 'red teamers.', 'exploit developers.', 'CTF players.', 'cloud hackers.', 'the 91422 protocol.']}
                style={{ color: '#4ade80', fontFamily: "'Share Tech Mono', monospace", fontSize: '15px' }} />
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ color: 'rgba(200,200,200,0.6)', fontSize: '14px', lineHeight: 1.75, maxWidth: '600px', fontWeight: 300, marginBottom: '40px' }}>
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
              <button onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ background: '#4ade80', color: '#000', border: 'none', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", boxShadow: '4px 4px 0 rgba(74,222,128,0.2)', lineHeight: 1.5, transition: 'all 0.15s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#86efac'; e.currentTarget.style.boxShadow = '2px 2px 0 rgba(74,222,128,0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#4ade80'; e.currentTarget.style.boxShadow = '4px 4px 0 rgba(74,222,128,0.2)'; }}>
                INITIATE SEQUENCE →<br /><span style={{ fontSize: '8px', fontWeight: 400, opacity: 0.6 }}>// SCROLL TO UPCOMING EVENTS</span>
              </button>
              <button onClick={() => navigate('team')}
                style={{ background: 'transparent', color: 'rgba(255,255,255,0.65)', border: '1px solid rgba(255,255,255,0.2)', padding: '14px 28px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.45)'; e.currentTarget.style.color = '#4ade80'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}>
                MEET THE TEAM →
              </button>
            </motion.div>
          </div>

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
                    <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '40px', fontWeight: 400, color: '#fff', lineHeight: 1 }}>{pad(val)}</div>
                    <div style={{ color: 'rgba(74,222,128,0.4)', fontSize: '8px', letterSpacing: '0.4em', marginTop: '6px' }}>{label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '18px' }}>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '9px', letterSpacing: '0.3em', marginBottom: '8px' }}>// QUICK INTEL</p>
              {[['LOCATION', 'COIMBATORE // TBD'], ['FORMAT', 'TALKS + WORKSHOPS'], ['CAPACITY', 'LIMITED'], ['ENTRY', 'OPEN TO ALL']].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.2em' }}>{k}</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '9px', letterSpacing: '0.1em' }}>{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </C>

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

/* ─── Terminal Section ─── */
const TerminalLines = [
  { delay: 0,    text: '$ ./dcg91422 --init',                                          color: '#4ade80' },
  { delay: 400,  text: '[*] Initializing DEF CON Group Coimbatore...',                 color: 'rgba(255,255,255,0.6)' },
  { delay: 900,  text: '[+] Node: CBE-PRIMARY // STATUS: ONLINE',                      color: '#4ade80' },
  { delay: 1400, text: '[*] Loading operative profiles...',                             color: 'rgba(255,255,255,0.6)' },
  { delay: 1800, text: '[+] 3 chapter leads authenticated',                             color: '#4ade80' },
  { delay: 2300, text: '[*] Scanning for events...',                                    color: 'rgba(255,255,255,0.6)' },
  { delay: 2700, text: '[+] Event found: CORE DUMP 0x1 — 04.04.2026',                  color: '#facc15' },
  { delay: 3200, text: '[*] Checking CTF infrastructure...',                            color: 'rgba(255,255,255,0.6)' },
  { delay: 3700, text: '[+] CTF platform: READY',                                      color: '#4ade80' },
  { delay: 4200, text: '[*] Loading workshop curriculum v2.0...',                      color: 'rgba(255,255,255,0.6)' },
  { delay: 4600, text: '[+] 12 modules loaded: AD, Cloud, Web, Pwn, RE, Forensics...', color: '#4ade80' },
  { delay: 5100, text: '[!] ADVISORY: All engagements authorized. Stay ethical.',       color: '#f87171' },
  { delay: 5600, text: '[*] Signal active. Protocol 91422 engaged.',                   color: 'rgba(255,255,255,0.6)' },
  { delay: 6000, text: '$ _',                                                           color: '#4ade80' },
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
    TerminalLines.forEach((line, i) => setTimeout(() => setVisible(v => [...v, i]), line.delay));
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
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', lineHeight: 1.75, fontWeight: 300, maxWidth: '380px' }}>Real-time status of all active operations, infrastructure checks, and field deployments across the 91422 network.</p>
            <div style={{ marginTop: '32px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['NETWORK: UP', 'CTF: READY', 'DISCORD: ACTIVE'].map(s => (
                <span key={s} style={{ fontSize: '9px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.25)', padding: '5px 10px', color: '#4ade80', background: 'rgba(74,222,128,0.06)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#4ade80', animation: 'blink 2s infinite' }} />{s}
                </span>
              ))}
            </div>
          </div>
          <div style={{ border: '1px solid rgba(74,222,128,0.18)', background: '#0a0a0a', fontFamily: "'Share Tech Mono', monospace" }}>
            <div style={{ borderBottom: '1px solid rgba(74,222,128,0.12)', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(74,222,128,0.04)' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['rgba(248,113,113,0.5)', 'rgba(250,204,21,0.5)', 'rgba(74,222,128,0.5)'].map((c, i) => <span key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, display: 'block' }} />)}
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
  if (tag === 'COOKING')  return { border: '1px solid rgba(234,179,8,0.45)',   color: '#eab308', background: 'rgba(234,179,8,0.07)' };
  if (tag === 'CTF')      return { border: '1px solid rgba(59,130,246,0.45)',  color: '#60a5fa', background: 'rgba(59,130,246,0.07)' };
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
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>MISSION<br />DOSSIER</h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '12px', maxWidth: '360px', textAlign: 'right', lineHeight: 1.75, fontWeight: 300 }}>All events are live engagements. Attendance is an active participation in the protocol.</p>
        </div>
      </C>
    </div>
    {events.map((ev, i) => (
      <motion.div key={ev.num} className="event-row" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s', cursor: 'pointer' }}>
        <C>
          <div style={{ padding: '28px 0', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '28px', alignItems: 'start' }}>
            <div style={{ paddingTop: '3px', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '9px', letterSpacing: '0.2em', border: '1px solid rgba(255,255,255,0.15)', padding: '2px 6px', color: 'rgba(255,255,255,0.4)' }}>{ev.num}</span>
              {ev.tags.map(tag => <span key={tag} style={{ fontSize: '9px', letterSpacing: '0.2em', padding: '2px 7px', ...tagColor(tag) }}>{tag}</span>)}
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
  { category: 'WEB EXPLOITATION',   items: [{ name: 'XSS / CSRF', level: 90 }, { name: 'SQLi / IDOR', level: 88 }, { name: 'OAuth / JWT', level: 82 }, { name: 'SSRF / XXE', level: 78 }] },
  { category: 'NETWORK / INFRA',    items: [{ name: 'Active Directory', level: 85 }, { name: 'Lateral Movement', level: 80 }, { name: 'C2 Frameworks', level: 75 }, { name: 'Packet Analysis', level: 88 }] },
  { category: 'CLOUD SECURITY',     items: [{ name: 'AWS Pentesting', level: 82 }, { name: 'IAM Privilege Esc', level: 79 }, { name: 'Container Escape', level: 72 }, { name: 'Serverless Attacks', level: 68 }] },
  { category: 'REVERSE ENGINEERING',items: [{ name: 'Binary Analysis', level: 76 }, { name: 'Malware RE', level: 70 }, { name: 'Anti-Debug Bypass', level: 65 }, { name: 'Firmware Analysis', level: 60 }] },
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
      <div style={{ height: '2px', background: 'rgba(255,255,255,0.06)' }}>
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
            <h2 style={{ fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>SKILLS<br /><span style={{ color: '#4ade80' }}>ARSENAL</span></h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.28)', fontSize: '12px', lineHeight: 1.75, fontWeight: 300, maxWidth: '320px', textAlign: 'right' }}>Collective competencies across all active operatives. Continuously expanding through real-world engagements.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)' }}>
          {skills.map((cat, i) => (
            <motion.div key={cat.category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ padding: '28px 24px', background: '#050505' }}>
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
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>FIELD<br />REPORTS</h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', lineHeight: 1.75, maxWidth: '320px', fontWeight: 300, textAlign: 'right' }}>Recent research drops, CTF results, tool releases, and advisories from the field.</p>
        </div>
      </C>
    </div>
    <C>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)', margin: '0 0 1px 0' }}>
        {intel.map((item, i) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="card-hover"
            style={{ padding: '28px 24px', background: '#050505', cursor: 'pointer', border: '1px solid transparent' }}>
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

/* ─── The Cell (Home preview) ─── */
const homeTeam = [
  { name: 'Athis SN', role: 'Chapter Lead // Red Team', expertise: ['Active Directory', 'Exploit Dev', 'C2 Ops'], img: 'https://picsum.photos/600/750?grayscale&random=11', handle: '@athis_sn' },
  { name: 'Karthikeyan K', role: 'Chapter Lead // Cloud Security', expertise: ['AWS Pentesting', 'IAM Attacks', 'Container Escape'], img: 'https://picsum.photos/600/750?grayscale&random=22', handle: '@karthik_k' },
  { name: 'Jaswanth R', role: 'Chapter Lead // AppSec', expertise: ['Web Exploitation', 'OAuth', 'API Security'], img: 'https://picsum.photos/600/750?grayscale&random=33', handle: '@jaswanth_r' },
];
const TheCell = ({ navigate }) => (
  <section id="team" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '72px 0 44px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// ACTIVE OPERATIVES</p>
            <h2 style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>THE CELL</h2>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px', marginTop: '14px', fontWeight: 300 }}>The architects of the 91422 protocol.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
            <p style={{ color: 'rgba(74,222,128,0.45)', fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase', lineHeight: 2.2, textAlign: 'right' }}>
              SECTOR: SOUTH INDIA<br />STATUS: DEPLOYED<br />NODE: CBE-PRIMARY
            </p>
            {/* ← TEAM PAGE LINK */}
            <button onClick={() => navigate('team')}
              style={{ background: 'transparent', border: '1px solid rgba(74,222,128,0.3)', color: '#4ade80', padding: '8px 18px', fontSize: '9px', letterSpacing: '0.3em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(74,222,128,0.08)'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.6)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)'; }}>
              VIEW ALL OPERATIVES →
            </button>
          </div>
        </div>
      </C>
    </div>
    <div style={{ width: '100%', height: '500px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {homeTeam.map((member, i) => (
        <motion.div key={member.name} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
          onClick={() => navigate('team')}
          style={{ position: 'relative', overflow: 'hidden', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer' }}
          onMouseEnter={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; e.currentTarget.querySelector('img').style.filter = 'grayscale(30%)'; e.currentTarget.querySelector('.expertise').style.opacity = '1'; e.currentTarget.querySelector('.expertise').style.transform = 'translateY(0)'; }}
          onMouseLeave={e => { e.currentTarget.querySelector('img').style.transform = 'scale(1)'; e.currentTarget.querySelector('img').style.filter = 'grayscale(100%)'; e.currentTarget.querySelector('.expertise').style.opacity = '0'; e.currentTarget.querySelector('.expertise').style.transform = 'translateY(8px)'; }}>
          <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', transition: 'transform 0.6s ease, filter 0.5s ease' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 28px' }}>
            <div className="expertise" style={{ opacity: 0, transform: 'translateY(8px)', transition: 'all 0.3s ease', marginBottom: '12px' }}>
              {member.expertise.map(e => <span key={e} style={{ display: 'inline-block', fontSize: '8px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.3)', padding: '2px 6px', color: 'rgba(74,222,128,0.7)', marginRight: '4px', marginBottom: '4px' }}>{e}</span>)}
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

/* ─── Join + About + CTA + Footer (home) ─── */
const JoinSection = () => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(74,222,128,0.02)' }}>
    <C>
      <div style={{ padding: '80px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '14px' }}>// RECRUITMENT PROTOCOL</p>
          <h2 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.05, textTransform: 'uppercase', marginBottom: '24px', fontFamily: "'Share Tech Mono', monospace" }}>JOIN THE<br /><span style={{ color: '#4ade80' }}>NETWORK</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', lineHeight: 1.85, fontWeight: 300, marginBottom: '32px' }}>Whether you're a seasoned red teamer or just starting your journey into offensive security — if you're in South India and driven by curiosity, there's a node for you.</p>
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
          {[{ icon: '◈', title: 'No Experience Gatekeeping', desc: 'We evaluate passion and curiosity, not just years of experience. Beginners and veterans both welcome.' },
            { icon: '⊗', title: 'Located in South India', desc: 'Priority to members in Coimbatore, Chennai, and Tamil Nadu — but remote contributors are considered.' },
            { icon: '⊕', title: 'Contribute Meaningfully', desc: 'Every member contributes: write-ups, tools, research notes, or by showing up and learning together.' },
            { icon: '△', title: 'Operate with Ethics', desc: 'All activities are authorized and responsible. We build offense to understand defense.' }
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

const About = () => (
  <section id="about" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <C>
      <div style={{ padding: '80px 0' }}>
        <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '14px' }}>// ABOUT THE GROUP</p>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', textTransform: 'uppercase', lineHeight: 1.1, marginBottom: '32px', fontFamily: "'Share Tech Mono', monospace" }}>WHAT IS<br />DCG91422?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          <div>
            {['DCG91422 is the official DEF CON Group for Coimbatore, Tamil Nadu. We are a community of hackers, security researchers, and technology enthusiasts united by a passion for offensive security.',
              "Our group runs workshops, CTFs, and meetups designed to push the boundaries of what's possible — from low-level exploitation to cloud infrastructure attacks.",
              "If you're in South India and serious about security, this is your node."
            ].map((p, i) => <p key={i} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13px', lineHeight: 1.85, fontWeight: 300, marginBottom: '14px', fontFamily: "'IBM Plex Mono', monospace" }}>{p}</p>)}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '24px' }}>
              {['RED TEAM', 'APPSEC', 'CLOUD SECURITY', 'REVERSE ENGINEERING', 'CTF', 'EXPLOIT DEV'].map(tag => (
                <span key={tag} style={{ fontSize: '9px', letterSpacing: '0.22em', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', color: 'rgba(255,255,255,0.35)' }}>{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            {[{ icon: '⊕', title: 'Offensive Security Focus', desc: 'We train and build tools for red team operations, penetration testing, and adversarial simulation.' },
              { icon: '⚡', title: 'Community Driven', desc: 'Every member contributes. No gatekeeping. Knowledge is meant to be shared and weaponized together.' },
              { icon: '△', title: 'Responsible Disclosure', desc: 'We operate with integrity. All research follows ethical guidelines and responsible disclosure practices.' }
            ].map((p, i) => (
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
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '14px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.75, fontWeight: 300 }}>The first official DCG91422 gathering. Talks, workshops, live CTF. Chennai, April 4th. Be there.</p>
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

const SharedFooter = ({ navigate }) => (
  <footer style={{ background: '#020202', padding: '44px 0 32px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
    <C>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '40px', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
        <div>
          <div onClick={() => navigate('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', cursor: 'pointer' }}>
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
          {[['HOME', () => navigate('home')], ['EVENTS', () => { navigate('home'); setTimeout(() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' }), 100); }],
            ['TEAM', () => navigate('team')], ['INTEL', () => { navigate('home'); setTimeout(() => document.getElementById('intel')?.scrollIntoView({ behavior: 'smooth' }), 100); }],
            ['ABOUT', () => { navigate('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }]
          ].map(([label, action]) => (
            <span key={label} onClick={action} style={{ display: 'block', color: 'rgba(255,255,255,0.22)', fontSize: '11px', letterSpacing: '0.2em', padding: '4px 0', transition: 'color 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => e.target.style.color = '#4ade80'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.22)'}>{label}</span>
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

/* ═══════════════════════════════════════════════════════════════
   TEAM PAGE SECTIONS
═══════════════════════════════════════════════════════════════ */

const clearanceColor = c => ({ ALPHA: '#4ade80', BETA: '#60a5fa', GAMMA: '#facc15' }[c] || '#fff');
const memberStatusColor = s => ({ ACTIVE: '#4ade80', TRAINING: '#facc15', INACTIVE: '#f87171' }[s] || '#fff');

const MiniSkillBar = ({ name, level, animate }) => (
  <div style={{ marginBottom: '10px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '9px', letterSpacing: '0.15em' }}>{name}</span>
      <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '9px', fontFamily: "'Share Tech Mono', monospace" }}>{level}%</span>
    </div>
    <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }}>
      <div className="skill-fill" style={{ width: animate ? `${level}%` : '0%' }} />
    </div>
  </div>
);

const LEADS = [
  { id: 'L001', name: 'Athis SN', handle: '@athis_sn', role: 'Chapter Lead', division: 'Red Team Operations', clearance: 'ALPHA', img: 'https://picsum.photos/700/900?grayscale&random=101', bio: 'Founding member and primary operator of DCG91422. Specializes in adversarial simulation, C2 framework development, and Active Directory abuse. Has competed in 30+ CTFs across South Asia and contributes to open-source offensive tooling.', skills: [{ name: 'Active Directory Attacks', level: 94 }, { name: 'C2 Framework Ops', level: 88 }, { name: 'Exploit Development', level: 82 }, { name: 'Malware Development', level: 76 }], tags: ['RED TEAM', 'AD ATTACKS', 'C2 OPS', 'EXPLOIT DEV'], stats: { ctfs: '30+', findings: '12', tools: '4', years: '5+' }, socials: { twitter: '#', github: '#', linkedin: '#' }, status: 'ACTIVE' },
  { id: 'L002', name: 'Karthikeyan K', handle: '@karthik_k', role: 'Chapter Lead', division: 'Cloud Security', clearance: 'ALPHA', img: 'https://picsum.photos/700/900?grayscale&random=202', bio: 'Cloud security specialist focused on AWS and GCP attack surfaces. Has responsibly disclosed critical IAM privilege escalation vulnerabilities across multiple cloud providers. Runs the internal cloud lab environment for DCG91422 training.', skills: [{ name: 'AWS Pentesting', level: 90 }, { name: 'IAM Privilege Escalation', level: 87 }, { name: 'Container Escape', level: 79 }, { name: 'Serverless Attacks', level: 74 }], tags: ['CLOUD SEC', 'AWS', 'IAM ATTACKS', 'CONTAINER ESCAPE'], stats: { ctfs: '20+', findings: '8', tools: '3', years: '4+' }, socials: { twitter: '#', github: '#', linkedin: '#' }, status: 'ACTIVE' },
  { id: 'L003', name: 'Jaswanth R', handle: '@jaswanth_r', role: 'Chapter Lead', division: 'Application Security', clearance: 'ALPHA', img: 'https://picsum.photos/700/900?grayscale&random=303', bio: "Web application security researcher with deep expertise in OAuth, API security, and logic flaws. Maintains the group's internal research blog and coordinates responsible disclosures. Active bug bounty hunter with Hall of Fame mentions at multiple programs.", skills: [{ name: 'Web Exploitation', level: 93 }, { name: 'OAuth / JWT Attacks', level: 89 }, { name: 'API Security', level: 85 }, { name: 'SSRF / XXE', level: 80 }], tags: ['APPSEC', 'WEB EXPLOITATION', 'BUG BOUNTY', 'API SEC'], stats: { ctfs: '25+', findings: '15', tools: '2', years: '4+' }, socials: { twitter: '#', github: '#', linkedin: '#' }, status: 'ACTIVE' },
];

const CREW = [
  { id: 'C001', name: 'Vignesh P', handle: '@vignesh_p', role: 'Reverse Engineer', division: 'Malware Analysis', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=11', tags: ['REVERSE ENGINEERING', 'MALWARE RE', 'BINARY ANALYSIS'], stats: { ctfs: '15+', findings: '5', tools: '2', years: '3+' }, status: 'ACTIVE', bio: 'Reverse engineering specialist focused on malware analysis and binary exploitation. Builds custom IDA/Ghidra scripts for team CTF use.', skills: [{ name: 'Binary Analysis', level: 88 }, { name: 'Malware RE', level: 82 }, { name: 'Anti-Debug Bypass', level: 75 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C002', name: 'Priya M', handle: '@priya_sec', role: 'CTF Player', division: 'Cryptography', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=22', tags: ['CRYPTOGRAPHY', 'CTF', 'FORENSICS'], stats: { ctfs: '22+', findings: '3', tools: '1', years: '2+' }, status: 'ACTIVE', bio: 'Cryptography enthusiast and competitive CTF player. Solved novel crypto challenges at NahamCon, PicoCTF and BSides. Writes educational crypto break-downs on the group blog.', skills: [{ name: 'Classical Cryptography', level: 85 }, { name: 'Modern Crypto Attacks', level: 78 }, { name: 'Forensics', level: 72 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C003', name: 'Arjun S', handle: '@arjun_pwn', role: 'Binary Exploiter', division: 'Low-Level Exploitation', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=33', tags: ['BINARY EXPLOITATION', 'PWN', 'KERNEL'], stats: { ctfs: '18+', findings: '7', tools: '3', years: '3+' }, status: 'ACTIVE', bio: 'Pwn specialist with experience in heap exploitation, ROP chains, and kernel privilege escalation. Has submitted multiple CVEs to Linux kernel and open-source projects.', skills: [{ name: 'Heap Exploitation', level: 86 }, { name: 'ROP Chains', level: 83 }, { name: 'Kernel Exploitation', level: 70 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C004', name: 'Divya K', handle: '@divya_infra', role: 'Infrastructure Ops', division: 'Lab & Infrastructure', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=44', tags: ['DEVOPS', 'INFRA', 'NETWORKING'], stats: { ctfs: '10+', findings: '4', tools: '5', years: '3+' }, status: 'ACTIVE', bio: 'Manages DCG91422 internal lab infrastructure, VPN setup, CTF hosting, and cloud lab environments. Background in network security and DevSecOps pipelines.', skills: [{ name: 'Network Security', level: 84 }, { name: 'Lab Infrastructure', level: 90 }, { name: 'DevSecOps', level: 78 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C005', name: 'Surya T', handle: '@surya_iot', role: 'Hardware Hacker', division: 'IoT & Hardware Security', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=55', tags: ['IOT SECURITY', 'HARDWARE', 'FIRMWARE'], stats: { ctfs: '12+', findings: '6', tools: '2', years: '2+' }, status: 'ACTIVE', bio: "Focuses on IoT device exploitation, firmware extraction, and hardware debug interfaces (JTAG/UART). Maintains the group's hardware hacking toolkit.", skills: [{ name: 'Firmware Analysis', level: 82 }, { name: 'JTAG / UART Exploitation', level: 78 }, { name: 'Embedded Systems', level: 74 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C006', name: 'Meera V', handle: '@meera_osint', role: 'Intelligence Analyst', division: 'OSINT & Recon', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=66', tags: ['OSINT', 'RECON', 'SOCIAL ENGINEERING'], stats: { ctfs: '14+', findings: '9', tools: '4', years: '2+' }, status: 'ACTIVE', bio: "Specializes in open-source intelligence gathering, passive recon, and social engineering simulation. Leads the group's pre-engagement recon workflow training.", skills: [{ name: 'OSINT Frameworks', level: 91 }, { name: 'Passive Recon', level: 87 }, { name: 'Social Engineering', level: 80 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C007', name: 'Rohit B', handle: '@rohit_net', role: 'Network Pentester', division: 'Network Security', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=77', tags: ['NETWORK PENTESTING', 'PACKET ANALYSIS', 'AD'], stats: { ctfs: '16+', findings: '8', tools: '3', years: '3+' }, status: 'ACTIVE', bio: 'Network penetration tester specializing in internal network assessments, packet analysis, and lateral movement techniques. Contributes to the workshop curriculum for network attacks.', skills: [{ name: 'Network Pentesting', level: 87 }, { name: 'Packet Analysis', level: 84 }, { name: 'Lateral Movement', level: 79 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C008', name: 'Ananya R', handle: '@ananya_re', role: 'Security Researcher', division: 'Vulnerability Research', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=88', tags: ['VULN RESEARCH', 'BUG BOUNTY', 'REPORTING'], stats: { ctfs: '11+', findings: '11', tools: '1', years: '2+' }, status: 'ACTIVE', bio: 'Vulnerability researcher with Hall of Fame credits at 5+ major bug bounty programs. Writes the group\'s internal disclosure policy templates and coordinates responsible disclosures.', skills: [{ name: 'Vulnerability Research', level: 85 }, { name: 'Bug Bounty Hunting', level: 88 }, { name: 'Technical Writing', level: 82 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C009', name: 'Kiran J', handle: '@kiran_mobile', role: 'Mobile Security', division: 'Android / iOS Pentesting', clearance: 'GAMMA', img: 'https://picsum.photos/400/500?grayscale&random=99', tags: ['MOBILE SEC', 'ANDROID', 'IOS'], stats: { ctfs: '8+', findings: '6', tools: '2', years: '1+' }, status: 'TRAINING', bio: 'Mobile application security tester with focus on Android pentesting, APK reversing, and iOS runtime manipulation. Currently completing OSCP and mobile security certifications.', skills: [{ name: 'Android Pentesting', level: 78 }, { name: 'APK Reversing', level: 74 }, { name: 'iOS Runtime', level: 65 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C010', name: 'Pavithra S', handle: '@pavithra_ai', role: 'AI/ML Security', division: 'Adversarial ML', clearance: 'GAMMA', img: 'https://picsum.photos/400/500?grayscale&random=111', tags: ['AI SECURITY', 'ADVERSARIAL ML', 'LLM ATTACKS'], stats: { ctfs: '6+', findings: '3', tools: '2', years: '1+' }, status: 'TRAINING', bio: 'Emerging focus area in adversarial machine learning, LLM prompt injection, and AI model security. Background in ML engineering. Pioneering the group\'s AI security research track.', skills: [{ name: 'Adversarial ML', level: 72 }, { name: 'LLM Prompt Injection', level: 76 }, { name: 'Model Security Audits', level: 65 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
];

/* ─── Member Modal ─── */
const MemberModal = ({ member, onClose }) => {
  const [skillsVisible, setSkillsVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSkillsVisible(true), 300);
    const handleKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => { clearTimeout(t); window.removeEventListener('keydown', handleKey); };
  }, [onClose]);
  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
        onClick={e => e.stopPropagation()}
        style={{ background: '#0a0a0a', border: '1px solid rgba(74,222,128,0.2)', maxWidth: '860px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>
        <div style={{ background: 'rgba(74,222,128,0.05)', borderBottom: '1px solid rgba(74,222,128,0.1)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.4em' }}>OPERATIVE DOSSIER // {member.id}</span>
            <span style={{ fontSize: '8px', letterSpacing: '0.25em', border: `1px solid ${clearanceColor(member.clearance)}55`, padding: '2px 7px', color: clearanceColor(member.clearance) }}>CLR-{member.clearance}</span>
            <span style={{ fontSize: '8px', letterSpacing: '0.25em', border: `1px solid ${memberStatusColor(member.status)}55`, padding: '2px 7px', color: memberStatusColor(member.status) }}>{member.status}</span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '4px 10px', fontSize: '9px', letterSpacing: '0.3em', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(248,113,113,0.4)'; e.currentTarget.style.color = '#f87171'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
            ESC // CLOSE ×
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr' }}>
          <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ position: 'relative', height: '280px', overflow: 'hidden' }}>
              <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', display: 'block' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.9), transparent 60%)' }} />
              <div style={{ position: 'absolute', top: '10px', left: '10px', width: '14px', height: '14px', borderTop: '1px solid rgba(74,222,128,0.5)', borderLeft: '1px solid rgba(74,222,128,0.5)' }} />
              <div style={{ position: 'absolute', top: '10px', right: '10px', width: '14px', height: '14px', borderTop: '1px solid rgba(74,222,128,0.5)', borderRight: '1px solid rgba(74,222,128,0.5)' }} />
            </div>
            <div style={{ padding: '20px' }}>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// FIELD STATS</p>
              {[['CTFs', member.stats.ctfs], ['FINDINGS', member.stats.findings], ['TOOLS', member.stats.tools], ['YEARS', member.stats.years]].map(([k, v]) => (
                <div key={k} className="stat-box" style={{ marginBottom: '4px' }}>
                  <div style={{ color: '#4ade80', fontSize: '18px', fontFamily: "'Share Tech Mono', monospace" }}>{v}</div>
                  <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.35em', marginTop: '2px' }}>{k}</div>
                </div>
              ))}
              <div style={{ marginTop: '14px' }}>
                <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '8px' }}>CONNECT</p>
                {Object.entries(member.socials).map(([platform, url]) => (
                  <a key={platform} href={url} className="social-btn" style={{ display: 'flex', marginBottom: '4px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(74,222,128,0.4)', display: 'inline-block' }} />
                    {platform.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ padding: '28px 32px' }}>
            <div style={{ marginBottom: '22px' }}>
              <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace", lineHeight: 1 }}>{member.name}</h2>
              <p style={{ color: 'rgba(74,222,128,0.6)', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', marginTop: '6px' }}>{member.role} // {member.division}</p>
              <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '10px', letterSpacing: '0.15em', marginTop: '3px' }}>{member.handle}</p>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', marginBottom: '22px' }}>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// BIO</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', lineHeight: 1.85, fontWeight: 300 }}>{member.bio}</p>
            </div>
            <div style={{ marginBottom: '22px' }}>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '14px' }}>// CAPABILITY PROFILE</p>
              {member.skills.map(skill => <MiniSkillBar key={skill.name} {...skill} animate={skillsVisible} />)}
            </div>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// SPECIALIZATIONS</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {member.tags.map(tag => <span key={tag} style={{ fontSize: '8px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.25)', padding: '3px 8px', color: 'rgba(74,222,128,0.7)', background: 'rgba(74,222,128,0.06)' }}>{tag}</span>)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── Team Page Header ─── */
const TeamPageHeader = ({ navigate }) => (
  <section style={{ paddingTop: '52px', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.035) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1000px', height: '500px', background: 'radial-gradient(ellipse, rgba(74,222,128,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
    <C>
      <div style={{ padding: '80px 0 60px' }}>
        {/* Breadcrumb */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '28px' }}>
          <span onClick={() => navigate('home')} style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.3em', cursor: 'pointer', transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = '#4ade80'} onMouseLeave={e => e.target.style.color = 'rgba(74,222,128,0.4)'}>HOME</span>
          <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: '9px' }}>›</span>
          <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px', letterSpacing: '0.3em' }}>TEAM</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(74,222,128,0.4)', padding: '5px 12px', background: 'rgba(74,222,128,0.07)', marginBottom: '24px', boxShadow: '0 0 20px rgba(74,222,128,0.08)' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', display: 'inline-block', animation: 'blink 1.5s step-end infinite' }} />
          <span style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.35em', fontWeight: 600 }}>OPERATIVE MANIFEST // ALL NODES ACTIVE</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'end' }}>
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// ACTIVE OPERATIVES</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              style={{ fontSize: 'clamp(64px, 10vw, 120px)', fontWeight: 700, color: '#fff', letterSpacing: '-0.04em', lineHeight: 0.95, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace", textShadow: '0 0 80px rgba(74,222,128,0.08)' }}>
              THE<br /><span style={{ color: '#4ade80' }}>CELL</span>
            </motion.h1>
          </div>
          {/* Radar */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.6 }}
            style={{ width: '160px', height: '160px', position: 'relative', flexShrink: 0, marginBottom: '8px' }}>
            {[160, 120, 80, 40].map((size, i) => (
              <div key={size} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: `${size}px`, height: `${size}px`, borderRadius: '50%', border: `1px solid rgba(74,222,128,${0.06 + i * 0.04})` }} />
            ))}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '160px', height: '160px', borderRadius: '50%', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: '50%', width: '80px', height: '80px', transformOrigin: '0 100%', background: 'conic-gradient(from 0deg, transparent, rgba(74,222,128,0.15))', animation: 'radar-sweep 3s linear infinite' }} />
            </div>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 10px #4ade80' }} />
            {[{top:'20%',left:'30%'},{top:'60%',left:'70%'},{top:'35%',left:'65%'},{top:'72%',left:'28%'},{top:'15%',left:'58%'},{top:'55%',left:'42%'}].map((pos, i) => (
              <div key={i} style={{ position: 'absolute', ...pos, width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(74,222,128,0.7)', animation: `blink ${1.5 + i * 0.3}s ease infinite` }} />
            ))}
            <div style={{ position: 'absolute', bottom: '-24px', left: '50%', transform: 'translateX(-50%)', color: 'rgba(74,222,128,0.4)', fontSize: '8px', letterSpacing: '0.3em', whiteSpace: 'nowrap' }}>13 NODES ACTIVE</div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(5, auto)', gap: '32px', paddingTop: '36px', marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', width: 'fit-content' }}>
          {[['TOTAL OPERATIVES', '13'], ['CHAPTER LEADS', '3'], ['CTF VICTORIES', '10+'], ['VULNERABILITIES FOUND', '70+'], ['TOOLS RELEASED', '22+']].map(([label, val]) => (
            <div key={label}>
              <div style={{ color: '#fff', fontSize: '22px', fontWeight: 600, fontFamily: "'Share Tech Mono', monospace", letterSpacing: '-0.02em' }}>{val}</div>
              <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '8px', letterSpacing: '0.35em', marginTop: '4px', textTransform: 'uppercase' }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </C>
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', overflow: 'hidden' }}>
      <div className="marquee-track" style={{ display: 'flex', gap: '48px', padding: '8px 0', whiteSpace: 'nowrap', width: 'max-content' }}>
        {Array(6).fill(['RED TEAM', 'CLOUD SECURITY', 'APPSEC', 'BINARY EXPLOITATION', 'OSINT', 'CRYPTOGRAPHY', 'HARDWARE', 'AI SECURITY', 'MOBILE SEC', 'INFRA OPS']).flat().map((item, i) => (
          <span key={i} style={{ color: 'rgba(74,222,128,0.14)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>{item} //</span>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Leads Section ─── */
const LeadsSection = ({ onSelect }) => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '64px 0 36px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// CLEARANCE LEVEL ALPHA</p>
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>CHAPTER<br />LEADS</h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', maxWidth: '340px', textAlign: 'right', lineHeight: 1.75, fontWeight: 300 }}>Founding architects of the 91422 protocol. Each lead owns an entire security domain.</p>
        </div>
      </C>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {LEADS.map((lead, i) => (
        <motion.div key={lead.id} className="lead-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
          onClick={() => onSelect(lead)} style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer', position: 'relative' }}>
          <div style={{ height: '420px', overflow: 'hidden', position: 'relative' }}>
            <img src={lead.img} alt={lead.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(0.85)', transition: 'transform 0.7s ease, filter 0.5s ease', display: 'block' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.filter = 'grayscale(20%) brightness(0.9)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(100%) brightness(0.85)'; }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,1) 0%, rgba(5,5,5,0.3) 45%, transparent 100%)' }} />
            <div style={{ position: 'absolute', top: '16px', left: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderLeft: '1px solid rgba(74,222,128,0.5)' }} />
            <div style={{ position: 'absolute', top: '16px', right: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderRight: '1px solid rgba(74,222,128,0.5)' }} />
            <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(74,222,128,0.2)', padding: '3px 10px' }}>
              <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '8px', letterSpacing: '0.3em', fontFamily: "'Share Tech Mono', monospace" }}>{lead.id}</span>
            </div>
            <div style={{ position: 'absolute', bottom: '100px', left: '24px' }}>
              <span style={{ fontSize: '8px', letterSpacing: '0.3em', border: `1px solid ${clearanceColor(lead.clearance)}55`, padding: '3px 8px', color: clearanceColor(lead.clearance), background: `${clearanceColor(lead.clearance)}0d` }}>CLR-{lead.clearance}</span>
            </div>
          </div>
          <div style={{ padding: '24px 28px 28px', background: '#050505', borderTop: '1px solid rgba(74,222,128,0.06)' }}>
            <h3 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace", marginBottom: '4px' }}>{lead.name}</h3>
            <p style={{ color: 'rgba(74,222,128,0.65)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '2px' }}>{lead.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '16px' }}>{lead.division}</p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', lineHeight: 1.7, fontWeight: 300, marginBottom: '16px' }}>{lead.bio.substring(0, 120)}...</p>
            <div style={{ marginBottom: '16px' }}>{lead.skills.slice(0, 2).map(s => <MiniSkillBar key={s.name} {...s} animate={true} />)}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
              {lead.tags.map(tag => <span key={tag} style={{ fontSize: '8px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.2)', padding: '2px 6px', color: 'rgba(74,222,128,0.6)', background: 'rgba(74,222,128,0.05)' }}>{tag}</span>)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', marginBottom: '18px' }}>
              {[['CTFs', lead.stats.ctfs], ['FINDS', lead.stats.findings], ['TOOLS', lead.stats.tools], ['YRS', lead.stats.years]].map(([k, v]) => (
                <div key={k} className="stat-box">
                  <div style={{ color: '#4ade80', fontSize: '14px', fontFamily: "'Share Tech Mono', monospace" }}>{v}</div>
                  <div style={{ color: 'rgba(255,255,255,0.2)', fontSize: '7px', letterSpacing: '0.3em', marginTop: '2px' }}>{k}</div>
                </div>
              ))}
            </div>
            <button style={{ width: '100%', background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.2)', color: 'rgba(74,222,128,0.7)', padding: '10px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(74,222,128,0.12)'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.5)'; e.currentTarget.style.color = '#4ade80'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(74,222,128,0.06)'; e.currentTarget.style.borderColor = 'rgba(74,222,128,0.2)'; e.currentTarget.style.color = 'rgba(74,222,128,0.7)'; }}>
              VIEW FULL DOSSIER →
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ─── Crew Grid ─── */
const CrewGrid = ({ onSelect }) => {
  const [filter, setFilter] = useState('ALL');
  const filterOptions = ['ALL', 'REVERSE ENGINEERING', 'CRYPTOGRAPHY', 'BINARY EXPLOITATION', 'OSINT', 'IOT SECURITY', 'TRAINING'];
  const filtered = filter === 'ALL' ? CREW : filter === 'TRAINING' ? CREW.filter(c => c.clearance === 'GAMMA') : CREW.filter(c => c.tags.includes(filter));
  return (
    <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <C>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '64px 0 36px' }}>
            <div>
              <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// CLEARANCE LEVEL BETA / GAMMA</p>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>THE CREW</h2>
            </div>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '600px' }}>
              {filterOptions.map(f => <button key={f} className={`filter-btn${filter === f || (f === 'TRAINING' && filter === 'TRAINING') ? ' active' : ''}`} onClick={() => setFilter(f)}>{f}</button>)}
            </div>
          </div>
        </C>
      </div>
      <C>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)', margin: '1px 0' }}>
          {filtered.map((member, i) => (
            <motion.div key={member.id} className="crew-card" layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(member)} style={{ background: '#050505', border: '1px solid transparent' }}>
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', transition: 'transform 0.5s ease, filter 0.4s ease', display: 'block' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.filter = 'grayscale(30%)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(100%)'; }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.95), transparent 55%)' }} />
                <div style={{ position: 'absolute', top: '8px', left: '8px' }}>
                  <span style={{ fontSize: '7px', letterSpacing: '0.2em', border: `1px solid ${clearanceColor(member.clearance)}44`, padding: '2px 5px', color: clearanceColor(member.clearance), background: 'rgba(0,0,0,0.6)' }}>{member.clearance}</span>
                </div>
                <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: memberStatusColor(member.status), display: 'block', animation: 'blink 2s infinite', boxShadow: `0 0 6px ${memberStatusColor(member.status)}` }} />
                </div>
              </div>
              <div style={{ padding: '16px 18px 20px' }}>
                <p style={{ color: 'rgba(74,222,128,0.35)', fontSize: '8px', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '4px' }}>{member.id}</p>
                <h3 style={{ color: '#fff', fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em', fontFamily: "'IBM Plex Mono', monospace", marginBottom: '2px' }}>{member.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>{member.role}</p>
                <MiniSkillBar name={member.skills[0].name} level={member.skills[0].level} animate={true} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginBottom: '12px' }}>
                  {member.tags.slice(0, 2).map(tag => <span key={tag} style={{ fontSize: '7px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.18)', padding: '2px 5px', color: 'rgba(74,222,128,0.5)' }}>{tag}</span>)}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3px' }}>
                  {[['CTFs', member.stats.ctfs], ['FINDS', member.stats.findings], ['YRS', member.stats.years]].map(([k, v]) => (
                    <div key={k} style={{ textAlign: 'center', padding: '6px 4px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.01)' }}>
                      <div style={{ color: 'rgba(74,222,128,0.7)', fontSize: '12px', fontFamily: "'Share Tech Mono', monospace" }}>{v}</div>
                      <div style={{ color: 'rgba(255,255,255,0.18)', fontSize: '7px', letterSpacing: '0.3em', marginTop: '1px' }}>{k}</div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '12px', textAlign: 'center', color: 'rgba(74,222,128,0.35)', fontSize: '8px', letterSpacing: '0.3em' }}>VIEW DOSSIER ›</div>
              </div>
            </motion.div>
          ))}
        </div>
      </C>
    </section>
  );
};

const JoinBanner = () => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(74,222,128,0.015)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
    <C>
      <div style={{ padding: '72px 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: '60px', alignItems: 'center' }}>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// EXPAND THE NETWORK</p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', textTransform: 'uppercase', lineHeight: 1.05, marginBottom: '16px', fontFamily: "'Share Tech Mono', monospace" }}>WANT TO JOIN<br /><span style={{ color: '#4ade80' }}>THE CELL?</span></h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', lineHeight: 1.75, fontWeight: 300, maxWidth: '560px' }}>We're recruiting driven individuals across all security domains. Curiosity and commitment are the only prerequisites.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flexShrink: 0 }}>
          <button style={{ background: '#4ade80', color: '#000', border: 'none', padding: '14px 32px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 700, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", boxShadow: '4px 4px 0 rgba(74,222,128,0.2)', transition: 'all 0.15s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#86efac'; e.currentTarget.style.boxShadow = '2px 2px 0 rgba(74,222,128,0.2)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#4ade80'; e.currentTarget.style.boxShadow = '4px 4px 0 rgba(74,222,128,0.2)'; }}>
            APPLY TO DCG91422 →
          </button>
          <button style={{ background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.15)', padding: '14px 32px', fontSize: '9px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s', whiteSpace: 'nowrap' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(74,222,128,0.4)'; e.currentTarget.style.color = '#4ade80'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}>
            JOIN DISCORD
          </button>
        </div>
      </div>
    </C>
  </section>
);

/* ═══════════════════════════════════════════════════════════════
   PAGE VIEWS
═══════════════════════════════════════════════════════════════ */

const HomePage = ({ navigate }) => (
  <div className="page-transition">
    <Hero navigate={navigate} />
    <TerminalSection />
    <MissionDossier />
    <SkillsMatrix />
    <IntelFeed />
    <TheCell navigate={navigate} />
    <JoinSection />
    <About />
    <CTABroadcast />
  </div>
);

const TeamPageView = ({ navigate }) => {
  const [selected, setSelected] = useState(null);
  return (
    <div className="page-transition">
      <TeamPageHeader navigate={navigate} />
      <LeadsSection onSelect={setSelected} />
      <CrewGrid onSelect={setSelected} />
      <JoinBanner />
      <AnimatePresence>
        {selected && <MemberModal member={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   ROOT APP  —  simple in-memory router
═══════════════════════════════════════════════════════════════ */
const App = () => {
  const [page, setPage] = useState('home');

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <FontInjector />
      <div className="noise-overlay" />
      <div className="scanline" />
      <div style={{ background: '#050505', minHeight: '100vh', overflowX: 'hidden' }}>
        <Navbar page={page} navigate={navigate} />
        <AnimatePresence mode="wait">
          {page === 'home'
            ? <HomePage key="home" navigate={navigate} />
            : <TeamPageView key="team" navigate={navigate} />
          }
        </AnimatePresence>
        <SharedFooter navigate={navigate} />
      </div>
    </>
  );
};

export default App;