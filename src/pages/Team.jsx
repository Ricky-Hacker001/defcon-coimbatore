import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Font & Global Styles ─── */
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
      ::-webkit-scrollbar-track { background: #080808; }
      ::-webkit-scrollbar-thumb { background: rgba(74,222,128,0.25); border-radius: 2px; }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      @keyframes scanline { 0%{top:-2px} 100%{top:100vh} }
      @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.2);opacity:0} }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      @keyframes glitch-shift { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-3px)} 40%{transform:translateX(3px)} 60%{transform:translateX(-2px)} 80%{transform:translateX(2px)} }
      @keyframes radar-sweep { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      @keyframes noise { 0%{background-position:0 0} 10%{background-position:-5% -10%} 20%{background-position:-15% 5%} 30%{background-position:7% -25%} 100%{background-position:0 0} }
      @keyframes fadeInUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      .marquee-track { animation: marquee 40s linear infinite; }
      .scanline-fx { position:fixed;top:-2px;left:0;right:0;height:2px;background:linear-gradient(transparent,rgba(74,222,128,0.04),transparent);animation:scanline 8s linear infinite;pointer-events:none;z-index:9998; }
      .noise-overlay { position:fixed;inset:0;pointer-events:none;z-index:9997;opacity:0.02;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:noise 0.4s steps(2) infinite; }
      .lead-card { transition: all 0.4s cubic-bezier(0.16,1,0.3,1); }
      .lead-card:hover { transform: translateY(-4px); }
      .crew-card { transition: all 0.3s ease; cursor: pointer; }
      .crew-card:hover { background: rgba(74,222,128,0.03) !important; border-color: rgba(74,222,128,0.25) !important; }
      .nav-link { color: rgba(255,255,255,0.35); text-decoration: none; font-size: 10px; letter-spacing: 0.3em; transition: color 0.2s; }
      .nav-link:hover { color: #4ade80; }
      .social-btn { display:flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.4);font-size:9px;letter-spacing:0.2em;text-decoration:none;transition:all 0.2s;cursor:pointer;background:transparent; }
      .social-btn:hover { border-color:rgba(74,222,128,0.4);color:#4ade80;background:rgba(74,222,128,0.05); }
      .stat-box { border:1px solid rgba(255,255,255,0.06);padding:14px 16px;background:rgba(255,255,255,0.01);text-align:center;transition:all 0.2s; }
      .stat-box:hover { border-color:rgba(74,222,128,0.2);background:rgba(74,222,128,0.03); }
      .filter-btn { padding:6px 14px;font-size:9px;letter-spacing:0.3em;border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.35);background:transparent;cursor:pointer;font-family:'IBM Plex Mono',monospace;transition:all 0.2s; }
      .filter-btn:hover,.filter-btn.active { border-color:rgba(74,222,128,0.45);color:#4ade80;background:rgba(74,222,128,0.06); }
      .modal-backdrop { position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:24px; }
      .skill-fill { height:1px;background:linear-gradient(90deg,rgba(74,222,128,0.3),#4ade80);transition:width 1.2s cubic-bezier(0.16,1,0.3,1); }
    `;
    document.head.appendChild(style);
  }, []);
  return null;
};

const C = ({ children, style = {} }) => (
  <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px', ...style }}>{children}</div>
);

/* ─── DATA ─── */
const LEADS = [
  {
    id: 'L001',
    name: 'Athis SN',
    handle: '@athis_sn',
    role: 'Chapter Lead',
    division: 'Red Team Operations',
    clearance: 'ALPHA',
    img: 'https://picsum.photos/700/900?grayscale&random=101',
    bio: 'Founding member and primary operator of DCG91422. Specializes in adversarial simulation, C2 framework development, and Active Directory abuse. Has competed in 30+ CTFs across South Asia and contributes to open-source offensive tooling.',
    skills: [
      { name: 'Active Directory Attacks', level: 94 },
      { name: 'C2 Framework Ops', level: 88 },
      { name: 'Exploit Development', level: 82 },
      { name: 'Malware Development', level: 76 },
    ],
    tags: ['RED TEAM', 'AD ATTACKS', 'C2 OPS', 'EXPLOIT DEV'],
    stats: { ctfs: '30+', findings: '12', tools: '4', years: '5+' },
    socials: { twitter: '#', github: '#', linkedin: '#' },
    status: 'ACTIVE',
  },
  {
    id: 'L002',
    name: 'Karthikeyan K',
    handle: '@karthik_k',
    role: 'Chapter Lead',
    division: 'Cloud Security',
    clearance: 'ALPHA',
    img: 'https://picsum.photos/700/900?grayscale&random=202',
    bio: 'Cloud security specialist focused on AWS and GCP attack surfaces. Has responsibly disclosed critical IAM privilege escalation vulnerabilities across multiple cloud providers. Runs the internal cloud lab environment for DCG91422 training.',
    skills: [
      { name: 'AWS Pentesting', level: 90 },
      { name: 'IAM Privilege Escalation', level: 87 },
      { name: 'Container Escape', level: 79 },
      { name: 'Serverless Attacks', level: 74 },
    ],
    tags: ['CLOUD SEC', 'AWS', 'IAM ATTACKS', 'CONTAINER ESCAPE'],
    stats: { ctfs: '20+', findings: '8', tools: '3', years: '4+' },
    socials: { twitter: '#', github: '#', linkedin: '#' },
    status: 'ACTIVE',
  },
  {
    id: 'L003',
    name: 'Jaswanth R',
    handle: '@jaswanth_r',
    role: 'Chapter Lead',
    division: 'Application Security',
    clearance: 'ALPHA',
    img: 'https://picsum.photos/700/900?grayscale&random=303',
    bio: 'Web application security researcher with deep expertise in OAuth, API security, and logic flaws. Maintains the group\'s internal research blog and coordinates responsible disclosures. Active bug bounty hunter with Hall of Fame mentions at multiple programs.',
    skills: [
      { name: 'Web Exploitation', level: 93 },
      { name: 'OAuth / JWT Attacks', level: 89 },
      { name: 'API Security', level: 85 },
      { name: 'SSRF / XXE', level: 80 },
    ],
    tags: ['APPSEC', 'WEB EXPLOITATION', 'BUG BOUNTY', 'API SEC'],
    stats: { ctfs: '25+', findings: '15', tools: '2', years: '4+' },
    socials: { twitter: '#', github: '#', linkedin: '#' },
    status: 'ACTIVE',
  },
];

const CREW = [
  { id: 'C001', name: 'Vignesh P', handle: '@vignesh_p', role: 'Reverse Engineer', division: 'Malware Analysis', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=11', tags: ['REVERSE ENGINEERING', 'MALWARE RE', 'BINARY ANALYSIS'], stats: { ctfs: '15+', findings: '5', tools: '2', years: '3+' }, status: 'ACTIVE', bio: 'Reverse engineering specialist focused on malware analysis and binary exploitation. Builds custom IDA/Ghidra scripts for team CTF use.', skills: [{ name: 'Binary Analysis', level: 88 }, { name: 'Malware RE', level: 82 }, { name: 'Anti-Debug Bypass', level: 75 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C002', name: 'Priya M', handle: '@priya_sec', role: 'CTF Player', division: 'Cryptography', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=22', tags: ['CRYPTOGRAPHY', 'CTF', 'FORENSICS'], stats: { ctfs: '22+', findings: '3', tools: '1', years: '2+' }, status: 'ACTIVE', bio: 'Cryptography enthusiast and competitive CTF player. Solved novel crypto challenges at NahamCon, PicoCTF and BSides. Writes educational crypto break-downs on the group blog.', skills: [{ name: 'Classical Cryptography', level: 85 }, { name: 'Modern Crypto Attacks', level: 78 }, { name: 'Forensics', level: 72 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C003', name: 'Arjun S', handle: '@arjun_pwn', role: 'Binary Exploiter', division: 'Low-Level Exploitation', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=33', tags: ['BINARY EXPLOITATION', 'PWN', 'KERNEL'], stats: { ctfs: '18+', findings: '7', tools: '3', years: '3+' }, status: 'ACTIVE', bio: 'Pwn specialist with experience in heap exploitation, ROP chains, and kernel privilege escalation. Has submitted multiple CVEs to Linux kernel and open-source projects.', skills: [{ name: 'Heap Exploitation', level: 86 }, { name: 'ROP Chains', level: 83 }, { name: 'Kernel Exploitation', level: 70 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C004', name: 'Divya K', handle: '@divya_infra', role: 'Infrastructure Ops', division: 'Lab & Infrastructure', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=44', tags: ['DEVOPS', 'INFRA', 'NETWORKING'], stats: { ctfs: '10+', findings: '4', tools: '5', years: '3+' }, status: 'ACTIVE', bio: 'Manages DCG91422 internal lab infrastructure, VPN setup, CTF hosting, and cloud lab environments. Background in network security and DevSecOps pipelines.', skills: [{ name: 'Network Security', level: 84 }, { name: 'Lab Infrastructure', level: 90 }, { name: 'DevSecOps', level: 78 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C005', name: 'Surya T', handle: '@surya_iot', role: 'Hardware Hacker', division: 'IoT & Hardware Security', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=55', tags: ['IOT SECURITY', 'HARDWARE', 'FIRMWARE'], stats: { ctfs: '12+', findings: '6', tools: '2', years: '2+' }, status: 'ACTIVE', bio: 'Focuses on IoT device exploitation, firmware extraction, and hardware debug interfaces (JTAG/UART). Maintains the group\'s hardware hacking toolkit.', skills: [{ name: 'Firmware Analysis', level: 82 }, { name: 'JTAG / UART Exploitation', level: 78 }, { name: 'Embedded Systems', level: 74 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C006', name: 'Meera V', handle: '@meera_osint', role: 'Intelligence Analyst', division: 'OSINT & Recon', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=66', tags: ['OSINT', 'RECON', 'SOCIAL ENGINEERING'], stats: { ctfs: '14+', findings: '9', tools: '4', years: '2+' }, status: 'ACTIVE', bio: 'Specializes in open-source intelligence gathering, passive recon, and social engineering simulation. Leads the group\'s pre-engagement recon workflow training.', skills: [{ name: 'OSINT Frameworks', level: 91 }, { name: 'Passive Recon', level: 87 }, { name: 'Social Engineering', level: 80 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C007', name: 'Rohit B', handle: '@rohit_net', role: 'Network Pentester', division: 'Network Security', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=77', tags: ['NETWORK PENTESTING', 'PACKET ANALYSIS', 'AD'], stats: { ctfs: '16+', findings: '8', tools: '3', years: '3+' }, status: 'ACTIVE', bio: 'Network penetration tester specializing in internal network assessments, packet analysis, and lateral movement techniques. Contributes to the workshop curriculum for network attacks.', skills: [{ name: 'Network Pentesting', level: 87 }, { name: 'Packet Analysis', level: 84 }, { name: 'Lateral Movement', level: 79 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C008', name: 'Ananya R', handle: '@ananya_re', role: 'Security Researcher', division: 'Vulnerability Research', clearance: 'BETA', img: 'https://picsum.photos/400/500?grayscale&random=88', tags: ['VULN RESEARCH', 'BUG BOUNTY', 'REPORTING'], stats: { ctfs: '11+', findings: '11', tools: '1', years: '2+' }, status: 'ACTIVE', bio: 'Vulnerability researcher with Hall of Fame credits at 5+ major bug bounty programs. Writes the group\'s internal disclosure policy templates and coordinates responsible disclosures.', skills: [{ name: 'Vulnerability Research', level: 85 }, { name: 'Bug Bounty Hunting', level: 88 }, { name: 'Technical Writing', level: 82 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C009', name: 'Kiran J', handle: '@kiran_mobile', role: 'Mobile Security', division: 'Android / iOS Pentesting', clearance: 'GAMMA', img: 'https://picsum.photos/400/500?grayscale&random=99', tags: ['MOBILE SEC', 'ANDROID', 'IOS'], stats: { ctfs: '8+', findings: '6', tools: '2', years: '1+' }, status: 'TRAINING', bio: 'Mobile application security tester with focus on Android pentesting, APK reversing, and iOS runtime manipulation. Currently completing OSCP and mobile security certifications.', skills: [{ name: 'Android Pentesting', level: 78 }, { name: 'APK Reversing', level: 74 }, { name: 'iOS Runtime', level: 65 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
  { id: 'C010', name: 'Pavithra S', handle: '@pavithra_ai', role: 'AI/ML Security', division: 'Adversarial ML', clearance: 'GAMMA', img: 'https://picsum.photos/400/500?grayscale&random=111', tags: ['AI SECURITY', 'ADVERSARIAL ML', 'LLM ATTACKS'], stats: { ctfs: '6+', findings: '3', tools: '2', years: '1+' }, status: 'TRAINING', bio: 'Emerging focus area in adversarial machine learning, LLM prompt injection, and AI model security. Background in ML engineering. Pioneering the group\'s AI security research track.', skills: [{ name: 'Adversarial ML', level: 72 }, { name: 'LLM Prompt Injection', level: 76 }, { name: 'Model Security Audits', level: 65 }], socials: { twitter: '#', github: '#', linkedin: '#' } },
];

const clearanceColor = c => ({ ALPHA: '#4ade80', BETA: '#60a5fa', GAMMA: '#facc15' }[c] || '#fff');
const statusColor = s => ({ ACTIVE: '#4ade80', TRAINING: '#facc15', INACTIVE: '#f87171' }[s] || '#fff');

/* ─── Skill Bar (inline) ─── */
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
    <AnimatePresence>
      <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
          onClick={e => e.stopPropagation()}
          style={{ background: '#0a0a0a', border: '1px solid rgba(74,222,128,0.2)', maxWidth: '860px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>

          {/* Header strip */}
          <div style={{ background: 'rgba(74,222,128,0.05)', borderBottom: '1px solid rgba(74,222,128,0.1)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.4em', fontFamily: "'Share Tech Mono', monospace" }}>OPERATIVE DOSSIER // {member.id}</span>
              <span style={{ fontSize: '8px', letterSpacing: '0.25em', border: `1px solid ${clearanceColor(member.clearance)}55`, padding: '2px 7px', color: clearanceColor(member.clearance) }}>CLR-{member.clearance}</span>
              <span style={{ fontSize: '8px', letterSpacing: '0.25em', border: `1px solid ${statusColor(member.status)}55`, padding: '2px 7px', color: statusColor(member.status) }}>{member.status}</span>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '4px 10px', fontSize: '9px', letterSpacing: '0.3em', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(248,113,113,0.4)'; e.currentTarget.style.color = '#f87171'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}>
              ESC // CLOSE ×
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '0' }}>
            {/* Left: photo + stats */}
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
                    <div style={{ color: '#4ade80', fontSize: '18px', fontFamily: "'Share Tech Mono', monospace", fontWeight: 400 }}>{v}</div>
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

            {/* Right: details */}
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
                  {member.tags.map(tag => (
                    <span key={tag} style={{ fontSize: '8px', letterSpacing: '0.2em', border: '1px solid rgba(74,222,128,0.25)', padding: '3px 8px', color: 'rgba(74,222,128,0.7)', background: 'rgba(74,222,128,0.06)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ─── Navbar ─── */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? 'rgba(5,5,5,0.97)' : 'transparent', borderBottom: `1px solid ${scrolled ? 'rgba(74,222,128,0.12)' : 'transparent'}`, backdropFilter: scrolled ? 'blur(12px)' : 'none', transition: 'all 0.4s', fontFamily: "'IBM Plex Mono', monospace" }}>
      <C>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '26px', height: '26px', border: '1px solid rgba(74,222,128,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(74,222,128,0.06)', position: 'relative' }}>
              <span style={{ color: '#4ade80', fontSize: '13px' }}>⊕</span>
              <div style={{ position: 'absolute', inset: '-4px', border: '1px solid rgba(74,222,128,0.1)', animation: 'pulse-ring 2.5s ease-out infinite' }} />
            </div>
            <div>
              <div style={{ color: '#fff', fontSize: '13px', fontWeight: 700, letterSpacing: '0.15em' }}>DCG91422</div>
              <div style={{ color: 'rgba(74,222,128,0.45)', fontSize: '8px', letterSpacing: '0.35em', textTransform: 'uppercase' }}>DEF CON COIMBATORE</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
            {['HOME', 'EVENTS', 'INTEL', 'ABOUT'].map(item => (
              <a key={item} href="#" className="nav-link">{item}</a>
            ))}
            <a href="#" className="nav-link" style={{ color: '#4ade80', borderBottom: '1px solid rgba(74,222,128,0.4)', paddingBottom: '2px' }}>TEAM</a>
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

/* ─── Page Header ─── */
const PageHeader = () => (
  <section style={{ paddingTop: '52px', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.035) 1px, transparent 1px)', backgroundSize: '48px 48px', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '1000px', height: '500px', background: 'radial-gradient(ellipse, rgba(74,222,128,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
    <C>
      <div style={{ padding: '80px 0 60px' }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(74,222,128,0.4)', padding: '5px 12px', background: 'rgba(74,222,128,0.07)', marginBottom: '24px', boxShadow: '0 0 20px rgba(74,222,128,0.08)' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 8px #4ade80', display: 'inline-block', animation: 'blink 1.5s step-end infinite' }} />
          <span style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.35em', fontWeight: 600 }}>OPERATIVE MANIFEST // ALL NODES ACTIVE</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'end' }}>
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
              style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// ACTIVE OPERATIVES</motion.p>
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

        {/* Stats row */}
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

    {/* Ticker */}
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', overflow: 'hidden' }}>
      <div className="marquee-track" style={{ display: 'flex', gap: '48px', padding: '8px 0', whiteSpace: 'nowrap', width: 'max-content' }}>
        {Array(6).fill(['RED TEAM', 'CLOUD SECURITY', 'APPSEC', 'BINARY EXPLOITATION', 'OSINT', 'CRYPTOGRAPHY', 'HARDWARE', 'AI SECURITY', 'MOBILE SEC', 'INFRA OPS']).flat().map((item, i) => (
          <span key={i} style={{ color: 'rgba(74,222,128,0.14)', fontSize: '9px', letterSpacing: '0.4em', textTransform: 'uppercase' }}>{item} //</span>
        ))}
      </div>
    </div>
  </section>
);

/* ─── Chapter Leads (Featured) ─── */
const LeadsSection = ({ onSelect }) => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <C>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '64px 0 36px' }}>
          <div>
            <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// CLEARANCE LEVEL ALPHA</p>
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>
              CHAPTER<br />LEADS
            </h2>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px', maxWidth: '340px', textAlign: 'right', lineHeight: 1.75, fontWeight: 300 }}>
            Founding architects of the 91422 protocol. Each lead owns an entire security domain.
          </p>
        </div>
      </C>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      {LEADS.map((lead, i) => (
        <motion.div key={lead.id} className="lead-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
          onClick={() => onSelect(lead)}
          style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none', cursor: 'pointer', position: 'relative' }}>

          {/* Image */}
          <div style={{ height: '420px', overflow: 'hidden', position: 'relative' }}>
            <img src={lead.img} alt={lead.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) brightness(0.85)', transition: 'transform 0.7s ease, filter 0.5s ease', display: 'block' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.filter = 'grayscale(20%) brightness(0.9)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(100%) brightness(0.85)'; }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,1) 0%, rgba(5,5,5,0.3) 45%, transparent 100%)' }} />
            {/* Corner markers */}
            <div style={{ position: 'absolute', top: '16px', left: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderLeft: '1px solid rgba(74,222,128,0.5)' }} />
            <div style={{ position: 'absolute', top: '16px', right: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderRight: '1px solid rgba(74,222,128,0.5)' }} />
            {/* ID badge */}
            <div style={{ position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(74,222,128,0.2)', padding: '3px 10px' }}>
              <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '8px', letterSpacing: '0.3em', fontFamily: "'Share Tech Mono', monospace" }}>{lead.id}</span>
            </div>
            {/* Clearance */}
            <div style={{ position: 'absolute', bottom: '100px', left: '24px' }}>
              <span style={{ fontSize: '8px', letterSpacing: '0.3em', border: `1px solid ${clearanceColor(lead.clearance)}55`, padding: '3px 8px', color: clearanceColor(lead.clearance), background: `${clearanceColor(lead.clearance)}0d` }}>CLR-{lead.clearance}</span>
            </div>
          </div>

          {/* Info */}
          <div style={{ padding: '24px 28px 28px', background: '#050505', borderTop: '1px solid rgba(74,222,128,0.06)' }}>
            <h3 style={{ color: '#fff', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace", marginBottom: '4px' }}>{lead.name}</h3>
            <p style={{ color: 'rgba(74,222,128,0.65)', fontSize: '9px', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '2px' }}>{lead.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '9px', letterSpacing: '0.2em', marginBottom: '16px' }}>{lead.division}</p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', lineHeight: 1.7, fontWeight: 300, marginBottom: '16px' }}>{lead.bio.substring(0, 120)}...</p>

            {/* Skill preview */}
            <div style={{ marginBottom: '16px' }}>
              {lead.skills.slice(0, 2).map(s => <MiniSkillBar key={s.name} {...s} animate={true} />)}
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '16px' }}>
              {lead.tags.map(tag => (
                <span key={tag} style={{ fontSize: '8px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.2)', padding: '2px 6px', color: 'rgba(74,222,128,0.6)', background: 'rgba(74,222,128,0.05)' }}>{tag}</span>
              ))}
            </div>

            {/* Stats */}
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
  const divisions = ['ALL', ...Array.from(new Set(CREW.map(c => c.clearance === 'GAMMA' ? 'GAMMA' : c.tags[0])))];
  const filtered = filter === 'ALL' ? CREW : CREW.filter(c => c.tags.includes(filter) || (filter === 'GAMMA' && c.clearance === 'GAMMA'));

  return (
    <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <C>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '64px 0 36px' }}>
            <div>
              <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '10px' }}>// CLEARANCE LEVEL BETA / GAMMA</p>
              <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1, textTransform: 'uppercase', fontFamily: "'Share Tech Mono', monospace" }}>
                THE CREW
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '600px' }}>
              {['ALL', 'REVERSE ENGINEERING', 'CRYPTOGRAPHY', 'BINARY EXPLOITATION', 'OSINT', 'IOT SECURITY', 'TRAINING'].map(f => (
                <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f === 'TRAINING' ? 'GAMMA' : f)}>{f}</button>
              ))}
            </div>
          </div>
        </C>
      </div>

      <C>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.04)', margin: '1px 0' }}>
          {filtered.map((member, i) => (
            <motion.div key={member.id} className="crew-card" layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(member)}
              style={{ background: '#050505', border: '1px solid transparent', padding: '0' }}>

              {/* Photo */}
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <img src={member.img} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%)', transition: 'transform 0.5s ease, filter 0.4s ease', display: 'block' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.filter = 'grayscale(30%)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(100%)'; }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.95), transparent 55%)' }} />
                <div style={{ position: 'absolute', top: '8px', left: '8px' }}>
                  <span style={{ fontSize: '7px', letterSpacing: '0.2em', border: `1px solid ${clearanceColor(member.clearance)}44`, padding: '2px 5px', color: clearanceColor(member.clearance), background: 'rgba(0,0,0,0.6)' }}>{member.clearance}</span>
                </div>
                <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor(member.status), display: 'block', animation: 'blink 2s infinite', boxShadow: `0 0 6px ${statusColor(member.status)}` }} />
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '16px 18px 20px' }}>
                <p style={{ color: 'rgba(74,222,128,0.35)', fontSize: '8px', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '4px' }}>{member.id}</p>
                <h3 style={{ color: '#fff', fontSize: '14px', fontWeight: 600, letterSpacing: '-0.01em', fontFamily: "'IBM Plex Mono', monospace", marginBottom: '2px' }}>{member.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>{member.role}</p>

                {/* Primary skill bar */}
                <MiniSkillBar name={member.skills[0].name} level={member.skills[0].level} animate={true} />

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px', marginBottom: '12px' }}>
                  {member.tags.slice(0, 2).map(tag => (
                    <span key={tag} style={{ fontSize: '7px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.18)', padding: '2px 5px', color: 'rgba(74,222,128,0.5)' }}>{tag}</span>
                  ))}
                </div>

                {/* Quick stats */}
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

/* ─── Join Banner ─── */
const JoinBanner = () => (
  <section style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(74,222,128,0.015)', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(74,222,128,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.03) 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none' }} />
    <C>
      <div style={{ padding: '72px 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: '60px', alignItems: 'center' }}>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.5em', textTransform: 'uppercase', marginBottom: '12px' }}>// EXPAND THE NETWORK</p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', textTransform: 'uppercase', lineHeight: 1.05, marginBottom: '16px', fontFamily: "'Share Tech Mono', monospace" }}>
            WANT TO JOIN<br /><span style={{ color: '#4ade80' }}>THE CELL?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '13px', lineHeight: 1.75, fontWeight: 300, maxWidth: '560px' }}>
            We're recruiting driven individuals across all security domains. Whether you're a veteran or just starting out — curiosity and commitment are the only prerequisites.
          </p>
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

/* ─── Footer ─── */
const Footer = () => (
  <footer style={{ background: '#020202', padding: '32px 0', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
    <C>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: 'rgba(74,222,128,0.3)', fontSize: '16px' }}>⊕</span>
          <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em' }}>DCG91422 // DEF CON COIMBATORE</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ color: 'rgba(255,255,255,0.12)', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase' }}>END OF TRANSMISSION // OPERATIVE MANIFEST v1.0</p>
          <a href="https://dcg91422.in" style={{ color: 'rgba(74,222,128,0.3)', fontSize: '9px', letterSpacing: '0.15em', textDecoration: 'none' }}>https://dcg91422.in</a>
        </div>
      </div>
    </C>
  </footer>
);

/* ─── Root ─── */
const TeamPage = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <FontInjector />
      <div className="noise-overlay" />
      <div className="scanline-fx" />
      <div style={{ background: '#050505', minHeight: '100vh', overflowX: 'hidden' }}>
        <Navbar />
        <PageHeader />
        <LeadsSection onSelect={setSelected} />
        <CrewGrid onSelect={setSelected} />
        <JoinBanner />
        <Footer />
      </div>
      {selected && <MemberModal member={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

export default TeamPage;