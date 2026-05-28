import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Download, ExternalLink, Instagram, Mail, ChevronRight, Upload, Play, ArrowLeft } from "lucide-react";

const GOLD = "#c9a84c";
const BG = "#0a0a0a";
const TEXT = "#f5f0e8";
const MUTED = "#8a8070";
const CARD_BG = "#111111";
const BORDER = "rgba(201,168,76,0.15)";

const projects = [
  {
    id: 1,
    title: "Motivational Podcast Visual Series",
    desc: "An emotionally driven AI podcast-style video project focused on realistic dialogue delivery and cinematic studio visuals.",
    desc2: "Designed for short-form social media engagement and relatable storytelling.",
    tags: ["AI Video Production", "AI Prompt Engineering", "Cinematic Storytelling", "Short-Form Video"],
    coming: false,
  },
  {
    id: 2,
    title: "NIVEA PR Campaign Concept",
    desc: "A luxury-inspired AI product campaign showcasing clean skincare aesthetics, soft lighting, and modern beauty advertising visuals.",
    desc2: "Tailored for digital brand promotion and social content.",
    tags: ["AI Image Generation", "Creative Direction", "Luxury Beauty", "Brand Visual Identity"],
    coming: false,
  },
  {
    id: 3,
    title: "Estée Lauder Night Serum Advertisement",
    desc: "A cinematic skincare campaign inspired by premium beauty commercials, combining elegant product focus and realistic motion direction.",
    desc2: "Built with emotionally immersive visual storytelling at its core.",
    tags: ["AI Video Production", "Creative Direction", "Cinematic Storytelling", "AI Prompt Engineering"],
    coming: false,
  },
  {
    id: 4,
    title: "Upcoming Fashion Editorial",
    desc: "A forthcoming AI fashion visual campaign centered around luxury lifestyle aesthetics and influencer-style storytelling.",
    desc2: "Cinematic wardrobe visuals with a high-end editorial feel.",
    tags: ["Fashion Editorial", "AI Image Generation", "Brand Visual Identity"],
    coming: true,
  },
  {
    id: 5,
    title: "Upcoming Perfume Campaign",
    desc: "An upcoming fragrance-inspired editorial project focused on luxury branding and atmospheric lighting.",
    desc2: "Emotionally expressive visual direction built for premium brand identity.",
    tags: ["AI Prompt Engineering", "Luxury Beauty", "Cinematic Storytelling"],
    coming: true,
  },
];

const skillGroups = [
  {
    cat: "Direction & Strategy",
    skills: ["Creative Direction", "Brand Visual Identity", "Luxury Beauty Campaign Concepts", "Fashion Editorial Styling"],
  },
  {
    cat: "AI Tools & Production",
    skills: ["AI Prompt Engineering", "AI Image Generation", "AI Video Production"],
  },
  {
    cat: "Content & Storytelling",
    skills: ["Cinematic Storytelling", "Social Media Content Design", "Short-Form Video Concepts"],
  },
];

function MediaUpload({ label, accept = "image/*,video/*", onFile, file, className = "" }) {
  const ref = useRef();
  const [type, setType] = useState(null);
  const [url, setUrl] = useState(null);

  const handle = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const u = URL.createObjectURL(f);
    setUrl(u);
    setType(f.type.startsWith("video") ? "video" : "image");
    if (onFile) onFile(f, u);
  };

  return (
    <div
      className={`relative cursor-pointer group ${className}`}
      onClick={() => ref.current?.click()}
      style={{ background: CARD_BG, border: `1px dashed ${BORDER}`, minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", borderRadius: 2 }}
    >
      <input ref={ref} type="file" accept={accept} className="hidden" onChange={handle} />
      {!url ? (
        <div className="flex flex-col items-center gap-2 text-center p-6">
          <Upload size={28} color={GOLD} />
          <span style={{ color: GOLD, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</span>
          <span style={{ color: MUTED, fontSize: 11 }}>JPG, PNG, MP4, MOV</span>
        </div>
      ) : type === "video" ? (
        <video src={url} controls className="w-full h-full object-cover" style={{ maxHeight: 400 }} />
      ) : (
        <img src={url} alt="upload" className="w-full h-full object-cover" style={{ maxHeight: 400 }} />
      )}
      {url && (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "rgba(0,0,0,0.6)" }}>
          <Upload size={24} color={GOLD} />
        </div>
      )}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span style={{ border: `1px solid ${GOLD}`, color: GOLD, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 2, display: "inline-block" }}>
      {children}
    </span>
  );
}

function ProjectDetail({ project, onBack }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ background: BG, minHeight: "100vh", color: TEXT, fontFamily: "Inter,sans-serif" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "100px 24px 80px" }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, color: GOLD, background: "none", border: "none", cursor: "pointer", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 40 }}>
          <ArrowLeft size={16} /> Back to Projects
        </button>
        {project.coming && (
          <div style={{ display: "inline-block", background: "rgba(201,168,76,0.12)", border: `1px solid ${GOLD}`, color: GOLD, fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", padding: "5px 14px", marginBottom: 20 }}>
            Coming Soon
          </div>
        )}
        <h1 style={{ fontFamily: "Inter,sans-serif", fontSize: "clamp(28px,5vw,52px)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 20 }}>{project.title}</h1>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
          {project.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>
        <MediaUpload label="Upload banner image or video" className="mb-10" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 32, margin: "40px 0" }}>
          {["Problem", "Process", "Result"].map(s => (
            <div key={s} style={{ borderTop: `2px solid ${GOLD}`, paddingTop: 20 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: GOLD, marginBottom: 10 }}>{s}</div>
              <p style={{ fontSize: 14, lineHeight: 1.75, color: MUTED, fontWeight: 300 }}>Click to edit this section with your {s.toLowerCase()} description.</p>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${BORDER}`, paddingTop: 32, marginTop: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: GOLD, marginBottom: 20 }}>Gallery</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            <MediaUpload label="Upload media" />
            <MediaUpload label="Upload media" />
            <MediaUpload label="Upload media" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Victoria() {
  const [nav, setNav] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [profileUrl, setProfileUrl] = useState(null);
  const [projectMedia, setProjectMedia] = useState({});
  const [detail, setDetail] = useState(null);
  const profileRef = useRef();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const secs = ["home", "about", "projects", "skills", "contact"];
      for (const id of [...secs].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNav(false);
  };

  if (detail) return <ProjectDetail project={detail} onBack={() => setDetail(null)} />;

  const navLinks = ["home", "about", "projects", "skills", "contact"];

  return (
    <div style={{ background: BG, color: TEXT, fontFamily: "Inter,sans-serif", overflowX: "hidden" }}>
      {/* GRAIN */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)' opacity='0.04'/%3E%3C/svg%3E")`, pointerEvents: "none", zIndex: 0, opacity: 0.6 }} />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(10,10,10,0.95)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? `1px solid ${BORDER}` : "none", transition: "all 0.4s", padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.01em" }}>Victoria <span style={{ color: GOLD }}>Ijezie</span></div>
        {/* Desktop */}
        <div className="hidden md:flex" style={{ gap: 32, alignItems: "center" }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, letterSpacing: "0.06em", textTransform: "capitalize", color: active === l ? GOLD : MUTED, borderBottom: active === l ? `2px solid ${GOLD}` : "2px solid transparent", paddingBottom: 2, transition: "all 0.2s" }}>
              {l}
            </button>
          ))}
        </div>
        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setNav(!nav)} style={{ background: "none", border: "none", cursor: "pointer", color: TEXT }}>
          {nav ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {nav && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,10,10,0.98)", zIndex: 99, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 8 }}>
          {navLinks.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em", textTransform: "capitalize", color: active === l ? GOLD : "rgba(245,240,232,0.5)", padding: "12px 0", width: "80%", textAlign: "center", borderBottom: `1px solid ${BORDER}`, transition: "color 0.2s" }}>
              {l}
            </button>
          ))}
        </div>
      )}

      {/* HOME */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: GOLD, marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
          AI Visual Creator
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
        </div>
        <h1 style={{ fontSize: "clamp(48px,9vw,110px)", fontWeight: 800, lineHeight: 0.92, letterSpacing: "-0.04em", marginBottom: 24, maxWidth: 900 }}>
          Victoria<br /><span style={{ color: GOLD, fontStyle: "italic", fontWeight: 300 }}>Ijezie</span>
        </h1>
        <p style={{ fontSize: "clamp(13px,1.8vw,17px)", fontWeight: 300, color: MUTED, maxWidth: 600, lineHeight: 1.75, marginBottom: 16 }}>
          AI Visual Creator | Luxury AI Campaigns. Cinematic Visuals. Emotionally Immersive Content.
        </p>
        <p style={{ fontSize: 14, fontWeight: 300, color: "rgba(138,128,112,0.7)", maxWidth: 520, lineHeight: 1.75, marginBottom: 48 }}>
          I build cinematic AI-generated visuals and branded social content that feels modern, human, and commercially impactful, blending luxury aesthetics with emotionally driven storytelling.
        </p>
        <button onClick={() => scrollTo("projects")} style={{ background: GOLD, color: BG, fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "16px 40px", border: "none", cursor: "pointer", transition: "opacity 0.2s" }} onMouseOver={e => e.target.style.opacity = 0.85} onMouseOut={e => e.target.style.opacity = 1}>
          View My Work
        </button>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "120px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: GOLD, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
          About
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 64, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            {/* Profile photo */}
            <div
              style={{ width: 220, height: 220, borderRadius: "50%", border: `2px solid ${GOLD}`, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: CARD_BG, flexShrink: 0, position: "relative" }}
              onClick={() => profileRef.current?.click()}
            >
              <input ref={profileRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files[0]; if (f) setProfileUrl(URL.createObjectURL(f)); }} />
              {profileUrl ? (
                <img src={profileUrl} alt="Victoria" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <Upload size={24} color={GOLD} />
                  <span style={{ fontSize: 11, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>Upload Photo</span>
                </div>
              )}
            </div>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: 8, background: "transparent", border: `1px solid ${GOLD}`, color: GOLD, fontSize: 12, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", padding: "12px 28px", textDecoration: "none", transition: "all 0.2s" }}>
              <Download size={14} /> Download Resume
            </a>
          </div>
          <div>
            <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 24 }}>
              Creating with<br /><span style={{ color: GOLD, fontStyle: "italic", fontWeight: 300 }}>intention</span>
            </h2>
            <p style={{ fontSize: 15, fontWeight: 300, color: MUTED, lineHeight: 1.85, marginBottom: 40 }}>
              I'm a digital creator focused on building cinematic AI-generated visuals and emotionally engaging social content. My work blends luxury beauty aesthetics, storytelling, and realistic AI influencer branding to create campaigns that feel modern, human, and visually immersive. I specialize in skincare advertisements, podcast-style content, and branded visual storytelling using advanced AI tools and creative direction. My goal is to create digital experiences that feel both artistic and commercially impactful.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12 }}>
              {[
                { t: "Cinematic by Design", d: "Every visual is crafted with film-level intention and atmosphere." },
                { t: "Luxury Meets Realism", d: "High-end aesthetics that still feel human and emotionally resonant." },
                { t: "Commercially Minded", d: "Beautiful work that also drives real brand impact." },
              ].map(v => (
                <div key={v.t} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, padding: 24, borderTop: `2px solid ${GOLD}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: TEXT, marginBottom: 8 }}>{v.t}</div>
                  <div style={{ fontSize: 12, fontWeight: 300, color: MUTED, lineHeight: 1.65 }}>{v.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "120px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1, borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: GOLD, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
          Projects
        </div>
        <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 56 }}>
          Selected<br /><span style={{ color: GOLD, fontStyle: "italic", fontWeight: 300 }}>work</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
          {projects.map(p => (
            <div key={p.id} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>
              {p.coming && (
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(201,168,76,0.12)", border: `1px solid ${GOLD}`, color: GOLD, fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", padding: "4px 10px", zIndex: 2 }}>
                  Coming Soon
                </div>
              )}
              {!p.coming ? (
                <MediaUpload
                  label="Upload project media"
                  onFile={(f, u) => setProjectMedia(prev => ({ ...prev, [p.id]: { url: u, type: f.type.startsWith("video") ? "video" : "image" } }))}
                  style={{ height: 200 }}
                  className="w-full"
                />
              ) : (
                <div style={{ height: 200, background: "#0d0d0d", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: MUTED }}>Coming Soon</span>
                </div>
              )}
              <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.3 }}>{p.title}</h3>
                <p style={{ fontSize: 12, fontWeight: 300, color: MUTED, lineHeight: 1.65 }}>{p.desc} {p.desc2}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
                <button onClick={() => setDetail(p)} style={{ marginTop: "auto", background: "transparent", border: `1px solid ${GOLD}`, color: GOLD, fontSize: 11, fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", padding: "10px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s", alignSelf: "flex-start" }}
                  onMouseOver={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = BG; }}
                  onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = GOLD; }}>
                  View Project <ChevronRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "120px 24px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1, borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: GOLD, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
          Skills
        </div>
        <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 56 }}>
          What I<br /><span style={{ color: GOLD, fontStyle: "italic", fontWeight: 300 }}>bring</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
          {skillGroups.map(g => (
            <div key={g.cat} style={{ background: CARD_BG, border: `1px solid ${BORDER}`, padding: 32, borderTop: `2px solid ${GOLD}` }}>
              <div style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: GOLD, marginBottom: 20 }}>{g.cat}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.skills.map(s => (
                  <span key={s} style={{ background: "rgba(201,168,76,0.07)", border: `1px solid rgba(201,168,76,0.2)`, color: TEXT, fontSize: 12, fontWeight: 400, padding: "6px 14px" }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "120px 24px 80px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1, borderTop: `1px solid ${BORDER}` }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: GOLD, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 20, height: 1, background: GOLD, display: "inline-block" }} />
          Contact
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 80, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 800, lineHeight: 0.96, letterSpacing: "-0.03em", marginBottom: 20 }}>
              Let's create<br /><span style={{ color: GOLD, fontStyle: "italic", fontWeight: 300 }}>something cinematic</span>
            </h2>
            <p style={{ fontSize: 14, fontWeight: 300, color: MUTED, lineHeight: 1.75, marginBottom: 40 }}>Let's create something cinematic together.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `1px solid ${BORDER}` }}>
              {[
                { label: "Email", value: "ijeziekamsy@gmail.com", href: "mailto:ijeziekamsy@gmail.com" },
                { label: "Instagram", value: "@digi.talvictoria", href: "https://instagram.com/digi.talvictoria" },
                { label: "TikTok", value: "@victoriaijezie", href: "https://tiktok.com/@victoriaijezie" },
              ].map((c, i) => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: i < 2 ? `1px solid ${BORDER}` : "none", textDecoration: "none", transition: "background 0.2s" }}
                  onMouseOver={e => e.currentTarget.style.background = "rgba(201,168,76,0.05)"}
                  onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                  <div>
                    <div style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED, marginBottom: 3 }}>{c.label}</div>
                    <div style={{ fontSize: 13, color: TEXT, fontWeight: 500 }}>{c.value}</div>
                  </div>
                  <ExternalLink size={14} color={GOLD} />
                </a>
              ))}
            </div>
          </div>
          <div>
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Your name" },
              { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
            ].map(f => (
              <div key={f.id} style={{ marginBottom: 18 }}>
                <label style={{ display: "block", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: MUTED, marginBottom: 7 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} style={{ width: "100%", background: CARD_BG, border: `1px solid ${BORDER}`, color: TEXT, padding: "14px 18px", fontFamily: "Inter,sans-serif", fontSize: 13, outline: "none" }}
                  onFocus={e => e.target.style.borderColor = GOLD}
                  onBlur={e => e.target.style.borderColor = BORDER} />
              </div>
            ))}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: MUTED, marginBottom: 7 }}>Message</label>
              <textarea placeholder="Tell me about your project..." rows={5} style={{ width: "100%", background: CARD_BG, border: `1px solid ${BORDER}`, color: TEXT, padding: "14px 18px", fontFamily: "Inter,sans-serif", fontSize: 13, outline: "none", resize: "none" }}
                onFocus={e => e.target.style.borderColor = GOLD}
                onBlur={e => e.target.style.borderColor = BORDER} />
            </div>
            <button style={{ width: "100%", background: GOLD, color: BG, fontSize: 12, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "16px", border: "none", cursor: "pointer", transition: "opacity 0.2s" }}
              onMouseOver={e => e.target.style.opacity = 0.85}
              onMouseOut={e => e.target.style.opacity = 1}>
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${BORDER}`, padding: "28px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, position: "relative", zIndex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>Victoria <span style={{ color: GOLD }}>Ijezie</span></div>
        <div style={{ fontSize: 11, color: MUTED, letterSpacing: "0.04em" }}>AI Visual Creator © 2025</div>
      </footer>
    </div>
  );
}
