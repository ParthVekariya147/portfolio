import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const profileImage = `${process.env.PUBLIC_URL}/IMG_20251127_120501.jpg.jpeg`;

/* ═══════════════════════════════════════════════════════════════
   PARTH VEKARIYA — CYBERPUNK PORTFOLIO
   MERN Stack Developer | Backend Architecture & Security Specialist
═══════════════════════════════════════════════════════════════ */

// ── Inline global styles ──────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Inter:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --cyan:   #1d4ed8;
      --magenta:#0f766e;
      --green:  #15803d;
      --yellow: #b45309;
      --bg0:    #f8fafc;
      --bg1:    #f1f5f9;
      --bg2:    #e2e8f0;
      --bg3:    #cbd5e1;
      --border: rgba(15,23,42,0.12);
      --text:   #0f172a;
      --muted:  #475569;
      --surface: rgba(255,255,255,0.88);
      --surface-nav: rgba(248,250,252,0.92);
      --shadow-card: 0 12px 32px rgba(15,23,42,0.07);
      --bg-pattern: rgba(29,78,216,0.06);
      --input-bg: rgba(255,255,255,0.6);
    }

    body[data-theme="dark"] {
      --cyan:   #60a5fa;
      --magenta:#2dd4bf;
      --green:  #4ade80;
      --yellow: #fbbf24;
      --bg0:    #020617;
      --bg1:    #0b1221;
      --bg2:    #101a2d;
      --bg3:    #1c2841;
      --border: rgba(148,163,184,0.28);
      --text:   #e2e8f0;
      --muted:  #94a3b8;
      --surface: rgba(15,23,42,0.72);
      --surface-nav: rgba(2,6,23,0.84);
      --shadow-card: 0 16px 40px rgba(2,6,23,0.5);
      --bg-pattern: rgba(96,165,250,0.09);
      --input-bg: rgba(2,6,23,0.6);
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg0);
      color: var(--text);
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
      cursor: none;
      transition: background 0.3s ease, color 0.3s ease;
    }

    /* Custom cursor */
    .cursor {
      position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999;
      width: 12px; height: 12px; background: var(--cyan); border-radius: 50%;
      transform: translate(-50%,-50%);
      box-shadow: 0 0 8px rgba(0,102,204,0.6), 0 0 12px rgba(0,102,204,0.3);
      transition: transform 0.1s, width 0.2s, height 0.2s;
    }
    .cursor-ring {
      position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9998;
      width: 36px; height: 36px; border: 1px solid rgba(0,102,204,0.4);
      border-radius: 50%; transform: translate(-50%,-50%);
      transition: transform 0.15s ease-out, width 0.2s, height 0.2s;
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg0); }
    ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

    /* Neon text */
    .neon-cyan  { color: var(--cyan);    text-shadow: 0 0 4px rgba(0,102,204,0.3); }
    .neon-mag   { color: var(--magenta); text-shadow: 0 0 4px rgba(196,30,140,0.3); }
    .neon-green { color: var(--green);   text-shadow: 0 0 4px rgba(0,168,84,0.3); }

    /* Section title */
    .sec-label {
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px; letter-spacing: 4px; color: var(--cyan);
      text-transform: uppercase; margin-bottom: 8px; opacity: 0.8;
    }
    .sec-title {
      font-family: 'Orbitron', monospace;
      font-size: clamp(28px, 4vw, 44px); font-weight: 900;
      color: var(--text); line-height: 1.1; margin-bottom: 48px;
    }
    .sec-title span { color: var(--cyan); }

    /* Glass card */
    .glass {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      backdrop-filter: blur(8px);
      box-shadow: var(--shadow-card);
      transition: background 0.3s ease, border-color 0.3s ease;
    }

    /* Nav */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 48px;
      background: var(--surface-nav);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(16px);
      transition: background 0.3s ease, border-color 0.3s ease;
    }
    .nav-logo {
      font-family: 'Orbitron', monospace; font-weight: 900; font-size: 18px;
      color: var(--cyan); letter-spacing: 2px;
      text-shadow: 0 0 6px rgba(0,102,204,0.2);
    }
    .nav-links { display: flex; gap: 32px; list-style: none; }
    .nav-links a {
      font-family: 'Share Tech Mono', monospace; font-size: 12px;
      letter-spacing: 2px; color: var(--muted); text-decoration: none;
      text-transform: uppercase; transition: color 0.2s;
      position: relative;
    }
    .nav-links a::after {
      content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px;
      background: var(--cyan); transition: width 0.3s;
    }
    .nav-links a:hover { color: var(--cyan); }
    .nav-links a:hover::after { width: 100%; }
    .nav-actions { display: flex; align-items: center; gap: 12px; }

    .theme-toggle {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      padding: 8px 12px;
      border-radius: 10px;
      font-family: 'Share Tech Mono', monospace;
      font-size: 11px;
      letter-spacing: 1px;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .theme-toggle:hover {
      border-color: var(--cyan);
      color: var(--cyan);
      box-shadow: 0 0 10px rgba(29,78,216,0.28);
    }

    /* Sections */
    section { padding: 100px 0; }
    .container { max-width: 1100px; margin: 0 auto; padding: 0 32px; }



    /* Horizontal scan line effect */
    .scanlines::after {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background: repeating-linear-gradient(
        0deg, transparent, transparent 2px,
        rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px
      );
      z-index: 1;
    }

    /* Skill bar */
    .skill-bar-bg {
      height: 3px; background: rgba(0,102,204,0.12);
      border-radius: 2px; overflow: hidden; margin-top: 8px;
    }
    .skill-bar-fill {
      height: 100%; background: linear-gradient(90deg, var(--cyan), var(--magenta));
      border-radius: 2px; transform: scaleX(0); transform-origin: left;
      transition: transform 1.2s cubic-bezier(0.16,1,0.3,1);
      box-shadow: 0 0 4px rgba(0,102,204,0.5);
    }
    .skill-bar-fill.animated { transform: scaleX(1); }

    /* Project card tilt container */
    .tilt-card {
      transform-style: preserve-3d;
      transition: transform 0.1s ease-out;
    }

    /* Tag pill */
    .tag {
      display: inline-block; padding: 3px 10px;
      font-family: 'Share Tech Mono', monospace; font-size: 10px;
      letter-spacing: 1px; color: var(--cyan);
      border: 1px solid rgba(0,102,204,0.3); border-radius: 20px;
      background: rgba(0,102,204,0.08);
    }

    /* Button */
    .btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 12px 28px; font-family: 'Orbitron', monospace;
      font-size: 11px; letter-spacing: 2px; font-weight: 700;
      text-transform: uppercase; text-decoration: none;
      border-radius: 10px; cursor: pointer; transition: all 0.3s; border: none;
    }
    .btn-primary {
      background: transparent; color: var(--cyan);
      border: 1px solid var(--cyan);
      box-shadow: inset 0 0 0 0 var(--cyan);
    }
    .btn-primary:hover {
      background: var(--cyan); color: #fff;
      box-shadow: 0 0 12px rgba(0,102,204,0.5);
    }
    .btn-secondary {
      background: transparent; color: var(--magenta);
      border: 1px solid var(--magenta);
    }
    .btn-secondary:hover {
      background: var(--magenta); color: #fff;
      box-shadow: 0 0 12px rgba(196,30,140,0.5);
    }

    /* Input */
    .cyber-input {
      width: 100%; padding: 14px 16px;
      background: var(--input-bg);
      border: 1px solid var(--border); border-radius: 6px;
      color: var(--text); font-family: 'Inter', sans-serif;
      font-size: 14px; outline: none;
      transition: background 0.3s ease, border-color 0.3s, box-shadow 0.3s;
    }
    .cyber-input:focus {
      border-color: var(--cyan);
      box-shadow: 0 0 8px rgba(0,102,204,0.15);
    }
    .cyber-input::placeholder { color: var(--muted); }

    /* Glitch keyframes */
    @keyframes glitch {
      0%,100% { clip-path: inset(0 0 98% 0); transform: skewX(0deg); }
      20% { clip-path: inset(30% 0 50% 0); transform: skewX(-4deg); }
      40% { clip-path: inset(60% 0 20% 0); transform: skewX(2deg); }
      60% { clip-path: inset(80% 0 5% 0);  transform: skewX(-3deg); }
      80% { clip-path: inset(10% 0 80% 0); transform: skewX(1deg); }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(1);   opacity: 0.6; }
      100% { transform: scale(1.6); opacity: 0; }
    }
    @keyframes float {
      0%,100% { transform: translateY(0px); }
      50%      { transform: translateY(-12px); }
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes scanline {
      0%   { transform: translateY(-100%); }
      100% { transform: translateY(100vh); }
    }
    @keyframes orbit {
      from { transform: rotate(0deg) translateX(70px) rotate(0deg); }
      to   { transform: rotate(360deg) translateX(70px) rotate(-360deg); }
    }
    @keyframes grid-move {
      0%   { background-position: 0 0; }
      100% { background-position: 40px 40px; }
    }

    /* Particle canvas */
    #hero-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }

    .footer-content { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
    .projects-layout { display: flex; flex-direction: column; gap: 32px; }

    @media (max-width: 1024px) {
      .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
      .hero-photo-wrap { margin: 0 auto; width: min(280px, 82vw) !important; }
      .hero-stats { gap: 20px !important; flex-wrap: wrap; }
      .about-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
      .skills-grid { grid-template-columns: 1fr !important; }
      .project-grid { grid-template-columns: 1fr !important; gap: 14px !important; }
      .contact-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
    }

    @media (max-width: 768px) {
      nav { padding: 14px 16px; }
      .nav-links, .hide-mobile { display: none !important; }
      .container { padding: 0 16px; }
      section { padding: 78px 0; }
      .sec-title { margin-bottom: 28px; }
      .about-info-grid { grid-template-columns: 1fr !important; }
      .project-grid { padding: 22px 18px !important; }
      .project-grid > div:last-child { align-items: flex-start !important; min-width: 0 !important; }
      .footer-content { flex-direction: column; align-items: flex-start; }
      body { cursor: auto; }
      .cursor, .cursor-ring { display: none; }
    }

    @media (max-width: 480px) {
      .btn { width: 100%; justify-content: center; }
      .hero-stats > div { min-width: 120px; }
    }
  `}</style>
);

// ── Particle Canvas ─────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let W = (canvas.width = canvas.offsetWidth);
    let H = (canvas.height = canvas.offsetHeight);

    const N = 90;
    const particles = Array.from({ length: N }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.5,
      color: Math.random() > 0.5 ? "#0066cc" : "#c41e8c",
      opacity: Math.random() * 0.4 + 0.2,
    }));

    const mouse = { x: W / 2, y: H / 2 };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("mousemove", onMove);

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        // repel from mouse
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) { p.vx += dx / dist * 0.05; p.vy += dy / dist * 0.05; }
        p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = 6; ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      });

      // draw connection lines
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,102,204,${(1 - d / 120) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("mousemove", onMove); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} id="hero-canvas" />;
}

// ── Typewriter ────────────────────────────────────────────────
function Typewriter({ texts, speed = 80, pause = 1800 }) {
  const [displayed, setDisplayed] = useState("");
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length === 0) { setDeleting(false); setIdx((i) => (i + 1) % texts.length); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, texts, speed, pause]);

  return (
    <span>
      {displayed}
      <span style={{ animation: "blink 1s infinite", color: "var(--cyan)" }}>|</span>
    </span>
  );
}

// ── Custom Cursor ─────────────────────────────────────────────
function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (dotRef.current) { dotRef.current.style.left = e.clientX + "px"; dotRef.current.style.top = e.clientY + "px"; }
      setTimeout(() => { if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; } }, 80);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div className="cursor" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}



// ── Reveal Wrapper ──────────────────────────────────────────────
function Reveal({ children, className, style, delay = 0 }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ── Tilt card ─────────────────────────────────────────────────
function TiltCard({ children, style, className }) {
  return (
    <motion.div
      className={`tilt-card ${className || ""}`.replace(" reveal", "")}
      style={style}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

// ── NAV ───────────────────────────────────────────────────────
function Nav({ theme, onToggleTheme }) {
  const links = ["home", "about", "skills", "projects", "contact"];
  return (
    <nav>
      <div className="nav-logo">PV_DEV</div>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l}><a href={`#${l}`}>{l}</a></li>
        ))}
      </ul>
      <div className="nav-actions">
        <button type="button" className="theme-toggle" onClick={onToggleTheme}>
          {theme === "dark" ? "LIGHT" : "DARK"}
        </button>
        <a href="mailto:parthvekariya147@gmail.com" className="btn btn-primary hide-mobile" style={{ fontSize: 10, padding: "8px 18px" }}>
          Hire Me
        </a>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 0 }}>
      <ParticleCanvas />

      {/* Animated grid bg */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `linear-gradient(var(--bg-pattern) 1px, transparent 1px),
                          linear-gradient(90deg, var(--bg-pattern) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        animation: "grid-move 8s linear infinite",
        zIndex: 0,
      }} />

      {/* Scan line */}
      <div style={{
        position: "absolute", left: 0, right: 0, height: "2px",
        background: "linear-gradient(90deg, transparent, rgba(0,102,204,0.2), transparent)",
        animation: "scanline 6s linear infinite", zIndex: 1, pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: 80 }}>
        <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr auto", gap: 48, alignItems: "center" }}>
          {/* Left */}
          <div>
            <p className="sec-label" style={{ marginBottom: 16 }}>{"// Initializing system..."}</p>

            <div style={{ marginBottom: 16 }}>
              <span style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: 13,
                color: "var(--magenta)", letterSpacing: 2,
              }}>Hello, World! I'm</span>
            </div>

            <h1 style={{
              fontFamily: "'Orbitron', monospace", fontWeight: 900,
              fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 1,
              color: "var(--text)", marginBottom: 16, letterSpacing: "-1px",
            }}>
              PARTH<br />
              <span style={{ color: "var(--cyan)", textShadow: "0 0 12px rgba(0,102,204,0.4), 0 0 20px rgba(0,102,204,0.2)" }}>
                VEKARIYA
              </span>
            </h1>

            {/* Glitch overlay */}
            <div style={{ position: "relative", marginBottom: 24 }}>
              <h2 style={{
                fontFamily: "'Orbitron', monospace", fontSize: "clamp(14px, 2vw, 20px)",
                fontWeight: 700, color: "var(--magenta)", letterSpacing: 2,
                textShadow: "0 0 6px rgba(196,30,140,0.2)",
              }}>
                <Typewriter texts={[
                  "MERN Stack Developer",
                  "Backend Security Specialist",
                  "Full-Stack Engineer",
                  "API Architecture Expert",
                ]} />
              </h2>
            </div>

            <p style={{ maxWidth: 520, lineHeight: 1.8, color: "var(--text)", marginBottom: 40, fontSize: 15 }}>
              Building hacker-resistant, scalable web applications. Specialized in{" "}
              <span className="neon-cyan">Clean Code Architecture</span>, JWT security,
              and high-performance MongoDB pipelines.
            </p>

            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="btn"
                style={{ color: "var(--green)", border: "1px solid var(--green)", background: "transparent" }}>
                GitHub
              </a>
            </div>

            {/* Stats row */}
            <div className="hero-stats" style={{ display: "flex", gap: 40, marginTop: 56, paddingTop: 32, borderTop: "1px solid var(--border)" }}>
              {[["1.5+", "Years Exp."], ["8+", "Major Projects"], ["20%", "API Optimization"], ["100%", "Security Record"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "'Orbitron', monospace", fontSize: 26, fontWeight: 900, color: "var(--cyan)", textShadow: "0 0 10px var(--cyan)" }}>{num}</div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: "var(--muted)", letterSpacing: 2, marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo */}
          <div className="hero-photo-wrap" style={{ position: "relative", width: 280, flexShrink: 0 }}>
            {/* Pulse rings */}
            {[1, 2, 3].map((i) => (
              <div key={i} style={{
                position: "absolute", inset: -i * 20, borderRadius: "50%",
                border: "1px solid rgba(0,102,204,0.2)",
                animation: `pulse-ring 2.5s ease-out ${i * 0.5}s infinite`,
              }} />
            ))}

            {/* Orbit dot */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              width: 10, height: 10, borderRadius: "50%",
              background: "var(--magenta)", boxShadow: "0 0 8px rgba(196,30,140,0.6)",
              marginTop: -5, marginLeft: -5,
              animation: "orbit 4s linear infinite",
            }} />

            {/* Photo frame */}
            <div style={{
              width: 260, height: 320, borderRadius: 16,
              border: "2px solid var(--cyan)",
              boxShadow: "0 0 20px rgba(0,102,204,0.2), inset 0 0 20px rgba(0,102,204,0.05)",
              overflow: "hidden", position: "relative",
              animation: "float 4s ease-in-out infinite",
            }}>
              <img
                src={profileImage}
                alt="Parth Vekariya"
                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.8) contrast(1.1)" }}
              />
              {/* Neon overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(180deg, transparent 60%, rgba(0,102,204,0.1))",
              }} />
            </div>

            {/* Corner decorations */}
            {[["0", "0", "borderTop", "borderLeft"], ["0", "auto", "borderTop", "borderRight"],
            ["auto", "0", "borderBottom", "borderLeft"], ["auto", "auto", "borderBottom", "borderRight"]].map(([t, r, b1, b2], i) => (
              <div key={i} style={{
                position: "absolute", top: t === "0" ? -8 : "auto", bottom: t === "auto" ? -8 : "auto",
                left: r === "0" ? -8 : "auto", right: r === "auto" ? -8 : "auto",
                width: 20, height: 20,
                [b1]: "2px solid var(--cyan)", [b2]: "2px solid var(--cyan)",
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 2,
      }}>
        <span style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: "var(--muted)", letterSpacing: 3 }}>SCROLL</span>
        <div style={{
          width: 1, height: 40,
          background: "linear-gradient(180deg, rgba(0,102,204,0.5), transparent)",
          animation: "float 2s ease-in-out infinite",
        }} />
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ background: "var(--bg1)" }}>
      <div className="container">
        <Reveal><p className="sec-label">{"// About.exe"}</p></Reveal>
        <Reveal><h2 className="sec-title">About <span>Me</span></h2></Reveal>

        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          {/* Left */}
          <Reveal>
            <div className="glass" style={{ padding: 32, position: "relative", overflow: "hidden" }}>
              {/* Corner accent */}
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: 60, background: "linear-gradient(180deg, rgba(0,102,204,0.6), transparent)" }} />
              <div style={{ position: "absolute", top: 0, left: 0, width: 60, height: 3, background: "linear-gradient(90deg, rgba(0,102,204,0.6), transparent)" }} />

              <p style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--cyan)", letterSpacing: 2, marginBottom: 20 }}>
                &gt; cat about.txt
              </p>

              <p style={{ lineHeight: 1.9, color: "var(--text)", marginBottom: 20, fontSize: 15 }}>
                Results-oriented <span className="neon-cyan">Full-Stack Developer (MERN)</span> with hands-on experience engineering
                secure, scalable backend architectures. Currently working as a{" "}
                <span style={{ color: "var(--magenta)" }}>Junior Frontend Developer</span> at Madhav Technologies, Surat.
              </p>
              <p style={{ lineHeight: 1.9, color: "var(--text)", fontSize: 15 }}>
                Specialized in Clean Code Architecture (MVC), robust authentication systems (JWT/OAuth),
                and building <span className="neon-green">hacker-resistant applications</span> using Rate Limiting and Helmet security standards.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                {["JavaScript", "TypeScript", "Node.js", "React.js", "MongoDB"].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>

            {/* Info grid */}
            <div className="about-info-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              {[
                ["Location", "Surat, Gujarat"],
                ["Email", "parthvekariya147@gmail.com"],
                ["Role", "Junior Frontend Dev"],
                ["Education", "BCA, VNSGU — 2025"],
              ].map(([k, v]) => (
                <div key={k} className="glass" style={{ padding: "14px 18px" }}>
                  <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 9, color: "var(--muted)", letterSpacing: 2, marginBottom: 4 }}>{k.toUpperCase()}</div>
                  <div style={{ fontSize: 13, color: "var(--text)" }}>{v}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — experience timeline */}
          <Reveal>
            <p style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--cyan)", letterSpacing: 2, marginBottom: 24 }}>
              &gt; work --history
            </p>

            {[
              {
                role: "Junior Frontend Developer",
                company: "Madhav Technologies",
                period: "Mar 2025 – Present",
                color: "var(--cyan)",
                points: [
                  "Modular backend using Service-Controller-Route pattern → 40% less code redundancy",
                  "Email Notification Engine via Google SMTP — 500+ automated invoices/OTPs monthly",
                  "JWT Access/Refresh token rotation — 100% prevention of session hijacking",
                  "MongoDB aggregation optimization → 20% latency reduction",
                ],
              },
              {
                role: "Frontend Developer Intern",
                company: "Madhav Technologies",
                period: "Aug 2024 – Feb 2025",
                color: "var(--magenta)",
                points: [
                  "Built responsive React.js modules with sub-second API rendering",
                  "Executed end-to-end auth flows with Bcrypt hashing",
                  "Revamped UI with Tailwind CSS — 100% mobile responsiveness",
                ],
              },
            ].map((exp, i) => (
              <div key={i} style={{ position: "relative", paddingLeft: 28, marginBottom: 32 }}>
                {/* Timeline line */}
                <div style={{
                  position: "absolute", left: 0, top: 8, width: 2,
                  height: "calc(100% + 16px)",
                  background: i === 0 ? `linear-gradient(180deg, ${exp.color}, transparent)` : `${exp.color}44`,
                }} />
                <div style={{
                  position: "absolute", left: -5, top: 8, width: 12, height: 12,
                  borderRadius: "50%", background: exp.color,
                  boxShadow: `0 0 8px ${exp.color}80`,
                }} />

                <div style={{ fontFamily: "'Orbitron'", fontSize: 13, fontWeight: 700, color: exp.color, marginBottom: 2 }}>{exp.role}</div>
                <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--muted)", marginBottom: 12, letterSpacing: 1 }}>
                  {exp.company} &nbsp;|&nbsp; {exp.period}
                </div>
                {exp.points.map((pt, j) => (
                  <div key={j} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                    <span style={{ color: exp.color, flexShrink: 0, fontSize: 12 }}>▹</span>
                    <span style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.6 }}>{pt}</span>
                  </div>
                ))}
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── SKILLS ────────────────────────────────────────────────────
const skillGroups = [
  {
    category: "Frontend",
    icon: "◈",
    color: "var(--cyan)",
    skills: [
      { name: "React.js (Hooks, Context, Router v6)", pct: 88 },
      { name: "JavaScript / TypeScript", pct: 85 },
      { name: "Tailwind CSS / Material UI", pct: 90 },
      { name: "Redux State Management", pct: 78 },
    ],
  },
  {
    category: "Backend",
    icon: "⬡",
    color: "var(--magenta)",
    skills: [
      { name: "Node.js / Express.js", pct: 85 },
      { name: "RESTful API Design", pct: 88 },
      { name: "Google SMTP Integration", pct: 80 },
      { name: "PDFKit / File Generation", pct: 72 },
    ],
  },
  {
    category: "Database",
    icon: "◉",
    color: "var(--green)",
    skills: [
      { name: "MongoDB / Mongoose", pct: 84 },
      { name: "Schema Design & Indexing", pct: 82 },
      { name: "Aggregation Pipelines", pct: 78 },
    ],
  },
  {
    category: "Security",
    icon: "◈",
    color: "var(--yellow)",
    skills: [
      { name: "JWT Auth (Access/Refresh)", pct: 90 },
      { name: "RBAC / Bcrypt Hashing", pct: 88 },
      { name: "Helmet.js / Rate Limiting", pct: 82 },
      { name: "Zod / Joi Validation", pct: 80 },
    ],
  },
];

function SkillBar({ name, pct, color }) {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: "var(--text)" }}>{name}</span>
        <span style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color }}>{pct}%</span>
      </div>
      <div className="skill-bar-bg">
        <div className={`skill-bar-fill ${animated ? "animated" : ""}`}
          style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}, var(--magenta))` }} />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <Reveal><p className="sec-label">{"// Skills.json"}</p></Reveal>
        <Reveal><h2 className="sec-title">Technical <span>Arsenal</span></h2></Reveal>

        <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
          {skillGroups.map((group, i) => (
            <TiltCard key={group.category} className="glass" style={{ padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <span style={{ fontSize: 22, color: group.color, textShadow: `0 0 8px ${group.color}40` }}>{group.icon}</span>
                <span style={{ fontFamily: "'Orbitron'", fontSize: 13, fontWeight: 700, color: group.color }}>{group.category}</span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${group.color}44, transparent)` }} />
              </div>
              {group.skills.map((s) => <SkillBar key={s.name} {...s} color={group.color} />)}
            </TiltCard>
          ))}
        </div>

        {/* Tools row */}
        <Reveal style={{ marginTop: 40 }}>
          <p style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--muted)", letterSpacing: 2, marginBottom: 16 }}>
            &gt; tools --list
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {["Git / GitHub", "TortoiseGit", "Vercel", "Postman", "VS Code", ".env Config", "TanStack Table", "Recharts"].map((t) => (
              <span key={t} className="tag" style={{ fontSize: 11, padding: "6px 14px" }}>{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── PROJECTS ──────────────────────────────────────────────────
const projects = [
  {
    num: "01",
    title: "Enterprise B2C E-Commerce Platform",
    desc: "Full-stack e-commerce platform with 14 relational MongoDB models, automated PDF invoicing via PDFKit, Admin Dashboard with TanStack Table & Recharts analytics, and RBAC security.",
    tags: ["Node.js", "React.js", "MongoDB", "JWT", "PDFKit", "Zod", "RBAC"],
    color: "var(--cyan)",
    links: { demo: "#", admin: "#", api: "#" },
    highlight: "14 Relational Models",
  },
  {
    num: "02",
    title: "Brew Haven – Cafe Management System",
    desc: "Full-stack café digitization with Table Booking, QR Code Ordering, and real-time order tracking. Replaced manual systems and reduced order errors by 90%.",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose Middleware", "QR Code"],
    color: "var(--magenta)",
    links: { demo: "#" },
    highlight: "90% Error Reduction",
  },
  {
    num: "03",
    title: "Luxora Rides – Premium Car Rental",
    desc: "Enterprise car rental platform with conflict-free booking validation, Google SMTP email automation (confirmation, updates, invoices), and JWT + RBAC protected Admin Dashboard.",
    tags: ["MERN Stack", "Google SMTP", "JWT", "RBAC", "Conflict-free Algo"],
    color: "var(--green)",
    links: { customer: "#", admin: "#", api: "#" },
    highlight: "100% Booking Accuracy",
  },
];

function Projects() {
  return (
    <section id="projects" style={{ background: "var(--bg1)" }}>
      <div className="container">
        <Reveal><p className="sec-label">{"// Projects[]"}</p></Reveal>
        <Reveal><h2 className="sec-title">Core <span>Projects</span></h2></Reveal>

        <div className="projects-layout">
          {projects.map((p, i) => (
            <TiltCard key={p.num} className="glass">
              <div className="project-grid" style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", gap: 24, padding: "28px 32px", alignItems: "start" }}>
                {/* Number */}
                <div>
                  <div style={{
                    fontFamily: "'Orbitron'", fontSize: 48, fontWeight: 900, lineHeight: 1,
                    color: p.color, opacity: 0.2, textShadow: `0 0 12px ${p.color}40`,
                  }}>{p.num}</div>
                </div>

                {/* Content */}
                <div>
                  <h3 style={{ fontFamily: "'Orbitron'", fontSize: 17, fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.8, marginBottom: 16, maxWidth: 560 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>

                {/* Right */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 16, minWidth: 140 }}>
                  <div style={{
                    padding: "6px 14px", borderRadius: 20,
                    background: `${p.color}12`, border: `1px solid ${p.color}40`,
                    fontFamily: "'Share Tech Mono'", fontSize: 10, color: p.color, letterSpacing: 1,
                    textAlign: "center",
                  }}>
                    {p.highlight}
                  </div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {Object.entries(p.links).map(([label, href]) => (
                      <a key={label} href={href} className="btn btn-primary"
                        style={{ fontSize: 9, padding: "6px 12px", color: p.color, borderColor: p.color }}>
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom accent bar */}
              <div style={{ height: 2, background: `linear-gradient(90deg, ${p.color}, transparent)`, borderRadius: "0 0 12px 12px" }} />
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact">
      <div className="container">
        <Reveal><p className="sec-label">{"// Contact.init()"}</p></Reveal>
        <Reveal><h2 className="sec-title">Get In <span>Touch</span></h2></Reveal>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {/* Left */}
          <Reveal>
            <div className="glass" style={{ padding: 32, height: "100%", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: "100%", background: "linear-gradient(180deg, rgba(0,102,204,0.6), rgba(196,30,140,0.6))" }} />

              <p style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--cyan)", letterSpacing: 2, marginBottom: 20 }}>
                &gt; connect --handshake
              </p>

              <p style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.9, marginBottom: 32 }}>
                I'm open to new opportunities, collaborations, and interesting projects.
                If you have something in mind, let's build it together.
              </p>

              {[
                { icon: "◉", label: "Email", val: "parthvekariya147@gmail.com", href: "mailto:parthvekariya147@gmail.com", color: "var(--cyan)" },
                { icon: "◈", label: "Phone", val: "+91 9925842081", href: "tel:+919925842081", color: "var(--magenta)" },
                { icon: "⬡", label: "Location", val: "Surat, Gujarat, India", href: "#", color: "var(--green)" },
                { icon: "◉", label: "LinkedIn", val: "linkedin.com/in/parth-vekariya", href: "https://www.linkedin.com/in/parth-vekariya-35123b291/", color: "var(--yellow)" },
                { icon: "◈", label: "GitHub", val: "github.com/parthvekariya", href: "https://github.com/ParthVekariya147", color: "var(--cyan)" },
              ].map((item) => (
                <a key={item.label} href={item.href} style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 20, textDecoration: "none", group: true }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 8, flexShrink: 0,
                    border: `1px solid ${item.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, color: item.color,
                    background: `${item.color}0a`,
                  }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 9, color: "var(--muted)", letterSpacing: 2, marginBottom: 2 }}>{item.label.toUpperCase()}</div>
                    <div style={{ fontSize: 13, color: "var(--text)" }}>{item.val}</div>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal>
            <div className="glass" style={{ padding: 32 }}>
              <p style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--magenta)", letterSpacing: 2, marginBottom: 24 }}>
                &gt; send_message --secure
              </p>

              <form onSubmit={handleSubmit}>
                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "Parth Vekariya" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "[EMAIL_ADDRESS]" },
                ].map((field) => (
                  <div key={field.id} style={{ marginBottom: 20 }}>
                    <label style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: "var(--muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>
                      {field.label.toUpperCase()}
                    </label>
                    <input
                      type={field.type} placeholder={field.placeholder} required
                      className="cyber-input"
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "'Share Tech Mono'", fontSize: 10, color: "var(--muted)", letterSpacing: 2, display: "block", marginBottom: 8 }}>
                    MESSAGE
                  </label>
                  <textarea
                    placeholder="Tell me about your project..."
                    rows={5} required className="cyber-input"
                    style={{ resize: "vertical" }}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 12 }}>
                  {sent ? "✓ Message Transmitted!" : "Transmit Message"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 0", background: "var(--bg1)" }}>
      <div className="container footer-content">
        <div style={{ fontFamily: "'Orbitron'", fontSize: 14, color: "var(--cyan)", textShadow: "0 0 6px rgba(0,102,204,0.2)" }}>
          PV_DEV
        </div>
        <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--muted)", letterSpacing: 1 }}>
          © 2025 Parth Vekariya — Built with React.js
        </div>
        <div style={{ fontFamily: "'Share Tech Mono'", fontSize: 11, color: "var(--muted)" }}>
          Surat, India
        </div>
      </div>
    </footer>
  );
}

// ── APP ───────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);



  return (
    <>
      <GlobalStyle />
      <Cursor />
      <Nav
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
