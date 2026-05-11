import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["How It Works", "Categories", "Vendors", "Why GatheredPro"];

const CATEGORIES = [
  { icon: "🎵", label: "Worship Teams", desc: "Full-band worship ensembles" },
  { icon: "🎸", label: "Musicians", desc: "Session & live performers" },
  { icon: "📡", label: "Livestream Teams", desc: "Multi-cam broadcast crews" },
  { icon: "🎛", label: "Sound Engineers", desc: "FOH, monitors & studio" },
  { icon: "🎤", label: "Speakers", desc: "Keynote & guest ministers" },
  { icon: "🏟", label: "Conference Production", desc: "Full-scale event teams" },
  { icon: "📽", label: "Church AV", desc: "Projection & visual media" },
  { icon: "🎙", label: "Event Hosts", desc: "MCs & program facilitators" },
];

const WHY = [
  { icon: "✓", title: "Verified Professionals", body: "Every vendor is reviewed and credentialed before listing." },
  { icon: "🔒", title: "Secure Booking", body: "Contracts, payments, and communication — all in one place." },
  { icon: "⚡", title: "Streamlined Comms", body: "No lost emails. Direct messaging built into every booking." },
  { icon: "🎯", title: "Faith-Based Focus", body: "Built exclusively for ministry events. Nothing generic." },
  { icon: "🎬", title: "Production-Ready", body: "Every team knows the demands of live worship and conferences." },
  { icon: "📈", title: "Grow Visibility", body: "Vendors get discovery, reviews, and a professional portfolio." },
];

const VENDORS = [
  { name: "Marcus Reyes", role: "Worship Team Leader", location: "Atlanta, GA", rating: "4.9", reviews: 47, response: "< 2 hrs", tags: ["Worship", "Band Lead"], initials: "MR", color: "#c8a96e" },
  { name: "Priya Thomas", role: "Livestream Director", location: "Dallas, TX", rating: "5.0", reviews: 31, response: "< 1 hr", tags: ["Livestream", "Multi-cam"], initials: "PT", color: "#7c9cbc" },
  { name: "Derek Okafor", role: "Sound Engineer", location: "Chicago, IL", rating: "4.8", reviews: 62, response: "< 3 hrs", tags: ["FOH", "Monitors"], initials: "DO", color: "#8c7cac" },
  { name: "Angela Simmons", role: "Conference Producer", location: "Houston, TX", rating: "4.9", reviews: 28, response: "Same day", tags: ["Events", "Stage Mgmt"], initials: "AS", color: "#7cac8c" },
];

const TESTIMONIALS = [
  { quote: "GatheredPro cut our vendor search time from weeks to hours. The quality of professionals on this platform is unlike anything we've found before.", name: "Pastor James Whitfield", title: "Senior Pastor, Elevation Church — Charlotte, NC" },
  { quote: "As a livestream director, I used to scramble for bookings. Now my calendar stays full and the churches I work with are consistently prepared.", name: "Dion Carter", title: "Livestream Director & Vendor" },
  { quote: "We produced our regional conference with three vendors found on GatheredPro. Every single one showed up professionally and delivered.", name: "Minister Keisha Grant", title: "Conference Director, Kingdom Women's Summit" },
];

const PROD_ITEMS = [
  { label: "Livestreaming", detail: "Multi-platform broadcast, encoding, remote direction" },
  { label: "Sound Engineering", detail: "FOH, monitor mixing, system design, tuning" },
  { label: "Conference Production", detail: "Full-scale event logistics & stage management" },
  { label: "Stage Management", detail: "Run-of-show, cueing, talent coordination" },
  { label: "AV Support", detail: "Projection, lighting, LED walls, media playback" },
];

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms` }}>
      {children}
    </div>
  );
}

export default function GatheredPro() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleWaitlist = (e) => {
    e.preventDefault();
    if (email) { setSubmitted(true); setEmail(""); }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", background: "#0a0a0b", color: "#e8e4dc", margin: 0, padding: 0, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=Cormorant+Garamond:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0a0a0b; }
        ::selection { background: rgba(200,169,110,0.3); }
        .gp-btn-primary { background: #c8a96e; color: #0a0a0b; border: none; padding: 14px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 15px; cursor: pointer; letter-spacing: 0.02em; transition: all 0.2s; }
        .gp-btn-primary:hover { background: #d9bc85; transform: translateY(-1px); }
        .gp-btn-ghost { background: transparent; color: #e8e4dc; border: 1px solid rgba(232,228,220,0.25); padding: 13px 28px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 15px; cursor: pointer; letter-spacing: 0.02em; transition: all 0.2s; }
        .gp-btn-ghost:hover { border-color: rgba(200,169,110,0.5); color: #c8a96e; }
        .cat-card { background: #131316; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 28px 22px; cursor: pointer; transition: all 0.25s; }
        .cat-card:hover { border-color: rgba(200,169,110,0.3); background: #18181c; transform: translateY(-3px); }
        .vendor-card { background: #111114; border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 24px; transition: all 0.25s; }
        .vendor-card:hover { border-color: rgba(200,169,110,0.25); transform: translateY(-4px); }
        .tag { background: rgba(200,169,110,0.1); color: #c8a96e; font-size: 11px; padding: 4px 10px; border-radius: 20px; font-weight: 500; letter-spacing: 0.03em; border: 1px solid rgba(200,169,110,0.2); }
        .why-card { background: #0f0f12; border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 28px 24px; transition: border-color 0.2s; }
        .why-card:hover { border-color: rgba(200,169,110,0.2); }
        .prod-row { border-bottom: 1px solid rgba(255,255,255,0.07); padding: 22px 0; display: flex; justify-content: space-between; align-items: center; gap: 24px; transition: all 0.2s; cursor: default; }
        .prod-row:hover { padding-left: 8px; }
        .star { color: #c8a96e; font-size: 13px; }
        .section-label { font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: #c8a96e; font-weight: 500; margin-bottom: 16px; }
        .gradient-text { background: linear-gradient(135deg, #e8e4dc 0%, #c8a96e 60%, #e8e4dc 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .step-num { font-family: 'Cormorant Garamond', serif; font-size: 52px; font-weight: 300; color: rgba(200,169,110,0.15); line-height: 1; margin-bottom: 8px; }
        .testi-card { background: #0f0f12; border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 32px; }
        .hero-noise { position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E"); opacity: 0.6; pointer-events: none; }
        input[type=email] { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; color: #e8e4dc; padding: 14px 18px; font-family: 'DM Sans', sans-serif; font-size: 15px; outline: none; transition: border-color 0.2s; }
        input[type=email]:focus { border-color: rgba(200,169,110,0.5); }
        input[type=email]::placeholder { color: rgba(232,228,220,0.3); }
        @media (max-width: 768px) {
          .hero-btns { flex-direction: column !important; }
          .grid-cats { grid-template-columns: repeat(2, 1fr) !important; }
          .grid-3 { grid-template-columns: 1fr !important; }
          .grid-vendors { grid-template-columns: 1fr !important; }
          .grid-why { grid-template-columns: 1fr !important; }
          .how-grid { grid-template-columns: 1fr !important; }
          .waitlist-row { flex-direction: column !important; }
          .nav-links { display: none !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", background: scrolled ? "rgba(10,10,11,0.92)" : "transparent", backdropFilter: scrolled ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none", transition: "all 0.3s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 30, height: 30, borderRadius: 6, background: "linear-gradient(135deg, #c8a96e, #9a7a48)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#0a0a0b", fontWeight: 700, fontSize: 14 }}>G</span>
          </div>
          <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: "0.01em" }}>GatheredPro</span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} style={{ color: "rgba(232,228,220,0.6)", fontSize: 14, textDecoration: "none", letterSpacing: "0.01em", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#e8e4dc"} onMouseLeave={e => e.target.style.color = "rgba(232,228,220,0.6)"}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button className="gp-btn-ghost" style={{ padding: "9px 18px", fontSize: 13 }}>Sign In</button>
          <button className="gp-btn-primary" style={{ padding: "9px 18px", fontSize: 13 }}>Join Waitlist</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "120px 24px 80px" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(200,169,110,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top, #0a0a0b, transparent)" }} />
        <div className="hero-noise" />
        <div style={{ position: "relative", textAlign: "center", maxWidth: 820 }}>
          <div style={{ opacity: 0, animation: "fadeUp 0.8s ease 0.1s forwards" }}>
            <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }`}</style>
            <p className="section-label" style={{ marginBottom: 24 }}>Now in Private Beta</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(42px, 7vw, 88px)", fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.01em", marginBottom: 28 }}>
              <span className="gradient-text">Trusted Professionals</span>
              <br />
              <span style={{ color: "#e8e4dc" }}>for Ministry Events.</span>
            </h1>
            <p style={{ fontSize: "clamp(16px, 2vw, 20px)", color: "rgba(232,228,220,0.6)", lineHeight: 1.65, maxWidth: 620, margin: "0 auto 44px", fontWeight: 300 }}>
              Book worship teams, musicians, livestream crews, sound engineers, speakers, and production professionals — all in one trusted platform.
            </p>
            <div className="hero-btns" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="gp-btn-primary" style={{ fontSize: 16, padding: "15px 34px" }}>Join the Waitlist</button>
              <button className="gp-btn-ghost" style={{ fontSize: 16, padding: "15px 34px" }}>Become a Vendor →</button>
            </div>
            <p style={{ marginTop: 28, fontSize: 13, color: "rgba(232,228,220,0.3)", letterSpacing: "0.03em" }}>Free to join · No credit card required</p>
          </div>
        </div>
        {/* floating stats */}
        <div style={{ position: "relative", marginTop: 72, display: "flex", gap: 48, flexWrap: "wrap", justifyContent: "center", opacity: 0, animation: "fadeUp 0.8s ease 0.5s forwards" }}>
          {[["500+", "Verified Vendors"], ["120+", "Churches Onboarding"], ["4.9★", "Avg. Platform Rating"]].map(([num, label]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 500, color: "#c8a96e" }}>{num}</div>
              <div style={{ fontSize: 12, color: "rgba(232,228,220,0.4)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" style={{ padding: "100px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <p className="section-label">Browse by Category</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, marginBottom: 48, maxWidth: 480 }}>
            Every role your event needs.
          </h2>
        </Reveal>
        <div className="grid-cats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.label} delay={i * 60}>
              <div className="cat-card">
                <div style={{ fontSize: 28, marginBottom: 14 }}>{c.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: 13, color: "rgba(232,228,220,0.45)", lineHeight: 1.5 }}>{c.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Platform Guide</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, marginBottom: 64 }}>
              How it works.
            </h2>
          </Reveal>
          <div className="how-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
            <div>
              <Reveal>
                <div style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(200,169,110,0.6)", marginBottom: 28, fontWeight: 500 }}>For Churches &amp; Organizers</div>
                {["Search Trusted Vendors", "Compare & Connect", "Book With Confidence"].map((s, i) => (
                  <div key={s} style={{ marginBottom: 36 }}>
                    <div className="step-num">0{i + 1}</div>
                    <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{s}</div>
                    <div style={{ fontSize: 14, color: "rgba(232,228,220,0.45)", lineHeight: 1.65 }}>
                      {["Browse verified professionals filtered by role, location, and availability.", "Read reviews, view portfolios, and message vendors directly before committing.", "Finalize contracts, confirm details, and pay securely — all inside the platform."][i]}
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <div style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(200,169,110,0.6)", marginBottom: 28, fontWeight: 500 }}>For Vendors &amp; Creatives</div>
                {["Create Your Profile", "Receive Booking Requests", "Grow Your Ministry Business"].map((s, i) => (
                  <div key={s} style={{ marginBottom: 36 }}>
                    <div className="step-num">0{i + 1}</div>
                    <div style={{ fontWeight: 600, fontSize: 17, marginBottom: 8 }}>{s}</div>
                    <div style={{ fontSize: 14, color: "rgba(232,228,220,0.45)", lineHeight: 1.65 }}>
                      {["Build a professional presence with your bio, services, media portfolio, and rates.", "Get notified when churches or event organizers want to book your skills.", "Earn reviews, expand your reach, and turn ministry gifts into sustainable income."][i]}
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* WHY GATHEREDPRO */}
      <section id="why-gatheredpro" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Why GatheredPro</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, marginBottom: 56, maxWidth: 500 }}>
              Built for ministry. Built for production.
            </h2>
          </Reveal>
          <div className="grid-why" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="why-card">
                  <div style={{ fontSize: 22, marginBottom: 14 }}>{w.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{w.title}</div>
                  <div style={{ fontSize: 14, color: "rgba(232,228,220,0.45)", lineHeight: 1.65 }}>{w.body}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VENDOR CARDS */}
      <section id="vendors" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Featured Professionals</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, marginBottom: 52 }}>
              Meet the talent.
            </h2>
          </Reveal>
          <div className="grid-vendors" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {VENDORS.map((v, i) => (
              <Reveal key={v.name} delay={i * 80}>
                <div className="vendor-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                    <div style={{ width: 52, height: 52, borderRadius: "50%", background: `${v.color}20`, border: `1px solid ${v.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 15, color: v.color, flexShrink: 0 }}>{v.initials}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 16 }}>{v.name}</div>
                      <div style={{ fontSize: 13, color: "rgba(232,228,220,0.45)", marginTop: 2 }}>{v.role}</div>
                    </div>
                    <div style={{ marginLeft: "auto", textAlign: "right" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
                        <span className="star">★</span>
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{v.rating}</span>
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(232,228,220,0.3)", marginTop: 2 }}>{v.reviews} reviews</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
                    {v.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ fontSize: 13, color: "rgba(232,228,220,0.4)" }}>📍 {v.location} · Responds {v.response}</div>
                    <button className="gp-btn-ghost" style={{ padding: "7px 16px", fontSize: 12 }}>View Profile</button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTION SECTION */}
      <section style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <Reveal>
            <p className="section-label">Ministry Production</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 3.5vw, 48px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 20 }}>
              The infrastructure your event demands.
            </h2>
            <p style={{ fontSize: 15, color: "rgba(232,228,220,0.45)", lineHeight: 1.7, marginBottom: 40 }}>
              From house of worship to conference center — GatheredPro connects you with production professionals who understand the demands of live ministry.
            </p>
            <button className="gp-btn-primary">Explore Production Vendors</button>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ background: "#0f0f12", borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.07)", fontSize: 13, color: "rgba(232,228,220,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Production Services</div>
              {PROD_ITEMS.map((p, i) => (
                <div key={p.label} className="prod-row" style={{ padding: "20px 24px", borderBottom: i < PROD_ITEMS.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "padding 0.2s" }} onMouseEnter={e => e.currentTarget.style.paddingLeft = "30px"} onMouseLeave={e => e.currentTarget.style.paddingLeft = "24px"}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{p.label}</div>
                    <div style={{ fontSize: 12, color: "rgba(232,228,220,0.35)" }}>{p.detail}</div>
                  </div>
                  <span style={{ color: "rgba(200,169,110,0.5)", fontSize: 18 }}>→</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Testimonials</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 400, marginBottom: 52 }}>
              Trusted by ministry leaders.
            </h2>
          </Reveal>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <div className="testi-card">
                  <div style={{ color: "#c8a96e", fontSize: 28, fontFamily: "Georgia, serif", lineHeight: 1, marginBottom: 16, opacity: 0.5 }}>"</div>
                  <p style={{ fontSize: 15, lineHeight: 1.75, color: "rgba(232,228,220,0.7)", marginBottom: 24, fontStyle: "italic", fontWeight: 300 }}>{t.quote}</p>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 18 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(232,228,220,0.35)", marginTop: 4 }}>{t.title}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST CTA */}
      <section style={{ padding: "120px 24px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 70% at 50% 50%, rgba(200,169,110,0.06) 0%, transparent 70%)" }} />
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <Reveal>
            <p className="section-label">Early Access</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, lineHeight: 1.1, marginBottom: 20 }}>
              Build Better Ministry Events.
            </h2>
            <p style={{ fontSize: 17, color: "rgba(232,228,220,0.5)", lineHeight: 1.65, marginBottom: 44, fontWeight: 300 }}>
              Join churches, creatives, and ministry professionals preparing for the future of faith-based events.
            </p>
            <form onSubmit={handleWaitlist}>
              {submitted ? (
                <div style={{ background: "rgba(200,169,110,0.1)", border: "1px solid rgba(200,169,110,0.3)", borderRadius: 10, padding: "20px 32px", color: "#c8a96e", fontWeight: 500 }}>
                  ✓ You're on the list. We'll be in touch soon.
                </div>
              ) : (
                <div className="waitlist-row" style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                  <input type="email" placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} style={{ flex: 1, maxWidth: 340 }} required />
                  <button type="submit" className="gp-btn-primary" style={{ whiteSpace: "nowrap" }}>Join the Waitlist</button>
                </div>
              )}
            </form>
            <p style={{ marginTop: 18, fontSize: 12, color: "rgba(232,228,220,0.25)" }}>Free forever · No spam · Unsubscribe anytime</p>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.07)", padding: "48px 24px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 5, background: "linear-gradient(135deg, #c8a96e, #9a7a48)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#0a0a0b", fontWeight: 700, fontSize: 13 }}>G</span>
              </div>
              <span style={{ fontWeight: 600, fontSize: 15 }}>GatheredPro</span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(232,228,220,0.3)", maxWidth: 260, lineHeight: 1.6 }}>The trusted marketplace for ministry event professionals.</p>
          </div>
          <div style={{ display: "flex", gap: 56, flexWrap: "wrap" }}>
            {[["Platform", ["How It Works", "Browse Vendors", "Become a Vendor", "Pricing"]], ["Company", ["About", "Blog", "Careers", "Press"]], ["Legal", ["Privacy Policy", "Terms of Service", "Cookie Policy"]]].map(([head, links]) => (
              <div key={head}>
                <div style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(232,228,220,0.3)", marginBottom: 16, fontWeight: 500 }}>{head}</div>
                {links.map(l => <div key={l} style={{ fontSize: 14, color: "rgba(232,228,220,0.5)", marginBottom: 10, cursor: "pointer" }} onMouseEnter={e => e.target.style.color = "#e8e4dc"} onMouseLeave={e => e.target.style.color = "rgba(232,228,220,0.5)"}>{l}</div>)}
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 13, color: "rgba(232,228,220,0.25)" }}>© 2025 GatheredPro. All rights reserved.</p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Twitter", "Instagram", "LinkedIn", "YouTube"].map(s => (
              <span key={s} style={{ fontSize: 13, color: "rgba(232,228,220,0.3)", cursor: "pointer" }} onMouseEnter={e => e.target.style.color = "#c8a96e"} onMouseLeave={e => e.target.style.color = "rgba(232,228,220,0.3)"}>{s}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
