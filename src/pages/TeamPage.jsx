import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SubashImg from '../img/Subash.jpeg';
import AshwinImg from '../img/Ashwin.jpeg';
import AbarnaImg from '../img/Abarna.jpeg';
import KeshavImg from '../img/Keshav.jpeg';
import HarsathaaImg from '../img/Harsathaa.jpeg';
import KeerthiImg from '../img/Keerthi Raghavan.jpeg';
import SabareeshImg from '../img/Sabareesh.jpeg';
import RohitImg from '../img/Rohit.jpeg';
import PraksanaImg from '../img/Praksana.jpeg';
import RickyImg from '../img/Ricky.png';
import VigneshwaranImg from '../img/VIGNESHWARAN.jpeg';
import HareeshwarImg from '../img/HAREESHWAR.jpeg';
import SakthimuruganImg from '../img/SAKTHIMURUGAN.jpeg';
import AswinMImg from '../img/ASWIN.jpeg';

/* ─── Font & Global Styles ─── */
const FontInjector = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    // link.href = 'https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap';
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
      /* MOBILE RESPONSIVE */

@media (max-width: 1200px) {

  .lead-card img{
    height:420px;
  }

}

@media (max-width: 1024px) {

  section{
    padding-left:20px;
    padding-right:20px;
  }

}

@media (max-width: 900px) {

  .crew-grid{
    grid-template-columns: repeat(2,1fr) !important;
    
  }

}

@media (max-width: 768px) {

  h1{
    font-size:52px !important;
  }

  h2{
    font-size:32px !important;
  }

}

@media (max-width: 640px) {

  .crew-grid{
    grid-template-columns: 1fr !important;
  }

}
  .crew-card:hover h3{
  color:#4ade80;
}

.lead-card:hover h3{
  color:#4ade80;
}

/* Crew grid responsive fix */

@media (max-width: 1400px){
  .crew-grid{
    grid-template-columns: repeat(3,1fr) !important;
  }
}

@media (max-width: 1000px){
  .crew-grid{
    grid-template-columns: repeat(2,1fr) !important;
  }
}

@media (max-width: 640px){
  .crew-grid{
    grid-template-columns: 1fr !important;
  }
}

/* DOSSIER MODAL RESPONSIVE */

@media (max-width: 900px){

  .dossier-grid{
    grid-template-columns: 200px 1fr !important;
  }

}

@media (max-width: 700px){

  .dossier-grid{
    grid-template-columns: 1fr !important;
  }

  .dossier-grid img{
    height:260px !important;
  }

}

@media (max-width: 480px){

  .modal-backdrop{
    padding:12px !important;
  }

}
    `;
    
    document.head.appendChild(style);
  }, []);
  return null;
};

const C = ({ children, style = {} }) => (
  <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 clamp(16px,4vw,40px)', ...style }}>{children}</div>
);

/* ─── DATA ─── */
const LEADS = [
  {
    id: 'L001',
    name: 'Subash J',
    handle: '@subash_j',
    role: 'Chapter Lead',
    division: 'DFIR & Cyber Crime Investigation',
    clearance: 'ALPHA',
    img: SubashImg, // Replace with Subash's image
    imgAlign: '70% 25%',
    bio: 'Digital Forensics and Incident Response Expert. Specialized in Ethical Hacking, Cyber Crime Investigation, and Malware Analysis. A seasoned Security Researcher and Data Recovery Specialist with deep expertise in OSINT and AZ-500 cloud security environments.',
    skills: [
      { name: 'Incident Response', level: 96 },
      { name: 'Digital Forensics', level: 94 },
      { name: 'Cyber Investigation', level: 91 },
      { name: 'OSINT Specialist', level: 89 },
    ],
    tags: ['DFIR', 'ETHICAL HACKING', 'MALWARE ANALYSIS', 'AZ-500'],
    stats: { ctfs: '25+', findings: '18', tools: '5', years: '6+' },
    socials: { linkedin: 'https://www.linkedin.com/in/subash-j', twitter: '#', github: '#' },
    status: 'ACTIVE',
  },
  {
    id: 'L002',
    name: 'Ashwin Ragav',
    handle: '@ashwin_ragav',
    role: 'Chapter Lead',
    division: 'Penetration Testing & Strategy',
    clearance: 'ALPHA',
    img: AshwinImg, // Replace with Ashwin's image
    imgAlign: 'center',
    bio: 'Entrepreneur and CEO at Speclar, Founder of Astra Cybersec. A passionate mission-driven leader focused on creating the next unicorn in cybersecurity. Combines technical prowess in ethical hacking with strategic leadership as a CTO and public speaker.',
    skills: [
      { name: 'Penetration Testing', level: 95 },
      { name: 'Security Strategy', level: 92 },
      { name: 'Ethical Hacking', level: 90 },
      { name: 'Public Speaking', level: 88 },
    ],
    tags: ['CEO', 'ASTRA CYBERSEC', 'SPECLAR', 'ENTREPRENEUR'],
    stats: { ctfs: '20+', findings: '14', tools: '6', years: '5+' },
    socials: { linkedin: 'https://www.linkedin.com/in/ashwin-ragav/', twitter: '#', github: '#' },
    status: 'ACTIVE',
  },
];

const CREW = [
  { 
    id: 'C001', 
    name: 'Rohit S', 
    handle: '@0xrohit', 
    role: 'SecOps Specialist', 
    division: 'EDR & Cloud Security', 
    clearance: 'BETA', 
    img: RohitImg, 
    imgAlign: '50% 20%',
    tags: ['EDR', 'THREAT HUNTING', 'CLOUD SEC'], 
    stats: { ctfs: '18+', findings: '12', tools: '4', years: '3+' }, 
    status: 'ACTIVE', 
    bio: 'Security Analyst at Deloitte USI. Expert in EDR (Crowdstrike), VAPT, and Incident Response. Holds eCPPTv2, eJPT, and Certified Cyber Criminologist credentials.', 
    skills: [{ name: 'EDR Operations', level: 92 }, { name: 'Threat Hunting', level: 88 }, { name: 'Incident Response', level: 85 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/0xrohit', twitter: '#', github: '#' } 
  },
  { 
    id: 'C002', 
    name: 'Sabareesh D G', 
    handle: '@sabareesh_dg', 
    role: 'Security Analyst', 
    division: 'OT & AppSec', 
    clearance: 'BETA', 
    img: SabareeshImg, 
    imgAlign: '50% 20%',
    tags: ['OT SECURITY', 'APPSEC', 'CEH'], 
    stats: { ctfs: '15+', findings: '9', tools: '3', years: '4+' }, 
    status: 'ACTIVE', 
    bio: 'Senior Security Analyst at EY. Specialist in Industrial Control Systems (OT) and Application Security. CEH certified security researcher.', 
    skills: [{ name: 'OT Security', level: 90 }, { name: 'AppSec', level: 87 }, { name: 'Vulnerability Research', level: 82 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/sabareesh-d-g-92372516b', twitter: '#', github: '#' } 
  },
  { 
    id: 'C003', 
    name: 'Keshav', 
    handle: '@keshav_k', 
    role: 'Blue Team Lead', 
    division: 'Defense & Compliance', 
    clearance: 'BETA', 
    img: KeshavImg, 
    imgAlign: '50% 20%',
    tags: ['SOC', 'THREAT INTELL', 'SC-200'], 
    stats: { ctfs: '12+', findings: '7', tools: '5', years: '3+' }, 
    status: 'ACTIVE', 
    bio: 'Global Cyber Risk Services at SSC. Expert in SOC operations, Threat Intelligence (CTIA), and Security Architecture. CompTIA Security+ and SC-200 certified.', 
    skills: [{ name: 'SOC Ops', level: 93 }, { name: 'Threat Intel', level: 89 }, { name: 'Architecture', level: 84 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/keshav-k-4218711b1', twitter: '#', github: '#' } 
  },
  { 
    id: 'C004', 
    name: 'Abarna S', 
    handle: '@abarna_s', 
    role: 'DFIR Researcher', 
    division: 'Digital Forensics', 
    clearance: 'BETA', 
    img: AbarnaImg, 
    imgAlign: '50% 20%',
    tags: ['DFIR', 'OSINT', 'MALWARE ANALYSIS'], 
    stats: { ctfs: '10+', findings: '11', tools: '2', years: '2+' }, 
    status: 'ACTIVE', 
    bio: 'Cyber Security Researcher and DFIR Consultant. Specialist in Malware Analysis, OSINT, and UI/UX design for security tools.', 
    skills: [{ name: 'Digital Forensics', level: 88 }, { name: 'OSINT', level: 91 }, { name: 'Malware Analysis', level: 82 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/abarna-s', twitter: '#', github: '#' } 
  },
  { 
    id: 'C005', 
    name: 'Keerthi Raghavan K', 
    handle: '@keerthi_raghavan', 
    role: 'Security Researcher', 
    division: 'Binary Exploitation', 
    clearance: 'BETA', 
    img: KeerthiImg, 
    imgAlign: '50% 20%',
    tags: ['PWN', 'BINARY EXPLOITATION', 'CTF'], 
    stats: { ctfs: '30+', findings: '15', tools: '3', years: '3+' }, 
    status: 'ACTIVE', 
    bio: 'Dedicated CTF player and security researcher specializing in low-level binary exploitation and memory corruption vulnerabilities.', 
    skills: [{ name: 'Binary Exploitation', level: 94 }, { name: 'Reverse Engineering', level: 89 }, { name: 'C/C++', level: 85 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/keerthi-raghavan', twitter: '#', github: '#' } 
  },
  { 
    id: 'C006', 
    name: 'Harsathaa RB', 
    handle: '@harsathaa_rb', 
    role: 'Blue Team Operative', 
    division: 'Defensive Security', 
    clearance: 'GAMMA', 
    img: HarsathaaImg, 
    imgAlign: '50% 20%',
    tags: ['BLUE TEAM', 'ETHICAL HACKING', 'CCEP'], 
    stats: { ctfs: '20+', findings: '4', tools: '1', years: '1+' }, 
    status: 'TRAINING', 
    bio: 'Cyber Security student and CCEP certified. Ranked in the Top 10% on TryHackMe. Focused on Digital Forensics and Ethical Hacking.', 
    skills: [{ name: 'Defensive Sec', level: 82 }, { name: 'Ethical Hacking', level: 79 }, { name: 'Forensics', level: 75 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/harsathaarb/', twitter: '#', github: '#' } 
  },
  { 
    id: 'C007', 
    name: 'Praksana M', 
    handle: '@praksana_m', 
    role: 'DFIR Intern', 
    division: 'Digital Forensics', 
    clearance: 'GAMMA', 
    img: PraksanaImg, 
    imgAlign: '50% 20%',
    tags: ['DFIR', 'INCIDENT RESPONSE', 'BLUE TEAM'], 
    stats: { ctfs: '8+', findings: '2', tools: '0', years: '1+' }, 
    status: 'TRAINING', 
    bio: 'Cybersecurity student currently interning in Digital Forensics and Incident Response (DFIR). Building foundational skills in defensive security.', 
    skills: [{ name: 'DFIR Basics', level: 78 }, { name: 'Incident Response', level: 74 }, { name: 'Blue Teaming', level: 70 }], 
    socials: { linkedin: 'https://www.linkedin.com/in/prakshanaa-m-75571b286', twitter: '#', github: '#' } 
  }
];

const VOLUNTEERS = [
  {
    id: 'V001',
    name: 'Ricky',
    handle: '@ricky_dev',
    role: 'Multidisciplinary Engineer',
    division: 'Web & IoT Infrastructure',
    clearance: 'GAMMA', // Modal expects a clearance level
    status: 'ACTIVE',   // Modal expects a status
    img: RickyImg,
    imgAlign: '50% 15%',
    bio: 'Specialist in building secure, scalable solutions at the intersection of AI-powered hardware and robust web platforms. Expert in PHP, MySQL, and Network Intrusion Detection systems. Multidisciplinary engineer and entrepreneur turning passion into impact.',
    // Modal needs these to render the bars
    skills: [
      { name: 'Hardware Integration', level: 92 },
      { name: 'Full-Stack Dev', level: 88 },
      { name: 'IoT Architecture', level: 90 },
      { name: 'Network Security', level: 82 }
    ],
    // Modal needs these to render the boxes
    stats: { ctfs: '5+', findings: '2', tools: '8', years: '2+' },
    tags: ['FULL-STACK', 'IoT', 'AI-ASSISTED', 'ENTREPRENEUR'],
    socials: { linkedin: 'https://www.linkedin.com/in/ricky-f-btech/', github: 'https://ricky-neon.vercel.app/' }
  },
  {
    id: 'V002',
    name: 'Vigneshwaran P',
    handle: '@codewithvignesh',
    role: 'Full Stack Developer',
    division: 'Web Ops & Security',
    clearance: 'GAMMA',
    status: 'ACTIVE',
    img: VigneshwaranImg,
    imgAlign: '50% 10%', // Nudged down slightly for dossier
    bio: 'Passionate Full-Stack Developer and Cybersecurity Enthusiast. Expert in building secure backends using Laravel and CodeIgniter. Specialized in database optimization and ethical testing including SQL Injection and XSS mitigation.',
    skills: [
      { name: 'Backend (Laravel/PHP)', level: 94 },
      { name: 'Database Design', level: 89 },
      { name: 'Cybersecurity Testing', level: 82 },
      { name: 'System Automation', level: 78 }
    ],
    stats: { ctfs: '3+', findings: '4', tools: '12', years: '2+' },
    tags: ['LARAVEL', 'PHP', 'VAPT', 'LINUX'],
    socials: { linkedin: 'https://www.linkedin.com/in/codewithvignesh', github: '#' }
  },
  {
  id: 'V003',
  name: 'Hareeshwar N K',
  handle: '@hareeshwar_nk',
  role: 'Secure Backend Developer',
  division: 'Web Application Security',
  clearance: 'GAMMA',
  status: 'ACTIVE',
  img: HareeshwarImg,
  imgAlign: '50% 20%',
  bio: 'Diploma Computer Engineering student passionate about Cybersecurity and Game Development. Experienced with multiple programming languages including C, Java, PHP, JavaScript, Python, and MySQL. Holds certifications from Google, HackerRank, GUVI, and NPTEL. Actively exploring ethical hacking and modern security practices.',
  skills: [
    { name: 'Backend Development', level: 88 },
    { name: 'Web Security', level: 82 },
    { name: 'Penetration Testing', level: 78 },
    { name: 'Database Systems', level: 80 }
  ],
  stats: { ctfs: '4+', findings: '2', tools: '6', years: '1+' },
  tags: ['PHP', 'MYSQL', 'WEB SECURITY', 'VAPT'],
  socials: { linkedin: 'https://www.linkedin.com/in/hareeshwar-n-k', github: '#' }
},
{
  id: 'V004',
  name: 'Sakthimurugan S',
  handle: '@sakthi_dev',
  role: 'Full Stack Developer',
  division: 'AI & Cybersecurity',
  clearance: 'GAMMA',
  status: 'ACTIVE',
  img: SakthimuruganImg,
  imgAlign: '50% 15%',
  bio: 'Cybersecurity enthusiast and developer focused on building secure applications using Python, machine learning, and modern web technologies. Passionate about solving security challenges and developing tools that strengthen systems against evolving threats.',
  skills: [
    { name: 'Full Stack Development', level: 90 },
    { name: 'Machine Learning', level: 84 },
    { name: 'Cybersecurity Research', level: 82 },
    { name: 'Security Tools', level: 78 }
  ],
  stats: { ctfs: '6+', findings: '3', tools: '10', years: '2+' },
  tags: ['PYTHON', 'ML', 'CYBERSEC', 'FULLSTACK'],
  socials: { linkedin: 'https://www.linkedin.com/in/sakthimurugan-s/', github: '#' }
},
{
  id: 'V005',
  name: 'Aswin M',
  handle: '@aswin_dev',
  role: 'Website & AI Developer',
  division: 'AI & Web Security',
  clearance: 'GAMMA',
  status: 'ACTIVE',
  img: AswinMImg,
  imgAlign: '50% 20%',
  bio: 'MCA student passionate about cybersecurity, network security, and web development. Actively learning ethical hacking and building AI-powered web applications while working towards strengthening digital security systems.',
  skills: [
    { name: 'Web Development', level: 85 },
    { name: 'AI Development', level: 80 },
    { name: 'Cybersecurity', level: 76 },
    { name: 'Network Security', level: 74 }
  ],
  stats: { ctfs: '3+', findings: '1', tools: '6', years: '1+' },
  tags: ['AI', 'WEB DEV', 'CYBERSEC', 'NETWORKING'],
  socials: { linkedin: 'https://www.linkedin.com/in/aswinmuralik', github: '#' }
},
];

const clearanceColor = c => ({ ALPHA: '#4ade80', BETA: '#60a5fa', GAMMA: '#facc15' }[c] || '#fff');
const statusColor = s => ({ ACTIVE: '#4ade80', TRAINING: '#facc15', INACTIVE: '#f87171' }[s] || '#fff');

/* ─── Skill Bar (inline) ─── */
const MiniSkillBar = ({ name, level, animate }) => (
  <div style={{ marginBottom: 'clamp(8px,2vw,12px)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
      <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '9px', letterSpacing: '0.15em' }}>{name}</span>
      <span style={{ color: 'rgba(74,222,128,0.6)', fontSize: '9px', fontFamily: "'Share Tech Mono', monospace" }}>{level}%</span>
    </div>
    <div style={{ height: '1px', background: 'rgba(255,255,255,0.12)' }}>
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

  // Logic to push the image down even further specifically for the Dossier view
  const getDossierAlign = (align) => {
    if (member.name.includes("Praksana")) return '50% 0%'; // Force extreme top-alignment to push face down
    if (!align || align === 'center') return '50% 10%'; // Standard dossier nudge down
    return align; 
  };

  return (
    <AnimatePresence>
      <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
          onClick={e => e.stopPropagation()}
          style={{ background: '#0a0a0a', border: '1px solid rgba(74,222,128,0.2)', maxWidth: 'min(860px, 95vw)', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>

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

          <div
  className="dossier-grid"
  style={{
    display: 'grid',
    gridTemplateColumns: '240px 1fr',
    gap: '0'
  }}
>
            {/* Left Column: Photo + Stats */}
            <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ position: 'relative', height: 'clamp(220px,40vw,320px)', overflow: 'hidden', background: '#000' }}>
                <img 
                loading="lazy"
                  src={member.img} 
                  alt={member.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    // Shifting the image down for the dossier specifically
                    objectPosition: getDossierAlign(member.imgAlign),
                    filter: 'grayscale(100%) brightness(0.8)', 
                    display: 'block' 
                  }} 
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.9), transparent 60%)' }} />
                <div style={{ position: 'absolute', top: '10px', left: '10px', width: '14px', height: '14px', borderTop: '1px solid rgba(74,222,128,0.5)', borderLeft: '1px solid rgba(74,222,128,0.5)' }} />
                <div style={{ position: 'absolute', top: '10px', right: '10px', width: '14px', height: '14px', borderTop: '1px solid rgba(74,222,128,0.5)', borderRight: '1px solid rgba(74,222,128,0.5)' }} />
              </div>
              <div style={{ padding: '20px' }}>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// FIELD STATS</p>
                {[['CTFs', member.stats.ctfs], ['FINDINGS', member.stats.findings], ['TOOLS', member.stats.tools], ['YEARS', member.stats.years]].map(([k, v]) => (
                  <div key={k} className="stat-box" style={{ marginBottom: '4px' }}>
                    <div style={{ color: '#4ade80', fontSize: '18px', fontFamily: "'Share Tech Mono', monospace", fontWeight: 400 }}>{v}</div>
                    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.35em', marginTop: '2px' }}>{k}</div>
                  </div>
                ))}
                <div style={{ marginTop: '14px' }}>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '8px' }}>CONNECT</p>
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
            <div style={{ padding: 'clamp(16px,3vw,32px)' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace", lineHeight: 1 }}>{member.name}</h2>
                <p style={{ color: 'rgba(74,222,128,0.6)', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', marginTop: '6px' }}>{member.role} // {member.division}</p>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '10px', letterSpacing: '0.15em', marginTop: '3px' }}>{member.handle}</p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '20px', marginBottom: '22px' }}>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// BIO</p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', lineHeight: 1.85, fontWeight: 300 }}>{member.bio}</p>
              </div>

              <div style={{ marginBottom: '22px' }}>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '14px' }}>// CAPABILITY PROFILE</p>
                {member.skills.map(skill => <MiniSkillBar key={skill.name} {...skill} animate={skillsVisible} />)}
              </div>

              <div>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '10px' }}>// SPECIALIZATIONS</p>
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
          {[['TOTAL OPERATIVES', '7'], ['CHAPTER LEADS', '2'], ['CTF VICTORIES', '10+'], ['VULNERABILITIES FOUND', '70+'], ['TOOLS RELEASED', '22+']].map(([label, val]) => (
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

/* ─── Chapter Leads (Featured - Updated to 2 Column Layout) ─── */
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
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '12px', maxWidth: '340px', textAlign: 'right', lineHeight: 1.75, fontWeight: 300 }}>
            Founding architects of the 91422 protocol. Commanding lead nodes for forensic integrity and offensive innovation.
          </p>
        </div>
      </C>
    </div>

    {/* Layout adjusted to 2 columns for a balanced look */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))' }}>
      {LEADS.map((lead, i) => (
        <motion.div key={lead.id} className="lead-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
          onClick={() => onSelect(lead)}
          style={{ 
            borderRight: i === 0 ? '1px solid rgba(255,255,255,0.05)' : 'none', 
            cursor: 'pointer', 
            position: 'relative' 
          }}>

          {/* Image */}
          <div style={{ height: '520px', overflow: 'hidden', position: 'relative' }}>
            <img 
              src={lead.img} 
              alt={lead.name} 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                // Fix: Subash's image will move down because of the lead.imgAlign property
                objectPosition: lead.imgAlign || 'center',
                filter: 'grayscale(100%) brightness(0.8)', 
                transition: 'transform 0.7s ease, filter 0.5s ease', 
                display: 'block' 
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.filter = 'grayscale(0%) brightness(0.9)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'grayscale(100%) brightness(0.8)'; }} 
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,1) 0%, rgba(5,5,5,0.2) 40%, transparent 100%)' }} />
            
            <div style={{ position: 'absolute', top: '16px', left: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderLeft: '1px solid rgba(74,222,128,0.5)' }} />
            <div style={{ position: 'absolute', top: '16px', right: '16px', width: '16px', height: '16px', borderTop: '1px solid rgba(74,222,128,0.5)', borderRight: '1px solid rgba(74,222,128,0.5)' }} />
          </div>

          {/* Info */}
          <div style={{ padding: '32px 40px 40px', background: '#050505', borderTop: '1px solid rgba(74,222,128,0.06)' }}>
            <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em', fontFamily: "'Share Tech Mono', monospace", marginBottom: '4px' }}>{lead.name}</h3>
            <p style={{ color: 'rgba(74,222,128,0.65)', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '2px' }}>{lead.role}</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '10px', letterSpacing: '0.2em', marginBottom: '20px' }}>{lead.division}</p>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px', lineHeight: 1.8, fontWeight: 300, marginBottom: '24px' }}>{lead.bio.substring(0, 160)}...</p>

            <div style={{ marginBottom: '24px' }}>
              {lead.skills.slice(0, 2).map(s => <MiniSkillBar key={s.name} {...s} animate={true} />)}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
              {lead.tags.map(tag => (
                <span key={tag} style={{ fontSize: '8px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.2)', padding: '3px 8px', color: 'rgba(74,222,128,0.6)', background: 'rgba(74,222,128,0.05)' }}>{tag}</span>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '6px', marginBottom: '28px' }}>
              {[['CTFs', lead.stats.ctfs], ['FINDS', lead.stats.findings], ['TOOLS', lead.stats.tools], ['YRS', lead.stats.years]].map(([k, v]) => (
                <div key={k} className="stat-box" style={{ padding: '10px 4px' }}>
                  <div style={{ color: '#4ade80', fontSize: '16px', fontFamily: "'Share Tech Mono', monospace" }}>{v}</div>
                  <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '7px', letterSpacing: '0.3em', marginTop: '2px' }}>{k}</div>
                </div>
              ))}
            </div>

            <button style={{ width: '100%', background: 'rgba(74,222,128,0.06)', border: '1px solid rgba(74,222,128,0.2)', color: 'rgba(74,222,128,0.7)', padding: '14px', fontSize: '10px', letterSpacing: '0.35em', fontWeight: 600, textTransform: 'uppercase', cursor: 'pointer', fontFamily: "'IBM Plex Mono', monospace", transition: 'all 0.2s' }}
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

/* ─── Crew Grid (Updated for 7 Members & New Domains) ─── */
const CrewGrid = ({ onSelect }) => {
  const [filter, setFilter] = useState('ALL');

  // Specific domains based on your new crew data
  const filterOptions = [
    'ALL', 
    'BLUE TEAM', 
    'DFIR', 
    'BINARY EXPLOITATION', 
    'SECOPS', 
    'TRAINING'
  ];

  // Logic to filter by Tag or Clearance (TRAINING maps to GAMMA)
  const filtered = filter === 'ALL' 
    ? CREW 
    : CREW.filter(c => 
        c.tags.some(tag => tag.includes(filter)) || 
        (filter === 'TRAINING' && c.clearance === 'GAMMA')
      );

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
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '600px' }}>
              {filterOptions.map(f => (
                <button 
                  key={f} 
                  className={`filter-btn ${filter === f ? 'active' : ''}`} 
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </C>
      </div>

      <C>
        {/* Changed gridTemplateColumns to repeat(4, 1fr) for 7 members */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '24px',
background: 'transparent',
          margin: '1px 0',
          borderLeft: '1px solid rgba(255,255,255,0.04)',
          borderRight: '1px solid rgba(255,255,255,0.04)' 
        }}>
          {filtered.map((member, i) => (
            <motion.div 
              key={member.id} 
              className="crew-card" 
              layout 
              initial={{ opacity: 0, scale: 0.97 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: i * 0.05 }}
              onClick={() => onSelect(member)}
              style={{
  background: '#050505',
  border: '1px solid transparent',
  padding: '0',
  display: 'flex',
  flexDirection: 'column',
  height: '100%'
}}
            >

              {/* Photo */}
              <div style={{ height: '260px', overflow: 'hidden', position: 'relative', background: '#000' }}>
                <img 
                loading="lazy"
                  src={member.img} 
                  alt={member.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover', 
                    // This is the magic line that shifts the faces down
                    objectPosition: member.imgAlign || 'center',
                    filter: 'grayscale(100%) brightness(0.9)', 
                    transition: 'transform 0.5s ease, filter 0.4s ease', 
                    display: 'block' 
                  }}
                  onMouseEnter={e => { 
                    e.currentTarget.style.transform = 'scale(1.06)'; 
                    e.currentTarget.style.filter = 'grayscale(20%) brightness(1.1)'; 
                  }}
                  onMouseLeave={e => { 
                    e.currentTarget.style.transform = 'scale(1)'; 
                    e.currentTarget.style.filter = 'grayscale(100%)'; 
                  }} 
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.95), transparent 55%)' }} />
                
                {/* ID Tag */}
                <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                  <span style={{ fontSize: '7px', letterSpacing: '0.2em', border: `1px solid ${clearanceColor(member.clearance)}44`, padding: '2px 6px', color: clearanceColor(member.clearance), background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
                    {member.clearance}
                  </span>
                </div>
                
                <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                  <span style={{ 
                    width: '6px', 
                    height: '6px', 
                    borderRadius: '50%', 
                    background: statusColor(member.status), 
                    display: 'block', 
                    animation: 'blink 2s infinite', 
                    boxShadow: `0 0 8px ${statusColor(member.status)}` 
                  }} />
                </div>
              </div>

              {/* Info */}
              <div style={{
  padding: '20px 22px 24px',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  justifyContent: 'flex-start'
}}>
                <p style={{ color: 'rgba(74,222,128,0.35)', fontSize: '8px', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '6px' }}>{member.id}</p>
                <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 600, letterSpacing: '-0.01em', fontFamily: "'IBM Plex Mono', monospace", marginBottom: '2px' }}>{member.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px' }}>{member.role}</p>

                {/* Primary skill bar */}
                <MiniSkillBar name={member.skills[0].name} level={member.skills[0].level} animate={true} />

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '14px 0' }}>
                  {member.tags.slice(0, 2).map(tag => (
                    <span key={tag} style={{ fontSize: '7px', letterSpacing: '0.15em', border: '1px solid rgba(74,222,128,0.18)', padding: '2px 6px', color: 'rgba(74,222,128,0.5)', background: 'rgba(74,222,128,0.02)' }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Quick stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4px' }}>
                  {[['CTFs', member.stats.ctfs], ['FINDS', member.stats.findings], ['YRS', member.stats.years]].map(([k, v]) => (
                    <div key={k} style={{ textAlign: 'center', padding: '8px 4px', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
                      <div style={{ color: '#4ade80', fontSize: '13px', fontFamily: "'Share Tech Mono', monospace" }}>{v}</div>
                      <div style={{ color: 'rgba(255,255,255,0.18)', fontSize: '7px', letterSpacing: '0.3em', marginTop: '2px' }}>{k}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 'auto', textAlign: 'center', color: 'rgba(74,222,128,0.45)', fontSize: '8px', letterSpacing: '0.4em', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                  VIEW DOSSIER ›
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </C>
    </section>
  );
};

/* ─── Web Volunteers Section ─── */
/* ─── Web Volunteers Section ─── */
const VolunteersSection = ({ onSelect }) => (
  <section style={{ background: 'rgba(5,5,5,0.4)', padding: '100px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
    {/* Subtle background text for texture */}
    <div style={{ position: 'absolute', top: '20px', right: '40px', color: 'rgba(255,255,255,0.02)', fontSize: '80px', fontWeight: 900, pointerEvents: 'none', fontFamily: "'Share Tech Mono', monospace" }}>SUPPORT_NODES</div>
    
    <C>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
        <div>
          <p style={{ color: 'rgba(74,222,128,0.4)', fontSize: '9px', letterSpacing: '0.6em', textTransform: 'uppercase', marginBottom: '12px' }}>// AUXILIARY OPERATIONS</p>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 42px)', fontWeight: 700, color: '#fff', fontFamily: "'Share Tech Mono', monospace", textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
            WEB <span style={{ color: 'rgba(255,255,255,0.4)' }}>VOLUNTEERS</span>
          </h2>
        </div>
        <div style={{ height: '1px', flexGrow: 1,justifyContent: 'flex-start', background: 'linear-gradient(90deg, transparent, rgba(74,222,128,0.1), transparent)', margin: '0 40px' }} />
        <div style={{ color: 'rgba(255,255,255,0.15)', fontSize: '10px', letterSpacing: '0.2em', fontFamily: "'Share Tech Mono', monospace" }}>[ {VOLUNTEERS.length}_ACTIVE_NODES ]</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
        {VOLUNTEERS.map((vol, i) => (
          <motion.div 
            key={vol.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            onClick={() => onSelect(vol)}
            style={{ 
              background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)', 
              border: '1px solid rgba(255,255,255,0.06)', 
              padding: '32px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
          >
            {/* Corner Accent */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '30px', height: '30px', background: 'linear-gradient(225deg, rgba(74,222,128,0.1) 50%, transparent 50%)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '110px', height: '110px', borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(74,222,128,0.15)', marginBottom: '20px', padding: '4px' }}>
                <img 
                  src={vol.img} 
                  alt={vol.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    borderRadius: '50%', 
                    objectFit: 'cover', 
                    objectPosition: vol.imgAlign || 'center',
                    filter: 'grayscale(100%) brightness(0.9)',
                    transition: 'all 0.4s ease'
                  }} 
                  onMouseEnter={e => e.currentTarget.style.filter = 'grayscale(0%) brightness(1.1)'}
                  onMouseLeave={e => e.currentTarget.style.filter = 'grayscale(100%) brightness(0.9)'}
                />
              </div>
              
              <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: 600, letterSpacing: '-0.01em', marginBottom: '4px', fontFamily: "'Share Tech Mono', monospace" }}>{vol.name}</h3>
              <p style={{ color: '#4ade80', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px', fontWeight: 500 }}>{vol.role}</p>
              
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', lineHeight: 1.6, marginBottom: '20px', fontWeight: 300 }}>
                {vol.bio.substring(0, 100)}...
              </p>

              <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                {Object.keys(vol.socials).map(platform => (
                  <span key={platform} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid transparent' }} 
                    onMouseEnter={e => { e.currentTarget.style.color = '#4ade80'; e.currentTarget.style.borderBottomColor = '#4ade80'; }}>
                    {platform}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </C>
  </section>
);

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
          <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.2em' }}>DCG91422 // DEF CON COIMBATORE</span>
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
      {/* <div className="noise-overlay" /> */}
      <div className="scanline-fx" />
      <div style={{ background: '#050505', minHeight: '100vh', overflowX: 'hidden' }}>
        <Navbar />
        <PageHeader />
        <LeadsSection onSelect={setSelected} />
        <CrewGrid onSelect={setSelected} />
        <VolunteersSection onSelect={setSelected} />
        <JoinBanner />
        <Footer />
      </div>
      {selected && <MemberModal member={selected} onClose={() => setSelected(null)} />}
    </>
  );
};

export default TeamPage;