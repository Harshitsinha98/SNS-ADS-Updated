import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0A0A0F",
  bgCard: "#12121A",
  bgElevated: "#1A1A26",
  accent: "#6C63FF",
  accentLight: "#8B85FF",
  accentGlow: "rgba(108,99,255,0.15)",
  gold: "#F5A623",
  teal: "#00D4AA",
  text: "#F0EFF8",
  textMuted: "#8884A8",
  textDim: "#5A5878",
  border: "rgba(255,255,255,0.07)",
  borderHover: "rgba(108,99,255,0.4)",
};

const SERVICES = [
  { icon: "📈", title: "SEO & Growth", desc: "Dominate search rankings with data-driven strategies that compound over time.", price: "₹15,000/mo" },
  { icon: "🎯", title: "Performance Ads", desc: "Precision-targeted campaigns across Google, Meta, and emerging platforms.", price: "₹20,000/mo" },
  { icon: "🎨", title: "Brand Identity", desc: "Distinctive visual systems that make your brand impossible to ignore.", price: "₹45,000" },
  { icon: "🌐", title: "Web Development", desc: "High-converting websites and web apps built for speed and impact.", price: "₹60,000" },
  { icon: "📱", title: "Social Media", desc: "Content ecosystems that build communities and drive conversions.", price: "₹18,000/mo" },
  { icon: "✉️", title: "Email Marketing", desc: "Automated sequences that nurture leads and retain customers at scale.", price: "₹12,000/mo" },
];

const STATS = [
  { value: "500+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "₹12Cr+", label: "Revenue Generated" },
  { value: "8+", label: "Years Experience" },
];

const PACKAGES = [
  {
    name: "Starter", price: "₹25,000", period: "/month",
    features: ["SEO Optimization", "Google Ads Management", "Monthly Reports", "Email Support", "2 Social Platforms"],
    highlight: false,
  },
  {
    name: "Growth", price: "₹55,000", period: "/month",
    features: ["Everything in Starter", "Meta Ads + Retargeting", "Content Creation (8 posts)", "Dedicated Manager", "Weekly Analytics", "Landing Page Design"],
    highlight: true,
  },
  {
    name: "Enterprise", price: "Custom", period: "",
    features: ["Full-service Marketing", "Brand Strategy", "Website Development", "PR & Outreach", "24/7 Priority Support", "Custom Integrations"],
    highlight: false,
  },
];

const MOCK_ORDERS = [
  { id: "ORD-001", service: "SEO & Growth Package", status: "in_progress", progress: 65, startDate: "2025-01-10", updates: [
    { date: "2025-01-10", msg: "Project kickoff — initial audit complete. Identified 47 technical issues.", by: "Admin" },
    { date: "2025-01-15", msg: "Technical fixes deployed. Sitemap resubmitted to Google. Keyword research finalized.", by: "Admin" },
    { date: "2025-01-22", msg: "Backlink outreach started. 3 high-DA placements secured this week.", by: "Admin" },
  ]},
  { id: "ORD-002", service: "Meta Ads Campaign", status: "completed", progress: 100, startDate: "2024-12-01", updates: [
    { date: "2024-12-01", msg: "Campaign strategy and creatives approved by client.", by: "Admin" },
    { date: "2024-12-15", msg: "ROAS of 4.2x achieved in first two weeks. Scaling budget by 30%.", by: "Admin" },
    { date: "2024-12-31", msg: "Campaign concluded. Final ROAS: 5.1x. Full report delivered.", by: "Admin" },
  ]},
  { id: "ORD-003", service: "Brand Identity Design", status: "pending", progress: 10, startDate: "2025-01-28", updates: [
    { date: "2025-01-28", msg: "Onboarding form received. Scheduled discovery call for Feb 3.", by: "Admin" },
  ]},
];

const STATUS_CONFIG = {
  pending: { label: "Pending", color: COLORS.gold, bg: "rgba(245,166,35,0.12)" },
  in_progress: { label: "In Progress", color: COLORS.accentLight, bg: "rgba(108,99,255,0.12)" },
  completed: { label: "Completed", color: COLORS.teal, bg: "rgba(0,212,170,0.12)" },
  review: { label: "Under Review", color: "#FF9F43", bg: "rgba(255,159,67,0.12)" },
};

// ── Shared UI Components ──────────────────────────────────────────────────────

const Badge = ({ status }) => {
  const c = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600,
      color: c.color, background: c.bg, padding: "4px 10px", borderRadius: 20, border: `1px solid ${c.color}33` }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.color, display: "inline-block" }} />
      {c.label}
    </span>
  );
};

const ProgressBar = ({ value }) => (
  <div style={{ background: COLORS.bgElevated, borderRadius: 99, height: 8, overflow: "hidden" }}>
    <div style={{
      height: "100%", borderRadius: 99, width: `${value}%`,
      background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal})`,
      transition: "width 1s ease"
    }} />
  </div>
);

const Btn = ({ children, onClick, variant = "primary", style = {} }) => {
  const [hov, setHov] = useState(false);
  const base = {
    padding: "11px 24px", borderRadius: 10, fontFamily: "inherit",
    fontSize: 14, fontWeight: 600, cursor: "pointer", border: "none",
    transition: "all 0.2s", display: "inline-flex", alignItems: "center", gap: 8, ...style,
  };
  const variants = {
    primary: {
      background: hov ? COLORS.accentLight : COLORS.accent,
      color: "#fff",
      transform: hov ? "translateY(-1px)" : "none",
      boxShadow: hov ? `0 8px 24px ${COLORS.accentGlow}` : "none",
    },
    ghost: {
      background: hov ? COLORS.accentGlow : "transparent",
      color: hov ? COLORS.accentLight : COLORS.textMuted,
      border: `1px solid ${hov ? COLORS.borderHover : COLORS.border}`,
    },
    outline: {
      background: "transparent",
      color: COLORS.accent,
      border: `1px solid ${COLORS.accent}`,
      transform: hov ? "translateY(-1px)" : "none",
    },
    danger: {
      background: hov ? "#e74c3c" : "#c0392b",
      color: "#fff",
    },
  };
  return (
    <button style={{ ...base, ...variants[variant] }} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {children}
    </button>
  );
};

const Input = ({ label, value, onChange, type = "text", placeholder = "" }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: COLORS.textMuted, fontWeight: 500 }}>{label}</label>}
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{
        width: "100%", padding: "11px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`,
        background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, outline: "none",
        fontFamily: "inherit", boxSizing: "border-box", transition: "border 0.2s",
      }}
      onFocus={e => e.target.style.border = `1px solid ${COLORS.accent}`}
      onBlur={e => e.target.style.border = `1px solid ${COLORS.border}`}
    />
  </div>
);

const Card = ({ children, style = {} }) => (
  <div style={{
    background: COLORS.bgCard, border: `1px solid ${COLORS.border}`,
    borderRadius: 16, padding: "24px", ...style
  }}>
    {children}
  </div>
);

// ── Navigation ────────────────────────────────────────────────────────────────

const Nav = ({ page, setPage, user, onLogout }) => {
  const [mob, setMob] = useState(false);
  const navLinks = ["Home", "Services", "Work", "Pricing", "About", "Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: "rgba(10,10,15,0.85)", backdropFilter: "blur(12px)",
      borderBottom: `1px solid ${COLORS.border}`, padding: "0 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", height: 64, justifyContent: "space-between" }}>
        <div onClick={() => setPage("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
          <span style={{ fontWeight: 700, fontSize: 18, color: COLORS.text, letterSpacing: "-0.5px" }}>Nexus<span style={{ color: COLORS.accent }}>Agency</span></span>
        </div>

        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => setPage(l.toLowerCase())}
              style={{
                background: "none", border: "none", color: page === l.toLowerCase() ? COLORS.accent : COLORS.textMuted,
                fontSize: 14, cursor: "pointer", padding: "6px 12px", borderRadius: 8,
                fontFamily: "inherit", fontWeight: page === l.toLowerCase() ? 600 : 400,
              }}>
              {l}
            </button>
          ))}
          {user ? (
            <div style={{ display: "flex", gap: 8, marginLeft: 8 }}>
              {user.role === "admin" && (
                <Btn variant="ghost" onClick={() => setPage("admin")} style={{ fontSize: 13, padding: "8px 16px" }}>Admin Panel</Btn>
              )}
              <Btn variant="ghost" onClick={() => setPage("dashboard")} style={{ fontSize: 13, padding: "8px 16px" }}>Dashboard</Btn>
              <Btn variant="danger" onClick={onLogout} style={{ fontSize: 13, padding: "8px 16px" }}>Logout</Btn>
            </div>
          ) : (
            <Btn onClick={() => setPage("login")} style={{ marginLeft: 8, padding: "8px 20px", fontSize: 14 }}>Login / Sign Up</Btn>
          )}
        </div>
      </div>
    </nav>
  );
};

// ── HOME PAGE ─────────────────────────────────────────────────────────────────

const HomePage = ({ setPage }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 32px 60px", position: "relative", overflow: "hidden" }}>
        {/* BG decoration */}
        <div style={{ position: "absolute", top: "20%", left: "10%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.accentGlow} 0%, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, rgba(0,212,170,0.08) 0%, transparent 70%)`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 860, textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)", transition: "all 0.9s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: COLORS.accentGlow, border: `1px solid ${COLORS.borderHover}`, borderRadius: 99, padding: "6px 16px", marginBottom: 28 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.teal, display: "inline-block" }} />
            <span style={{ fontSize: 13, color: COLORS.accentLight, fontWeight: 500 }}>India's #1 Digital Growth Partner</span>
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 76px)", fontWeight: 800, color: COLORS.text, lineHeight: 1.1, margin: "0 0 24px", letterSpacing: "-2px" }}>
            We Turn Brands Into<br />
            <span style={{ background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.teal})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Digital Empires
            </span>
          </h1>
          <p style={{ fontSize: 18, color: COLORS.textMuted, lineHeight: 1.8, maxWidth: 600, margin: "0 auto 40px" }}>
            Data-driven marketing, world-class design, and engineering excellence — everything you need to dominate your market and scale aggressively.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn onClick={() => setPage("contact")} style={{ fontSize: 16, padding: "14px 32px" }}>Start Your Growth →</Btn>
            <Btn variant="ghost" onClick={() => setPage("work")} style={{ fontSize: 16, padding: "14px 32px" }}>View Our Work</Btn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "40px 32px", borderTop: `1px solid ${COLORS.border}`, borderBottom: `1px solid ${COLORS.border}`, background: COLORS.bgCard }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 32, textAlign: "center" }}>
          {STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 40, fontWeight: 800, color: COLORS.accent, letterSpacing: "-2px" }}>{s.value}</div>
              <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section style={{ padding: "100px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: 40, fontWeight: 800, color: COLORS.text, letterSpacing: "-1.5px" }}>Services That Deliver Results</h2>
            <p style={{ color: COLORS.textMuted, marginTop: 12, fontSize: 16 }}>Every service built around one goal — your measurable growth.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {SERVICES.map(s => (
              <ServiceCard key={s.title} service={s} setPage={setPage} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 32px", background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 40, fontWeight: 800, color: COLORS.text, letterSpacing: "-1.5px", marginBottom: 16 }}>Ready to Scale?</h2>
          <p style={{ color: COLORS.textMuted, fontSize: 16, marginBottom: 36 }}>Join 500+ businesses that trust us to grow their digital presence. Get a free strategy call today.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Btn onClick={() => setPage("contact")} style={{ padding: "14px 32px", fontSize: 16 }}>Book Free Call</Btn>
            <Btn variant="outline" onClick={() => setPage("pricing")} style={{ padding: "14px 32px", fontSize: 16 }}>View Pricing</Btn>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServiceCard = ({ service, setPage }) => {
  const [hov, setHov] = useState(false);
  return (
    <div style={{
      background: COLORS.bgCard, border: `1px solid ${hov ? COLORS.borderHover : COLORS.border}`,
      borderRadius: 16, padding: 28, cursor: "pointer", transition: "all 0.25s",
      transform: hov ? "translateY(-4px)" : "none",
      boxShadow: hov ? `0 20px 40px rgba(0,0,0,0.3)` : "none"
    }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      onClick={() => setPage("services")}
    >
      <div style={{ fontSize: 36, marginBottom: 16 }}>{service.icon}</div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>{service.title}</h3>
      <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 16 }}>{service.desc}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: COLORS.accent, fontWeight: 700, fontSize: 15 }}>Starting {service.price}</span>
        <span style={{ color: COLORS.textDim, fontSize: 18 }}>→</span>
      </div>
    </div>
  );
};

// ── SERVICES PAGE ─────────────────────────────────────────────────────────────

const ServicesPage = ({ setPage }) => (
  <div style={{ padding: "100px 32px 80px" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 70 }}>
        <h1 style={{ fontSize: 52, fontWeight: 800, color: COLORS.text, letterSpacing: "-2px" }}>Our Services</h1>
        <p style={{ color: COLORS.textMuted, fontSize: 17, marginTop: 14, maxWidth: 540, margin: "14px auto 0" }}>
          End-to-end digital solutions crafted to outperform the competition and compound your growth.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
        {SERVICES.map(s => (
          <Card key={s.title} style={{ display: "flex", gap: 20, padding: 28 }}>
            <div style={{ fontSize: 40, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 8 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7, marginBottom: 12 }}>{s.desc}</p>
              <div style={{ color: COLORS.accent, fontWeight: 700 }}>Starting {s.price}</div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <Btn onClick={() => setPage("contact")} style={{ padding: "14px 36px", fontSize: 16 }}>Get Custom Quote →</Btn>
      </div>
    </div>
  </div>
);

// ── WORK / PORTFOLIO PAGE ─────────────────────────────────────────────────────

const WORKS = [
  { name: "ZestEats", cat: "SEO + Content", result: "4x Organic Traffic in 6 months", color: "#FF6B6B" },
  { name: "TechNova SaaS", cat: "Google Ads + Landing Pages", result: "62% Lower CAC, 3.8x ROAS", color: COLORS.accent },
  { name: "GlowSkin India", cat: "Meta Ads + Email", result: "₹1.2Cr revenue in Q4", color: COLORS.teal },
  { name: "UrbanNest Realty", cat: "Brand + Website", result: "300% increase in qualified leads", color: COLORS.gold },
  { name: "FitForge App", cat: "Full Digital Marketing", result: "50K downloads in 90 days", color: "#A29BFE" },
  { name: "CloudPort B2B", cat: "LinkedIn + Content Strategy", result: "22 enterprise deals closed", color: "#00CEC9" },
];

const WorkPage = () => (
  <div style={{ padding: "100px 32px 80px" }}>
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 70 }}>
        <h1 style={{ fontSize: 52, fontWeight: 800, color: COLORS.text, letterSpacing: "-2px" }}>Results We've Delivered</h1>
        <p style={{ color: COLORS.textMuted, fontSize: 17, marginTop: 14 }}>Real numbers from real campaigns. No fluff, just performance.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {WORKS.map(w => (
          <div key={w.name} style={{ background: COLORS.bgCard, borderRadius: 16, padding: 28, border: `1px solid ${COLORS.border}`, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: w.color }} />
            <div style={{ fontSize: 11, color: w.color, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>{w.cat}</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 12 }}>{w.name}</h3>
            <div style={{ background: `${w.color}18`, border: `1px solid ${w.color}40`, borderRadius: 10, padding: "10px 14px" }}>
              <span style={{ color: w.color, fontWeight: 700, fontSize: 15 }}>{w.result}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── PRICING PAGE ──────────────────────────────────────────────────────────────

const PricingPage = ({ setPage }) => (
  <div style={{ padding: "100px 32px 80px" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 70 }}>
        <h1 style={{ fontSize: 52, fontWeight: 800, color: COLORS.text, letterSpacing: "-2px" }}>Transparent Pricing</h1>
        <p style={{ color: COLORS.textMuted, fontSize: 17, marginTop: 14 }}>No hidden fees. Pick a plan or get a custom quote.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, alignItems: "start" }}>
        {PACKAGES.map(p => (
          <div key={p.name} style={{
            background: p.highlight ? `linear-gradient(145deg, ${COLORS.bgCard}, ${COLORS.bgElevated})` : COLORS.bgCard,
            border: `${p.highlight ? 2 : 1}px solid ${p.highlight ? COLORS.accent : COLORS.border}`,
            borderRadius: 20, padding: "32px 28px", position: "relative",
            boxShadow: p.highlight ? `0 20px 60px ${COLORS.accentGlow}` : "none",
          }}>
            {p.highlight && (
              <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: COLORS.accent, color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 16px", borderRadius: 99 }}>MOST POPULAR</div>
            )}
            <div style={{ fontSize: 14, color: COLORS.textMuted, fontWeight: 600, marginBottom: 8 }}>{p.name}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
              <span style={{ fontSize: 40, fontWeight: 800, color: p.highlight ? COLORS.accent : COLORS.text }}>{p.price}</span>
              <span style={{ color: COLORS.textDim, fontSize: 15 }}>{p.period}</span>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "flex", flexDirection: "column", gap: 12 }}>
              {p.features.map(f => (
                <li key={f} style={{ display: "flex", gap: 10, fontSize: 14, color: COLORS.textMuted }}>
                  <span style={{ color: COLORS.teal, flexShrink: 0 }}>✓</span> {f}
                </li>
              ))}
            </ul>
            <Btn variant={p.highlight ? "primary" : "ghost"} onClick={() => setPage("contact")} style={{ width: "100%", justifyContent: "center" }}>
              {p.name === "Enterprise" ? "Contact Us" : "Get Started"}
            </Btn>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ── ABOUT PAGE ────────────────────────────────────────────────────────────────

const AboutPage = () => (
  <div style={{ padding: "100px 32px 80px" }}>
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 52, fontWeight: 800, color: COLORS.text, letterSpacing: "-2px", marginBottom: 24 }}>About NexusAgency</h1>
      <p style={{ fontSize: 18, color: COLORS.textMuted, lineHeight: 1.9, marginBottom: 48 }}>
        Founded in 2016, NexusAgency was built on a single belief — that great marketing is engineering, not guesswork. We combine deep data analytics with creative excellence to build marketing engines that deliver compounding returns.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 60 }}>
        {["Our Mission", "Our Approach", "Our Values", "Our Promise"].map((t, i) => (
          <Card key={t}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.accent, marginBottom: 10 }}>{t}</h3>
            <p style={{ fontSize: 14, color: COLORS.textMuted, lineHeight: 1.7 }}>
              {["To democratize world-class marketing for Indian businesses of all sizes.",
                "Data first, creativity always. We test, iterate, and scale what works.",
                "Transparency, accountability, and relentless focus on your ROI.",
                "We treat your budget like our own — not a rupee wasted, every metric tracked."][i]}
            </p>
          </Card>
        ))}
      </div>
      <div style={{ background: COLORS.bgCard, borderRadius: 20, padding: 40, border: `1px solid ${COLORS.border}` }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, marginBottom: 20 }}>Meet the Team</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {[
            { name: "Aryan Sharma", role: "Founder & CEO", emoji: "👨‍💼" },
            { name: "Priya Mehta", role: "Head of Growth", emoji: "👩‍💻" },
            { name: "Rohan Das", role: "Creative Director", emoji: "🎨" },
            { name: "Sneha Kapoor", role: "Tech Lead", emoji: "⚡" },
          ].map(m => (
            <div key={m.name} style={{ textAlign: "center", padding: 20 }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>{m.emoji}</div>
              <div style={{ fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>{m.name}</div>
              <div style={{ fontSize: 13, color: COLORS.textMuted }}>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── CONTACT PAGE ──────────────────────────────────────────────────────────────

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", msg: "" });
  const [sent, setSent] = useState(false);

  return (
    <div style={{ padding: "100px 32px 80px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
        <div>
          <h1 style={{ fontSize: 46, fontWeight: 800, color: COLORS.text, letterSpacing: "-2px", marginBottom: 20 }}>Let's Build Something Great</h1>
          <p style={{ color: COLORS.textMuted, fontSize: 16, lineHeight: 1.8, marginBottom: 40 }}>
            Fill out the form and our team will get back to you within 24 hours with a custom growth strategy.
          </p>
          {[
            { icon: "📧", label: "Email", val: "hello@nexusagency.in" },
            { icon: "📱", label: "WhatsApp", val: "+91 98765 43210" },
            { icon: "📍", label: "Office", val: "Connaught Place, New Delhi" },
            { icon: "🕐", label: "Hours", val: "Mon–Sat, 10am–7pm IST" },
          ].map(c => (
            <div key={c.label} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
              <span style={{ fontSize: 20 }}>{c.icon}</span>
              <div>
                <div style={{ fontSize: 12, color: COLORS.textDim, fontWeight: 600 }}>{c.label}</div>
                <div style={{ fontSize: 14, color: COLORS.textMuted }}>{c.val}</div>
              </div>
            </div>
          ))}
        </div>

        <Card>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: COLORS.text }}>Message Sent!</h3>
              <p style={{ color: COLORS.textMuted, marginTop: 8 }}>We'll reach out within 24 hours.</p>
            </div>
          ) : (
            <>
              <Input label="Full Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Rahul Verma" />
              <Input label="Email Address" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="rahul@company.com" />
              <Input label="Phone Number" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="+91 XXXXX XXXXX" />
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: COLORS.textMuted }}>Service Interested In</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                  style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, fontFamily: "inherit", outline: "none" }}>
                  <option value="">Select a service...</option>
                  {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", marginBottom: 6, fontSize: 13, color: COLORS.textMuted }}>Message</label>
                <textarea value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} rows={4}
                  placeholder="Tell us about your goals..."
                  style={{ width: "100%", padding: "11px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </div>
              <Btn onClick={() => setSent(true)} style={{ width: "100%", justifyContent: "center", padding: "13px" }}>Send Message →</Btn>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

// ── LOGIN / AUTH PAGE ─────────────────────────────────────────────────────────

const LoginPage = ({ onLogin }) => {
  const [step, setStep] = useState("choice"); // choice | email | otp
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const otpRefs = useRef([]);

  const handleSendOtp = () => {
    if (!email.includes("@")) { setError("Enter a valid email."); return; }
    setError(""); setStep("otp");
  };

  const handleOtpChange = (i, v) => {
    const newOtp = [...otp];
    newOtp[i] = v.slice(-1);
    setOtp(newOtp);
    if (v && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleVerify = () => {
    const code = otp.join("");
    if (code === "123456") {
      onLogin({ email, name: email.split("@")[0], role: email.includes("admin") ? "admin" : "customer" });
    } else { setError("Invalid OTP. Try 123456 for demo."); }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 16px 40px" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚡</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: COLORS.text, letterSpacing: "-1px" }}>Welcome Back</h1>
          <p style={{ color: COLORS.textMuted, marginTop: 8 }}>Sign in to your NexusAgency account</p>
        </div>

        <Card style={{ padding: 32 }}>
          {step === "choice" && (
            <>
              <Btn onClick={() => { alert("Google OAuth: integrate with your backend"); }} variant="ghost"
                style={{ width: "100%", justifyContent: "center", padding: "12px", marginBottom: 16, fontSize: 15 }}>
                🟡 Continue with Google
              </Btn>
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
                <div style={{ flex: 1, height: 1, background: COLORS.border }} />
                <span style={{ fontSize: 13, color: COLORS.textDim }}>or</span>
                <div style={{ flex: 1, height: 1, background: COLORS.border }} />
              </div>
              <Btn variant="ghost" onClick={() => setStep("email")}
                style={{ width: "100%", justifyContent: "center", padding: "12px", fontSize: 15 }}>
                ✉️ Continue with Email OTP
              </Btn>
              <p style={{ textAlign: "center", fontSize: 12, color: COLORS.textDim, marginTop: 20 }}>
                Demo: Use any email. OTP is <strong style={{ color: COLORS.accent }}>123456</strong>.<br />
                Use "admin@..." email for admin access.
              </p>
            </>
          )}

          {step === "email" && (
            <>
              <Input label="Email Address" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
              {error && <p style={{ color: "#e74c3c", fontSize: 13, marginBottom: 12 }}>{error}</p>}
              <Btn onClick={handleSendOtp} style={{ width: "100%", justifyContent: "center" }}>Send OTP →</Btn>
              <button onClick={() => setStep("choice")} style={{ background: "none", border: "none", color: COLORS.textMuted, fontSize: 13, cursor: "pointer", width: "100%", marginTop: 12, fontFamily: "inherit" }}>← Back</button>
            </>
          )}

          {step === "otp" && (
            <>
              <p style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: 24, textAlign: "center" }}>
                We sent a 6-digit OTP to <strong style={{ color: COLORS.text }}>{email}</strong>
              </p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24 }}>
                {otp.map((d, i) => (
                  <input key={i} ref={el => otpRefs.current[i] = el}
                    value={d} onChange={e => handleOtpChange(i, e.target.value)}
                    maxLength={1} inputMode="numeric"
                    style={{
                      width: 44, height: 52, textAlign: "center", fontSize: 22, fontWeight: 700,
                      borderRadius: 10, border: `1px solid ${d ? COLORS.accent : COLORS.border}`,
                      background: COLORS.bgElevated, color: COLORS.text, outline: "none", fontFamily: "inherit"
                    }}
                  />
                ))}
              </div>
              {error && <p style={{ color: "#e74c3c", fontSize: 13, marginBottom: 12, textAlign: "center" }}>{error}</p>}
              <Btn onClick={handleVerify} style={{ width: "100%", justifyContent: "center" }}>Verify & Sign In →</Btn>
              <button onClick={() => { setOtp(["","","","","",""]); setError(""); }} style={{ background: "none", border: "none", color: COLORS.textMuted, fontSize: 13, cursor: "pointer", width: "100%", marginTop: 12, fontFamily: "inherit" }}>← Resend OTP</button>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

// ── CUSTOMER DASHBOARD ────────────────────────────────────────────────────────

const DashboardPage = ({ user, orders, setOrders }) => {
  const [selected, setSelected] = useState(null);

  const activeCount = orders.filter(o => o.status === "in_progress").length;
  const doneCount = orders.filter(o => o.status === "completed").length;

  return (
    <div style={{ padding: "100px 32px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, color: COLORS.text, letterSpacing: "-1px" }}>
              Welcome back, <span style={{ color: COLORS.accent }}>{user.name}</span> 👋
            </h1>
            <p style={{ color: COLORS.textMuted, marginTop: 4 }}>Track your projects and stay up to date on every deliverable.</p>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { label: "Active Projects", val: activeCount, color: COLORS.accentLight },
              { label: "Completed", val: doneCount, color: COLORS.teal },
              { label: "Total Orders", val: orders.length, color: COLORS.gold },
            ].map(s => (
              <div key={s.label} style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "14px 20px", textAlign: "center", minWidth: 90 }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Orders */}
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: 20 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 16 }}>Your Orders</h2>
            {orders.map(order => (
              <OrderCard key={order.id} order={order} selected={selected?.id === order.id} onClick={() => setSelected(selected?.id === order.id ? null : order)} />
            ))}
          </div>

          {selected && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, marginBottom: 16 }}>Project Updates — {selected.id}</h2>
              <Card>
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 6 }}>Progress</div>
                  <ProgressBar value={selected.progress} />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    <span style={{ fontSize: 12, color: COLORS.textDim }}>Started {selected.startDate}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.accent }}>{selected.progress}%</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 12 }}>Timeline & Updates</div>
                  {selected.updates.map((u, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, marginBottom: 16, position: "relative" }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === selected.updates.length - 1 ? COLORS.accent : COLORS.textDim, flexShrink: 0, marginTop: 3 }} />
                        {i < selected.updates.length - 1 && <div style={{ width: 1, flex: 1, background: COLORS.border, marginTop: 4 }} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, color: COLORS.textDim, marginBottom: 4 }}>{u.date}</div>
                        <div style={{ fontSize: 14, color: COLORS.text, lineHeight: 1.6, background: COLORS.bgElevated, borderRadius: 10, padding: "10px 14px" }}>{u.msg}</div>
                      </div>
                    </div>
                  ))}
                  {selected.updates.length === 0 && (
                    <p style={{ color: COLORS.textDim, fontSize: 14 }}>No updates yet. Our team will post here soon.</p>
                  )}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const OrderCard = ({ order, selected, onClick }) => (
  <div onClick={onClick} style={{
    background: selected ? COLORS.bgElevated : COLORS.bgCard,
    border: `1px solid ${selected ? COLORS.accent : COLORS.border}`,
    borderRadius: 14, padding: "20px 24px", marginBottom: 12, cursor: "pointer",
    transition: "all 0.2s",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
      <div>
        <div style={{ fontSize: 12, color: COLORS.textDim, fontWeight: 600, marginBottom: 4 }}>{order.id}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{order.service}</div>
      </div>
      <Badge status={order.status} />
    </div>
    <ProgressBar value={order.progress} />
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
      <span style={{ fontSize: 12, color: COLORS.textDim }}>{order.updates.length} update{order.updates.length !== 1 ? "s" : ""}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.accent }}>{order.progress}% complete</span>
    </div>
  </div>
);

// ── ADMIN PANEL ───────────────────────────────────────────────────────────────

const AdminPanel = ({ orders, setOrders }) => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newUpdate, setNewUpdate] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [newProgress, setNewProgress] = useState("");
  const [filter, setFilter] = useState("all");
  const [sent, setSent] = useState(false);

  const filtered = filter === "all" ? orders : orders.filter(o => o.status === filter);

  const handleSendUpdate = () => {
    if (!newUpdate.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    const updated = orders.map(o => {
      if (o.id !== selectedOrder.id) return o;
      return {
        ...o,
        status: newStatus || o.status,
        progress: newProgress ? parseInt(newProgress) : o.progress,
        updates: [...o.updates, { date: today, msg: newUpdate, by: "Admin" }],
      };
    });
    setOrders(updated);
    setSelectedOrder(updated.find(o => o.id === selectedOrder.id));
    setNewUpdate(""); setNewStatus(""); setNewProgress("");
    setSent(true); setTimeout(() => setSent(false), 2000);
  };

  return (
    <div style={{ padding: "100px 32px 80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: COLORS.text, letterSpacing: "-1px" }}>⚙️ Admin Panel</h1>
          <p style={{ color: COLORS.textMuted, marginTop: 4 }}>Manage all client orders and send live updates directly.</p>
        </div>

        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 36 }}>
          {Object.entries(STATUS_CONFIG).map(([k, v]) => (
            <div key={k} onClick={() => setFilter(filter === k ? "all" : k)} style={{
              background: filter === k ? v.bg : COLORS.bgCard,
              border: `1px solid ${filter === k ? v.color : COLORS.border}`,
              borderRadius: 12, padding: "16px 20px", cursor: "pointer", transition: "all 0.2s"
            }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: v.color }}>{orders.filter(o => o.status === k).length}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>{v.label}</div>
            </div>
          ))}
          <div style={{ background: COLORS.bgCard, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.text }}>{orders.length}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>Total Orders</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: selectedOrder ? "1fr 1fr" : "1fr", gap: 24 }}>
          {/* Orders list */}
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>
              {filter === "all" ? "All Orders" : STATUS_CONFIG[filter]?.label} ({filtered.length})
            </h2>
            {filtered.map(order => (
              <div key={order.id} onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                style={{
                  background: selectedOrder?.id === order.id ? COLORS.bgElevated : COLORS.bgCard,
                  border: `1px solid ${selectedOrder?.id === order.id ? COLORS.accent : COLORS.border}`,
                  borderRadius: 14, padding: "18px 22px", marginBottom: 10, cursor: "pointer", transition: "all 0.2s",
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div>
                    <span style={{ fontSize: 12, color: COLORS.textDim, fontWeight: 600 }}>{order.id}</span>
                    <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text, marginTop: 2 }}>{order.service}</div>
                  </div>
                  <Badge status={order.status} />
                </div>
                <ProgressBar value={order.progress} />
                <div style={{ marginTop: 8, fontSize: 12, color: COLORS.textDim }}>{order.progress}% · {order.updates.length} updates · Since {order.startDate}</div>
              </div>
            ))}
          </div>

          {/* Update panel */}
          {selectedOrder && (
            <Card>
              <h2 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text, marginBottom: 20 }}>
                Update: {selectedOrder.service}
              </h2>

              {/* Status & progress controls */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Change Status</label>
                  <select value={newStatus} onChange={e => setNewStatus(e.target.value)}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, fontFamily: "inherit" }}>
                    <option value="">Keep current ({STATUS_CONFIG[selectedOrder.status]?.label})</option>
                    {Object.entries(STATUS_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Progress % (0–100)</label>
                  <input type="number" min="0" max="100" value={newProgress} onChange={e => setNewProgress(e.target.value)}
                    placeholder={`Current: ${selectedOrder.progress}%`}
                    style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, fontFamily: "inherit", boxSizing: "border-box" }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 13, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Update Message (visible to customer)</label>
                <textarea value={newUpdate} onChange={e => setNewUpdate(e.target.value)} rows={4}
                  placeholder="Describe progress, milestones, or next steps clearly..."
                  style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: COLORS.bgElevated, color: COLORS.text, fontSize: 14, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", outline: "none" }}
                />
              </div>

              <Btn onClick={handleSendUpdate} style={{ width: "100%", justifyContent: "center" }}>
                {sent ? "✅ Update Sent!" : "Send Update to Customer →"}
              </Btn>

              {/* History */}
              <div style={{ marginTop: 24 }}>
                <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 14, fontWeight: 600 }}>Update History ({selectedOrder.updates.length})</div>
                <div style={{ maxHeight: 280, overflowY: "auto", paddingRight: 4 }}>
                  {[...selectedOrder.updates].reverse().map((u, i) => (
                    <div key={i} style={{ background: COLORS.bgElevated, borderRadius: 10, padding: "12px 14px", marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 11, color: COLORS.textDim }}>{u.date}</span>
                        <span style={{ fontSize: 11, color: COLORS.accent }}>{u.by}</span>
                      </div>
                      <p style={{ fontSize: 13, color: COLORS.textMuted, margin: 0, lineHeight: 1.6 }}>{u.msg}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

// ── APP ROOT ──────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState(MOCK_ORDERS);

  const handleLogin = (u) => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { setUser(null); setPage("home"); };

  const navigateTo = (p) => {
    if ((p === "dashboard" || p === "admin") && !user) { setPage("login"); return; }
    setPage(p);
  };

  const pageMap = {
    home: <HomePage setPage={navigateTo} />,
    services: <ServicesPage setPage={navigateTo} />,
    work: <WorkPage />,
    pricing: <PricingPage setPage={navigateTo} />,
    about: <AboutPage />,
    contact: <ContactPage />,
    login: <LoginPage onLogin={handleLogin} />,
    dashboard: user ? <DashboardPage user={user} orders={orders} setOrders={setOrders} /> : <LoginPage onLogin={handleLogin} />,
    admin: user?.role === "admin" ? <AdminPanel orders={orders} setOrders={setOrders} /> : <LoginPage onLogin={handleLogin} />,
  };

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Syne', 'DM Sans', sans-serif", color: COLORS.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: ${COLORS.bgElevated}; border-radius: 3px; }
        h1,h2,h3,h4 { font-family: 'Syne', sans-serif; }
        p, span, div, label, input, button, select, textarea, li { font-family: 'DM Sans', sans-serif; }
      `}</style>
      <Nav page={page} setPage={navigateTo} user={user} onLogout={handleLogout} />
      <main>{pageMap[page] || pageMap.home}</main>
      <footer style={{ background: COLORS.bgCard, borderTop: `1px solid ${COLORS.border}`, padding: "40px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 14, color: COLORS.textDim }}>
          © 2025 NexusAgency · <span style={{ color: COLORS.accent }}>Built for Growth</span> · Delhi, India
        </div>
      </footer>
    </div>
  );
}
