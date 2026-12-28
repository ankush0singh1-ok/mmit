import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import '../App.css';
import IndianClock from './indianclock';
import { Typewriter } from 'react-simple-typewriter';

const menu = [
  { label: 'Home', to: '/' },
  { label: 'About', items: [['Vision & Mission', '/about']] },
  { label: 'AICTE', items: [
    ['Mandatory Disclosure', '/aicte/mandatory-disclosure'],
    ['AICTE Feedback', 'https://aicte.gov.in/'],
    ['AICTE Collaboration', '/aicte/collaboration'],
    ['EOA Letter', '/aicte/eoa-letter'],
    ['Accreditation', '/aicte/accreditation'],
  ] },
  { label: 'Academics', items: [
    ['Programme', '/academics/programme'],
    ['Syllabus', '/academics/syllabus'],
    ['Admission', '/academics/admission'],
    ['Fee Structure', '/academics/fee'],
  ] },
  { label: 'Departments', items: [
    ['Electronics', '/departments/electronics'],
    ['Computer Science', '/departments/computer-science'],
    ['Information Technology', '/departments/information-technology'],
  ] },
  { label: 'Login', items: [['Faculty', '/login-faculty'], ['Admin', '/login-mmit-admin']] },
  { label: 'Placement', items: [['Placed Students', '/placement/placed-students'], ['Mass Placed', '/placement/mass-placed']] },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact-us' },
];

const css = `
.lg-wrap { position: sticky; top: 8px; z-index: 1000; margin: 0 10px; }
.lg-bar { position: relative; border-radius: 999px; overflow: hidden; border: 1px solid rgba(255,255,255,.7); box-shadow: 0 10px 30px rgba(0,0,0,.18); }
.lg-glass { position: absolute; inset: 0; background: rgba(255,255,255,.3); -webkit-backdrop-filter: blur(12px) saturate(1.6); backdrop-filter: blur(12px) saturate(1.6); box-shadow: inset 2px 2px 3px #fff, inset -8px -8px 18px rgba(255,255,255,.45); }
.liquid-warp .lg-glass { backdrop-filter: url(#liquid-flow) blur(3px) saturate(1.6); }
.lg-glass::after { content: ""; position: absolute; inset: -60% -20%; background: radial-gradient(circle at 30% 50%, rgba(255,255,255,.75), transparent 22%), radial-gradient(circle at 70% 45%, rgba(255,255,255,.5), transparent 18%); animation: lg-live 7s ease-in-out infinite alternate; }
@keyframes lg-live { from { transform: translateX(-18%); } to { transform: translateX(18%); } }
.lg-row { position: relative; display: flex; gap: 4px; width: max-content; max-width: 100%; margin: 0 auto; padding: 8px; overflow-x: auto; white-space: nowrap; scrollbar-width: none; }
.lg-link { flex: 0 0 auto; border: 1px solid transparent; border-radius: 999px; background: none; padding: 9px 14px; font-size: 16px; font-weight: 500; line-height: 1.2; color: #111; text-decoration: none; text-shadow: 0 0 6px #fff; }
.lg-link:hover, .lg-link.active, .lg-link.open { color: #000; background: rgba(255,255,255,.6); border-color: #fff; box-shadow: inset 1px 1px 2px #fff, 0 3px 10px rgba(0,0,0,.15); }
.lg-panel { position: absolute; top: calc(100% + 8px); left: 50%; transform: translateX(-50%); width: min(320px, 100%); padding: 8px; border-radius: 22px; background: rgba(255,255,255,.88); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid #fff; box-shadow: 0 14px 34px rgba(0,0,0,.2); }
.lg-panel a { display: block; padding: 11px 14px; border-radius: 14px; color: #111; text-decoration: none; }
.lg-panel a:hover { background: rgba(0,0,0,.07); }
@media (max-width: 992px) { .lg-link { font-size: 14px; padding: 8px 11px; } }
@media (prefers-reduced-motion: reduce) { .lg-glass::after { animation: none; } }
`;

const CommonMenu = () => {
  const [open, setOpen] = useState(null);
  const svgRef = useRef(null);
  const wrapRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(null), [pathname]);

  useEffect(() => {
    const close = (e) => {
      if (!wrapRef.current.contains(e.target)) setOpen(null);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  useEffect(() => {
    // Only Chromium draws the warp; other browsers keep frosted glass
    if (window.chrome) document.documentElement.classList.add('liquid-warp');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) svgRef.current.pauseAnimations();
  }, []);

  const current = menu.find((m) => m.label === open);

  return (
    <>
      <style>{css}</style>
      <svg ref={svgRef} width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="liquid-flow" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="4">
            <animate attributeName="baseFrequency" dur="8s" values="0.008;0.02;0.008" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="60" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="flux-header-top">
        <div className="flux-top-bar">
          <div className="container-fluid px-4">
            <div className="d-flex justify-content-between align-items-center py-2 text-dark" style={{ fontSize: '12px' }}>
              <div className="d-flex gap-3">
                <span>📍 Hariharpur, Gorakhpur</span>
                <a href="mailto:mmithgorakhpur@gmail.com" className="text-dark text-decoration-none flux-glow-link">
                  mmithgorakhpur@gmail.com
                </a>
              </div>
              <div><IndianClock /></div>
            </div>
          </div>
        </div>

        <div className="brand-area pt-3 pb-1 px-4 d-flex justify-content-between align-items-center">
          <Link className="d-flex align-items-center gap-3 text-decoration-none" to="/">
            <div className="flux-logo rounded-circle d-flex align-items-center justify-content-center">
              <img src="./images/logo-removebg-preview-120x117.png" alt="MMIT Logo" className="logo" />
            </div>

            <span className="brand-text text-dark fw-bold ms-2" style={{ fontSize: '22px', lineHeight: '1.2' }}>
              <Typewriter words={['MAHAMAYA POLYTECHNIC']} loop={1} cursor="" typeSpeed={70} deleteSpeed={50} delaySpeed={1000} />
              <br />
              <span className="text-warning" style={{ fontSize: '16px' }}>
                <Typewriter words={['OF I.T. HARIHARPUR GORAKHPUR']} loop={1} cursor="" typeSpeed={70} deleteSpeed={50} delaySpeed={1000} />
              </span>
            </span>
          </Link>

          <div className="d-none d-lg-flex align-items-center gap-4 bg-white px-4 py-2 rounded-pill shadow-sm">
            <img src="./images/digital-india.png" alt="Digital India" style={{ height: '45px', objectFit: 'contain' }} />
            <div style={{ width: '2px', height: '30px', backgroundColor: '#e0e0e0' }}></div>
            <img src="./images/swach-bharat.png" alt="Swachh Bharat" style={{ height: '45px', objectFit: 'contain' }} />
          </div>
        </div>
      </div>

      <nav className="lg-wrap" ref={wrapRef}>
        <div className="lg-bar">
          <div className="lg-glass"></div>
          <div className="lg-row">
            {menu.map(({ label, to, items }) =>
              items ? (
                <button
                  key={label}
                  type="button"
                  className={`lg-link ${open === label ? 'open' : ''}`}
                  aria-expanded={open === label}
                  onClick={() => setOpen(open === label ? null : label)}
                >
                  {label} ▾
                </button>
              ) : (
                <NavLink key={label} to={to} className="lg-link" onClick={() => setOpen(null)}>
                  {label}
                </NavLink>
              )
            )}
          </div>
        </div>

        {current && (
          <div className="lg-panel" onClick={() => setOpen(null)}>
            {current.items.map(([text, to]) =>
              to.startsWith('http') ? (
                <a key={to} href={to}>{text}</a>
              ) : (
                <Link key={to} to={to}>{text}</Link>
              )
            )}
          </div>
        )}
      </nav>
    </>
  );
};

export default CommonMenu;
